import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Home, Login, UserLogin, Crear, Reservas, PublicarHabitacion, AdminPanel, UserDashboard, HabitacionesPanel } from './Pages' 
import NavBar from './components/NavBar';
import Footer from './components/Footer';
import AdminLayout from './components/AdminLayout';
import UserLayout from './components/UserLayout';
import { AuthProvider } from './context/AuthContext';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="flex flex-col min-h-screen">
          <NavBar />
          <main className="flex-grow">
            <Routes>
              {/* Rutas públicas */}
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/user-login" element={<UserLogin />} />
              
              {/* Rutas administrativas */}
              <Route path="/admin" element={<AdminLayout><AdminPanel /></AdminLayout>} />
              <Route path="/crear" element={<AdminLayout><Crear /></AdminLayout>} />
              <Route path="/reservas" element={<AdminLayout><Reservas /></AdminLayout>} />
              <Route path="/publicar-habitacion" element={<AdminLayout><PublicarHabitacion /></AdminLayout>} />
              <Route path="/habitaciones" element={<AdminLayout><HabitacionesPanel /></AdminLayout>} />

              {/* Rutas de usuario */}
              <Route path="/user-dashboard" element={<UserLayout><UserDashboard /></UserLayout>} />
              <Route path="/mis-reservas" element={<UserLayout><Reservas /></UserLayout>} />
              <Route path="/nueva-reserva" element={<UserLayout><Crear /></UserLayout>} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  )
}

export default App

