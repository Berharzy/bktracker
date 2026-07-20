import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';

const GpsContext = createContext();

// Função para calcular a distância entre duas coordenadas usando a fórmula de Haversine
function calcularDistanciaHaversine(lat1, lon1, lat2, lon2) {
  const R = 6371; 
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) *
      Math.cos(lat2 * (Math.PI / 180)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c; 
}

export function GpsProvider({ children }) {

  const [ativo, setAtivo] = useState(false);
  const [velocidade, setVelocidade] = useState(0);
  const [velMin, setVelMin] = useState(0);
  const [velMax, setVelMax] = useState(0);
  const [distancia, setDistancia] = useState(0);
  const [coordenadas, setCoordenadas] = useState([]);
  const [tempo, setTempo] = useState(0); // Tempo acumulado em segundos
  const [localizacaoNome, setLocalizacaoNome] = useState("Searching...");
  const [erro, setErro] = useState(null);

  // Referências de controle
  const wakeLockRef = useRef(null);
  const watchIdRef = useRef(null);
  const ultimaCoordenadaRef = useRef(null);
  const cronometroIdRef = useRef(null);

  // Funções de controle do Wake Lock (Prevenir que a tela apague)
  const ativarBloqueioTela = useCallback(async () => {
    const suportaWakeLock = 'wakeLock' in navigator;
    if (!suportaWakeLock) {
      console.warn("API de Wake Lock não é suportada neste navegador.");
      return;
    }

    if (wakeLockRef.current !== null) return;

    try {
      wakeLockRef.current = await navigator.wakeLock.request('screen');
      console.log("Bloqueio de tela ativo: a tela continuará acesa.");
    } catch (err) {
      console.error(`Falha ao ativar Wake Lock: ${err.name} - ${err.message}`);
    }
  }, []);

  const desativarBloqueioTela = useCallback(async () => {
    if (wakeLockRef.current === null) return;

    try {
      await wakeLockRef.current.release();
      wakeLockRef.current = null;
      console.log("Bloqueio de tela liberado. Comportamento padrão restaurado.");
    } catch (err) {
      console.error(`Falha ao liberar Wake Lock: ${err.name} - ${err.message}`);
    }
  }, []);

  const alternarRastreamento = () => {
    if (ativo) {
      setVelocidade(0);
      if (cronometroIdRef.current) {
        clearInterval(cronometroIdRef.current);
        cronometroIdRef.current = null;
      }
      desativarBloqueioTela();
    } else {
      setVelMin(0);
      setVelMax(0);
      setDistancia(0);
      setCoordenadas([]);
      setTempo(0);
      setLocalizacaoNome("Searching...");
      ativarBloqueioTela();
      
      cronometroIdRef.current = setInterval(() => {
        setTempo((prev) => prev + 1);
      }, 1000);
    }
    setAtivo((prev) => !prev);
  };

  // Reverse Geocoding com OpenStreetMap
  const buscarNomeLocalizacao = async (lat, lon) => {
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&zoom=16&addressdetails=1`
      );
      const data = await response.json();
      if (data && data.address) {
        const nomeLocal = data.address.road || data.address.suburb || data.address.city || "São Gonçalo";
        setLocalizacaoNome(nomeLocal.toUpperCase());
      }
    } catch (e) {
      console.error("Erro ao buscar endereço: ", e);
    }
  };

  // Ciclo de vida do Monitoramento GPS
  useEffect(() => {
    if (!ativo) {
      if (watchIdRef.current !== null) {
        navigator.geolocation.clearWatch(watchIdRef.current);
        watchIdRef.current = null;
      }
      desativarBloqueioTela();
      return;
    }

    if (!navigator.geolocation) {
      setErro("GPS não é suportado neste dispositivo.");
      setAtivo(false);
      return;
    }

    setErro(null);
    ativarBloqueioTela();

    watchIdRef.current = navigator.geolocation.watchPosition(
      (position) => {
        const { latitude, longitude, speed: gpsSpeed } = position.coords;
        
        // Conversão de m/s para km/h (e garante que velocidades ínfimas sejam zero para evitar oscilação parado)
        const velocidadeCalculada = gpsSpeed && gpsSpeed > 0.5 ? Math.round(gpsSpeed * 3.6) : 0;
        
        setVelocidade(velocidadeCalculada);

        if (velocidadeCalculada > 0) {
          setVelMax((prevMax) => (velocidadeCalculada > prevMax ? velocidadeCalculada : prevMax));
          setVelMin((prevMin) => (prevMin === 0 || velocidadeCalculada < prevMin ? velocidadeCalculada : prevMin));
        }

        if (ultimaCoordenadaRef.current) {
          const prevLat = ultimaCoordenadaRef.current.latitude;
          const prevLon = ultimaCoordenadaRef.current.longitude;
          const distanciaSegmento = calcularDistanciaHaversine(prevLat, prevLon, latitude, longitude);

          // Filtro de ruído: acumula apenas se mover mais de 2 metros
          if (distanciaSegmento > 0.002) {
            setDistancia((prevDist) => prevDist + distanciaSegmento);
          }
        } else {
          buscarNomeLocalizacao(latitude, longitude);
        }

        ultimaCoordenadaRef.current = { latitude, longitude };
        setCoordenadas((prevCoords) => [...prevCoords, [latitude, longitude]]);
      },
      (err) => {
        setErro(`Erro no GPS: ${err.message}`);
        setAtivo(false);
        desativarBloqueioTela();
      },
      { enableHighAccuracy: true, maximumAge: 0, timeout: 10000 }
    );

    return () => {};
  }, [ativo]);

  // Monitora a visibilidade da aba para reativar o Wake Lock se o usuário minimizar e voltar ao app
  useEffect(() => {
    const gerenciarMudancaVisibilidade = async () => {
      const appVisivel = document.visibilityState === 'visible';
      if (appVisivel && ativo) {
        await ativarBloqueioTela();
      }
    };

    document.addEventListener('visibilitychange', gerenciarMudancaVisibilidade);
    return () => {
      document.removeEventListener('visibilitychange', gerenciarMudancaVisibilidade);
    };
  }, [ativo, ativarBloqueioTela]);

  // Limpeza de segurança ao desmontar o componente
  useEffect(() => {
    return () => {
      if (watchIdRef.current !== null) navigator.geolocation.clearWatch(watchIdRef.current);
      if (cronometroIdRef.current) clearInterval(cronometroIdRef.current);
      if (wakeLockRef.current) wakeLockRef.current.release();
    };
  }, []);

  return (
    <GpsContext.Provider value={{
      ativo, velocidade, velMin, velMax, distancia, coordenadas, tempo, localizacaoNome, erro, alternarRastreamento
    }}>
      {children}
    </GpsContext.Provider>
  );
}

export function useGps() {
  return useContext(GpsContext);
}