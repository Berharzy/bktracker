import { useGps } from "../Context/GpsContext.jsx"; // Use o hook do contexto
import { Typography, Box, Stack, Grid, Divider, CircularProgress, Button } from "@mui/material";

const DisplaySpeed = () => {
  // Pega tudo o que precisa direto do contexto global do GPS
  const { 
    ativo, 
    velocidade, 
    velMin, 
    velMax, 
    erro, 
    alternarRastreamento 
  } = useGps();

  const VELOCIDADE_MAXIMA_GRAFICO = 60; 
  const porcentagemProgresso = Math.min((velocidade / VELOCIDADE_MAXIMA_GRAFICO) * 100, 100);

  return (
    <Box sx={{ minWidth: 252, width: '100%', p: 3, backgroundColor: 'var(--color-background)', color: 'var(--color-light)', borderRadius: 2 }}>
      <Stack spacing={0} sx={{ alignItems: 'center', justifyContent: 'center' }}>
        <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 'Light', color: 'var(--color-primary)' }}>
          CURRENT SPEED
        </Typography>

        {erro && (
          <Typography variant="caption" sx={{ color: 'error.main', mb: 2, textAlign: 'center' }}>
            {erro}
          </Typography>
        )}

        <Box sx={{ position: 'relative', display: 'inline-flex', mb: 3 }}>
          <CircularProgress variant="determinate" value={100} size={160} thickness={5} sx={{ color: 'var(--color-inactive)' }} />
          <CircularProgress variant="determinate" value={porcentagemProgresso} size={160} thickness={5} strokeLinecap="round" sx={{ color: 'var(--color-primary)', position: 'absolute', left: 0 }} />
          
          <Box sx={{ top: 0, left: 0, bottom: 0, right: 0, position: 'absolute', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <Typography variant="caption" component="div" sx={{ color: 'var(--color-primary)', fontSize: '2.8rem', fontWeight: 'Light' }}>
              {velocidade}
            </Typography>
            <Typography variant="caption" component="div" sx={{ color: 'var(--color-primary)', mt: -1, fontSize: '.8rem', fontWeight: 'Light' }}>
              KM/H
            </Typography>
          </Box>
        </Box>

        <Divider sx={{ width: '80%', borderColor: 'var(--color-primaryBorder)', mb: 2 }} />
      </Stack>

      <Grid container spacing={2} sx={{ mb: 3, alignItems: 'center', justifyContent: 'center' }}>
        <Grid item xs={4} sx={{ textAlign: 'center' }}>
          <Typography variant="body2" sx={{ fontWeight: 'Light', color: 'var(--color-primary)' }}>MIN</Typography>
          <Typography variant="body1" sx={{ fontWeight: 'Bold', color: 'var(--color-primary)' }}>{velMin} km/h</Typography>
        </Grid>
        <Grid item xs={4} sx={{ textAlign: 'center' }}>
          <Typography variant="body2" sx={{ fontWeight: 'Light', color: 'var(--color-primary)' }}>CURRENT</Typography>
          <Typography variant="body1" sx={{ fontWeight: 'Bold', color: 'var(--color-primary)' }}>{velocidade} km/h</Typography>
        </Grid>
        <Grid item xs={4} sx={{ textAlign: 'center' }}>
          <Typography variant="body2" sx={{ fontWeight: 'Light', color: 'var(--color-primary)' }}>MAX</Typography>
          <Typography variant="body1" sx={{ fontWeight: 'Bold', color: 'var(--color-primary)' }}>{velMax} km/h</Typography>
        </Grid>
      </Grid>

      <Box sx={{ display: 'flex', justifyContent: 'center' }}>
        <Button
          variant="contained"
          onClick={alternarRastreamento}
          sx={{ px: 4, py: 1.5, fontWeight: 'bold', borderRadius: 2, backgroundColor: ativo ? '#e53e3e' : 'var(--color-primary)', color: '#0a0a0aff', '&:hover': { backgroundColor: ativo ? '#c53030' : 'var(--color-primary)', opacity: 0.9 } }}
        >
          {ativo ? 'PAUSE ACTIVITY' : 'START'}
        </Button>
      </Box>
    </Box>
  );
};

export default DisplaySpeed;