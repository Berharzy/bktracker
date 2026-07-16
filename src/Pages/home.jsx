import DisplaySpeed from '../Components/DisplaySpeed.jsx'
import ProgressBar from '../Components/ProgressBar.jsx'
import Resume from '../Components/Resume.jsx'
export default function Home() {
  return (
    
    <div style={{ flexDirection: 'column', display: 'flex', alignItems: 'center',justifyContent:'center',height:'calc(100vh - 100px)',overflowX:'hidden' }}>

        <DisplaySpeed speed={35} /> 
        {/* <ProgressBar value={35} max={100} color="var(--color-primary)" bgcolor="transparent" /> */}
   
    </div>
    
  )
}