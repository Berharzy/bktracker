import React, { createContext, useContext, useState, useEffect, useRef } from 'react';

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

  const watchIdRef = useRef(null);
  const ultimaCoordenadaRef = useRef(null);
  const cronometroIdRef = useRef(null);

  const alternarRastreamento = () => {
    if (ativo) {
      setVelocidade(0);
      // Pausa o cronômetro
      if (cronometroIdRef.current) {
        clearInterval(cronometroIdRef.current);
        cronometroIdRef.current = null;
      }
    } else {
      // Inicia ou retoma a atividade
      setVelMin(0);
      setVelMax(0);
      setDistancia(0);
      setCoordenadas([]);
      setTempo(0);
      setLocalizacaoNome("Searching...");
      
      // Inicia o cronômetro de 1 em 1 segundo
      cronometroIdRef.current = setInterval(() => {
        setTempo((prev) => prev + 1);
      }, 1000);
    }
    setAtivo((prev) => !prev);
  };

  // Função para pegar o nome da rua de forma gratuita (Reverse Geocoding com OpenStreetMap)
  const buscarNomeLocalizacao = async (lat, lon) => {
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&zoom=16&addressdetails=1`
      );
      const data = await response.json();
      if (data && data.address) {
        // Tenta pegar a rua/avenida ou o bairro, se não encontrar mostra a cidade
        const nomeLocal = data.address.road || data.address.suburb || data.address.city;
        setLocalizacaoNome(nomeLocal.toUpperCase());
      }
    } catch (e) {
      console.error("error, address not found: ", e);
    }
  };

  useEffect(() => {
    if (!ativo) {
      if (watchIdRef.current !== null) {
        navigator.geolocation.clearWatch(watchIdRef.current);
        watchIdRef.current = null;
      }
      return;
    }

    if (!navigator.geolocation) {
      setErro("GPS not supported.");
      setAtivo(false);
      return;
    }

    setErro(null);

    watchIdRef.current = navigator.geolocation.watchPosition(
      (position) => {
        const { latitude, longitude, speed } = position.coords;
        const velocidadeKmH = speed && speed > 0.5 ? Math.round(speed * 3.6) : 0;
        
        setVelocidade(velocidadeKmH);

        if (velocidadeKmH > 0) {
          setVelMax((prevMax) => (velocidadeKmH > prevMax ? velocidadeKmH : prevMax));
          setVelMin((prevMin) => (prevMin === 0 || velocidadeKmH < prevMin ? velocidadeKmH : prevMin));
        }

        if (ultimaCoordenadaRef.current) {
          const latAnterior = ultimaCoordenadaRef.current.latitude;
          const lonAnterior = ultimaCoordenadaRef.current.longitude;
          const distTrecho = calcularDistanciaHaversine(latAnterior, lonAnterior, latitude, longitude);

          if (distTrecho > 0.002) {
            setDistancia((prevDist) => prevDist + distTrecho);
          }
        } else {
          // Busca o nome do local logo na primeira coordenada obtida
          buscarNomeLocalizacao(latitude, longitude);
        }

        ultimaCoordenadaRef.current = { latitude, longitude };
        setCoordenadas((prevCoords) => [...prevCoords, [latitude, longitude]]);
      },
      (error) => {
        setErro(`GPS error: ${error.message}`);
        setAtivo(false);
      },
      { enableHighAccuracy: true, maximumAge: 0, timeout: 10000 }
    );

    return () => {};
  }, [ativo]);

  // Limpeza de segurança se desmotar o App
  useEffect(() => {
    return () => {
      if (watchIdRef.current !== null) navigator.geolocation.clearWatch(watchIdRef.current);
      if (cronometroIdRef.current) clearInterval(cronometroIdRef.current);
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