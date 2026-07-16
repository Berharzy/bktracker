import { Navigation,Map,TrendingUp } from "lucide-react"
import { ColorTheme } from "../Style/ColorTheme.js"
import { Typography, Box,Stack } from "@mui/material"
import { useNavigate, useLocation } from 'react-router-dom';
const Header = () =>{
    const navigate = useNavigate();
    const location = useLocation();
    
    return(

        <div style={{ height: '70px',width: '100%',position: 'fixed',top: 0,left: 0,right: 0}}>
      <Box sx={{display:'flex',alignItems:'center',justifyContent:'space-between'}}>

        <Stack 
        onClick={() => navigate('/')} 
        component="header"  direction="row" sx={{ p: 2,mb:1,backgroundColor: 'var(--color-background)', color: 'var(--color-white)', borderRadius: 1 }}>
                       <Typography variant="h6" sx={{ fontWeight: 'Bold', color: 'var(--color-primary)' }}>MX7 
                        <span style={{color: 'var(--color-primary)',fontSize: '.75rem',fontWeight: 400}}> | BK Tracker</span></Typography>
                       {/* <Typography variant="caption" sx={{ fontWeight: 'Light', color: ColorTheme.primary }}> | BK Tracker</Typography> */}
        </Stack>
        <Stack spacing={2} direction="row" sx={{ p: 2,m:1,backgroundColor: 'var(--color-inactiveBackground)', color: 'var(--color-white)', borderRadius: 1 }}>

                       <Navigation cursor="pointer" current={location.pathname === '/'} onClick={() => navigate('/')} color={`${location.pathname === '/' ? 'var(--color-primary)' : 'var(--color-primaryBorder)'}`}  />
                       <Map cursor="pointer" current={location.pathname === '/map'} onClick={() => navigate('/map')} color={`${location.pathname === '/map' ? 'var(--color-primary)' : 'var(--color-primaryBorder)'}`} /> 
                       <TrendingUp cursor="pointer" current={location.pathname === '/stats'} onClick={() => navigate('/stats')} color={`${location.pathname === '/stats' ? 'var(--color-primary)' : 'var(--color-primaryBorder)'}`} />
        </Stack>
      </Box>
        </div>
    )

}

export default Header