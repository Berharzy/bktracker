// Layout/AppLayout.jsx
import Header from "../Pages/Header.jsx"
import { Outlet } from "react-router-dom"


const AppLayout = () => {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
          
            <Header />
            <main style={{ marginTop: '70px', flex: 1 }}>
                <Outlet />
            </main>
       
        </div>
    )
}

export default AppLayout