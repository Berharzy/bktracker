// app.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom"; // Removido o IndexRoute
import AppLayout from './Layout/AppLayout.jsx';
import Home from './Pages/home.jsx';
import AppRoutes from './Routes/index.jsx';

function App() {
  return (
    <AppRoutes />
  );
}

export default App;