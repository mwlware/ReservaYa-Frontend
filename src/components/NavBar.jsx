import { useState } from 'react'
import { Home, Menu, X, User, LogOut, ClipboardList, Shield } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import PropTypes from 'prop-types'
import Swal from 'sweetalert2'
import { useAuth } from '../context/authHooks'

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false)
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

  const getUserTypeDisplay = () => {
    if (!user) return null;
    
    return (
      <div className="flex items-center gap-2 px-3 py-1 rounded-md bg-opacity-20 bg-white">
        {user.type === 'admin' ? (
          <>
            <Shield size={16} className="text-amber-400" />
            <div className="flex flex-col">
              <span className="text-amber-400 text-sm font-medium">Administrador</span>
              <span className="text-gray-300 text-xs">{user.name}</span>
            </div>
          </>
        ) : (
          <>
            <User size={16} className="text-green-400" />
            <div className="flex flex-col">
              <span className="text-green-400 text-sm font-medium">Usuario</span>
              <span className="text-gray-300 text-xs">{user.name}</span>
            </div>
          </>
        )}
      </div>
    );
  };

  const renderAuthButtons = () => {
    if (user?.type === 'user') {
      return (
        <>
          {getUserTypeDisplay()}
          <button
            onClick={() => navigate('/user-dashboard')}
            className="flex items-center px-4 py-2 rounded-md text-sm font-medium text-white bg-amber-600 hover:bg-amber-700 transition-colors"
          >
            <ClipboardList size={18} className="mr-2" />
            Gestionar Reservas
          </button>
          <button
            onClick={handleLogout}
            className="flex items-center px-3 py-2 rounded-md text-sm font-medium text-gray-300 hover:text-amber-400 hover:bg-gray-800 transition-colors"
          >
            <LogOut size={18} className="mr-2" />
            Salir
          </button>
        </>
      )
    } else if (user?.type === 'admin') {
      return (
        <>
          {getUserTypeDisplay()}
          <button
            onClick={() => navigate('/admin')}
            className="flex items-center px-4 py-2 rounded-md text-sm font-medium text-white bg-amber-600 hover:bg-amber-700 transition-colors"
          >
            <ClipboardList size={18} className="mr-2" />
            Panel Admin
          </button>
          <button
            onClick={handleLogout}
            className="flex items-center px-3 py-2 rounded-md text-sm font-medium text-gray-300 hover:text-amber-400 hover:bg-gray-800 transition-colors"
          >
            <LogOut size={18} className="mr-2" />
            Salir
          </button>
        </>
      )
    } else {
      return (
        <>
          <NavItem icon={<User size={18} />} text="Admin" to="/login" />
          <NavItem icon={<User size={18} />} text="Usuario" to="/user-login" />
        </>
      )
    }
  }

  const renderMobileAuthButtons = () => {
    if (user?.type === 'user') {
      return (
        <>
          <div className="px-3 py-2">
            {getUserTypeDisplay()}
          </div>
          <button
            onClick={() => {
              navigate('/user-dashboard')
              setIsOpen(false)
            }}
            className="flex items-center w-full px-4 py-2 rounded-md text-sm font-medium text-white bg-amber-600 hover:bg-amber-700 transition-colors"
          >
            <ClipboardList size={18} className="mr-2" />
            Gestionar Reservas
          </button>
          <button
            onClick={() => {
              handleLogout()
              setIsOpen(false)
            }}
            className="flex items-center w-full px-3 py-2 text-base font-medium text-gray-300 hover:text-amber-400 hover:bg-gray-800"
          >
            <LogOut size={18} className="mr-2" />
            Cerrar Sesión
          </button>
        </>
      )
    } else if (user?.type === 'admin') {
      return (
        <>
          <div className="px-3 py-2">
            {getUserTypeDisplay()}
          </div>
          <button
            onClick={() => {
              navigate('/admin')
              setIsOpen(false)
            }}
            className="flex items-center w-full px-4 py-2 rounded-md text-sm font-medium text-white bg-amber-600 hover:bg-amber-700 transition-colors"
          >
            <ClipboardList size={18} className="mr-2" />
            Panel Admin
          </button>
          <button
            onClick={() => {
              handleLogout()
              setIsOpen(false)
            }}
            className="flex items-center w-full px-3 py-2 text-base font-medium text-gray-300 hover:text-amber-400 hover:bg-gray-800"
          >
            <LogOut size={18} className="mr-2" />
            Cerrar Sesión
          </button>
        </>
      )
    } else {
      return (
        <>
          <MobileNavItem icon={<User size={18} />} text="Acceso Admin" to="/login" />
          <MobileNavItem icon={<User size={18} />} text="Acceso Usuario" to="/user-login" />
        </>
      )
    }
  }

  return (
    <nav className="bg-[#1a4b8c] text-gray-300 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="font-bold text-xl">LOGO</Link>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-4">
              <NavItem icon={<Home size={18} />} text="Inicio" to="/" />
              {renderAuthButtons()}
            </div>
          </div>
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white"
            >
              <span className="sr-only">Abrir menú principal</span>
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <MobileNavItem icon={<Home size={18} />} text="Inicio" to="/" />
            {renderMobileAuthButtons()}
          </div>
        </div>
      )}
    </nav>
  )
}

const NavItem = ({ icon, text, to }) => (
  <Link
    to={to}
    className="flex items-center px-3 py-2 rounded-md text-sm font-medium text-gray-300 hover:text-amber-400 hover:bg-gray-800 transition duration-150 ease-in-out"
  >
    <span className="mr-2">{icon}</span>
    {text}
  </Link>
)

NavItem.propTypes = {
  icon: PropTypes.node.isRequired,
  text: PropTypes.string.isRequired,
  to: PropTypes.string.isRequired
}

const MobileNavItem = ({ icon, text, to }) => (
  <Link
    to={to}
    className="flex items-center px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-amber-400 hover:bg-gray-800 transition duration-150 ease-in-out"
  >
    <span className="mr-2">{icon}</span>
    {text}
  </Link>
)

MobileNavItem.propTypes = {
  icon: PropTypes.node.isRequired,
  text: PropTypes.string.isRequired,
  to: PropTypes.string.isRequired
}

export default NavBar
