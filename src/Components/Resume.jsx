import { useGps } from "../Context/GpsContext.jsx"; // Importa o seu Hook de GPS
import { Typography, Box, Stack, Divider } from "@mui/material";
import { Bike, Clock, Flame, MapPin } from "lucide-react";

const Resume = () => {
  const { distancia, tempo, localizacaoNome } = useGps();

  // 1. FORMATADOR DE TEMPO (Transforma os segundos totais em 00h 00m 00s ou 00m 00s)
  const formatarTempo = (totalSegundos) => {
    const horas = Math.floor(totalSegundos / 3600);
    const minutos = Math.floor((totalSegundos % 3600) / 60);
    const segundos = totalSegundos % 60;

    const pad = (num) => String(num).padStart(2, "0");

    if (horas > 0) {
      return `${horas}h ${pad(minutos)}m ${pad(segundos)}s`;
    }
    return `${minutos}m ${segundos}s`;
  };

  // 2. CÁLCULO DE CALORIAS ESTIMADAS (Média de pedalada: ~25 Kcal por km)
  const caloriasQueimadas = Math.round(distancia * 25);

  // 3. CÁLCULO DE VELOCIDADE MÉDIA (Distância em km / Tempo em horas)
  const calcularVelocidadeMedia = () => {
    if (tempo === 0 || distancia === 0) return 0;
    const tempoEmHoras = tempo / 3600;
    return Math.round(distancia / tempoEmHoras);
  };

  const velMedia = calcularVelocidadeMedia();

  return (
    <>
      <Stack spacing={3} direction="column" sx={{ m: 2 }}>

        {/* 1. Atividade e Cronômetro */}
        <Box sx={{ border: '1px solid var(--color-primary)', padding: 2, borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'start' }}>
          <Stack sx={{ backgroundColor: 'var(--color-secondary)', padding: 2, borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Bike size={24} color="var(--color-primary)" />
          </Stack>

          <Stack direction="column" sx={{ ml: 2 }}>
            <Stack spacing={1} direction="row" sx={{ display: 'flex', alignItems: 'center', justifyContent: 'start' }}>
              <Typography variant="subtitle1" component="div" sx={{ fontWeight: 'Light', color: 'var(--color-primary)' }}>CYCLING</Typography>
            </Stack>

            <Stack spacing={1} direction="row" sx={{ display: 'flex', alignItems: 'center', justifyContent: 'start' }}>
              <Clock size={16} color="var(--color-primary)" />
              <Typography variant="h6" sx={{ fontWeight: 'Bold', color: 'var(--color-primary)' }}>
                {formatarTempo(tempo)}
              </Typography>
            </Stack>
          </Stack>
        </Box>

        {/* 2. Calorias */}
        <Box sx={{ border: '1px solid var(--color-primary)', padding: 2, borderRadius: 2 }}>
          <Stack spacing={1} direction="row">
            <Flame size={16} color="var(--color-primary)" />
            <Typography variant="caption" sx={{ fontWeight: 'Light', color: 'var(--color-primary)' }}>CALORIES BURNED</Typography>
          </Stack>
          <Typography variant="h5" sx={{ fontWeight: 'Light', color: 'var(--color-primary)' }}>
            {caloriasQueimadas} CAL
          </Typography>
        </Box>

        {/* 3. Localização Dinâmica baseada no GPS */}
        <Box sx={{ border: '1px solid var(--color-primary)', padding: 2, borderRadius: 2 }}>
          <Stack spacing={1} direction="row">
            <MapPin size={16} color="var(--color-primary)" />
            <Typography variant="caption" sx={{ fontWeight: 'Light', color: 'var(--color-primary)' }}>LOCATION</Typography>
          </Stack>
          <Typography variant="h6" sx={{ fontWeight: 'Bold', color: 'var(--color-primary)' }}>
            {localizacaoNome}
          </Typography>
        </Box>

        {/* 4. Distância e Velocidade Média */}
        <Stack spacing={2} direction="row">
          <Box sx={{ backgroundColor: 'var(--color-secondary)', border: '1px solid var(--color-primary)', padding: 2, borderRadius: 2, width: '100%' }}>
            <Stack spacing={1} direction="row">
              <Typography variant="caption" sx={{ fontWeight: 'Light', color: 'var(--color-primary)' }}>DISTANCE</Typography>
            </Stack>
            <Typography variant="h6" sx={{ fontWeight: 'Bold', color: 'var(--color-primary)' }}>
              {distancia.toFixed(2)} km
            </Typography>
          </Box>

          <Box sx={{ backgroundColor: 'var(--color-secondary)', border: '1px solid var(--color-primary)', padding: 2, borderRadius: 2, width: '100%' }}>
            <Stack spacing={1} direction="row">
              <Typography variant="caption" sx={{ fontWeight: 'Light', color: 'var(--color-primary)' }}>AVG SPEED</Typography>
            </Stack>
            <Typography variant="h6" sx={{ fontWeight: 'Bold', color: 'var(--color-primary)' }}>
              {velMedia} km/h
            </Typography>
          </Box>
        </Stack>

      </Stack>
    </>
  );
};

export default Resume;