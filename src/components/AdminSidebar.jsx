import { ClipboardList, BedDouble, PlusCircle, LayoutDashboard, LogOut, Shield, User, Home } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import Swal from 'sweetalert2'
import { useAuth } from '../context/authHooks'

const AdminSidebar = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const { user, logout } = useAuth()

  const handleLogout = async () => {
    const result = await Swal.fire({
      title: '¿Cerrar sesión?',
      text: "¿Estás seguro que deseas salir?",
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#d97706',
      cancelButtonColor: '#6b7280',
      confirmButtonText: 'Sí, salir',
      cancelButtonText: 'Cancelar'
    })

    if (result.isConfirmed) {
      logout();
      navigate('/')
    }
  }

  const menuItems = [
    {
      path: '/admin',
      icon: <LayoutDashboard size={20} />,
      text: 'Panel Principal'
    },
    {
      path: '/reservas',
      icon: <ClipboardList size={20} />,
      text: 'Ver Reservas'
    },
    {
      path: '/crear',
      icon: <PlusCircle size={20} />,
      text: 'Crear Reserva'
    },
    {
      path: '/habitaciones',
      icon: <Home size={20} />,
      text: 'Gestionar Habitaciones'
    },
    {
      path: '/publicar-habitacion',
      icon: <BedDouble size={20} />,
      text: 'Publicar Habitación'
    }
  ]

  return (
    <div className="bg-[#1a4b8c] text-gray-300 w-64 min-h-screen flex flex-col">
      {/* Información del usuario */}
      <div className="p-4 border-b border-gray-700">
        <div className="flex items-center space-x-2 mb-4">
          <Shield size={24} className="text-amber-400" />
          <span className="text-amber-400 font-semibold">Administrador</span>
        </div>
        <div className="flex items-center space-x-2">
          <User size={20} className="text-gray-400" />
          <div>
            <div className="font-medium">{user?.name}</div>
            <div className="text-sm text-gray-400">{user?.username}</div>
          </div>
        </div>
      </div>
      
      <nav className="flex-1">
        <ul className="space-y-2 py-4">
          {menuItems.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                className={`flex items-center px-4 py-3 text-sm hover:bg-gray-800 transition-colors ${
                  location.pathname === item.path ? 'bg-gray-800 border-l-4 border-amber-500' : ''
                }`}
              >
                <span className="inline-flex items-center justify-center mr-3">
                  {item.icon}
                </span>
                {item.text}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="p-4 border-t border-gray-700">
        <button
          onClick={handleLogout}
          className="flex items-center px-4 py-2 text-sm text-gray-300 hover:bg-gray-800 rounded-md w-full transition-colors"
        >
          <LogOut size={20} className="mr-3" />
          Cerrar Sesión
        </button>
      </div>
    </div>
  )
}

export default AdminSidebar 