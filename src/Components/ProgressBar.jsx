import {  Box, Typography } from "@mui/material"
import { styled } from '@mui/material/styles';
import LinearProgress, { linearProgressClasses } from '@mui/material/LinearProgress';
const ProgressBar = ({ value, max, color, bgcolor }) => {
  return (
    <>
    
    <Box spacing={2} sx={{ borderRadius: 2, backgroundColor: 'transparent',
    border: '1px solid var(--color-primaryBorder)', p: 2,m: 2}}>

      <Box sx={{ display: 'flex', justifyContent: 'space-between',gap: 2 }}>
      <Typography variant="caption" component="div" sx={{ color: 'var(--color-primary)', fontSize: '1.2rem', fontWeight: '500' }}>
        WORKOUT PROGRESS
      </Typography>
      <Typography variant="caption" component="div" sx={{color: 'var(--color-primary)', fontSize: '1.2rem', fontWeight: 'Light' }}>
        {`${value}/${max}`}
      </Typography>

      </Box>
      <LinearProgress
        variant="determinate"
        value={value}
        max={max}
        sx={{
          height: 8,
          borderRadius: 4,
          backgroundColor: bgcolor, // Fundo
          '& .MuiLinearProgress-bar': {
            borderRadius: 4,
            backgroundColor: color, // Verde customizado para o progresso
          },
        }}
      />
    </Box>
    </>
  )
}

export default ProgressBar