import { useState } from 'react'
import { User, Lock, Shield } from 'lucide-react'
import { useNavigate, Link } from 'react-router-dom'
import Swal from 'sweetalert2'
import { useAuth } from '../context/authHooks'

const AdminLogin = () => {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [isLogin, setIsLogin] = useState(true)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    
    if (isLogin) {
      // Lógica de inicio de sesión de administrador
      console.log('Administrador iniciando sesión:', username, password)
      if (username && password) {
        const userData = {
          type: 'admin',
          username,
          name: username
        };

        // Usar el contexto de autenticación para iniciar sesión
        login(userData);

        await Swal.fire({
          icon: 'success',
          title: '¡Bienvenido Administrador!',
          text: 'Has iniciado sesión exitosamente',
          confirmButtonColor: '#d97706',
          timer: 1500,
          timerProgressBar: true,
          showConfirmButton: false
        })

        navigate('/admin')
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Por favor completa todos los campos',
          confirmButtonColor: '#d97706'
        })
      }
    } else {
      // Lógica de registro de administrador
      console.log('Registrando nuevo administrador:', name, username, password)
      if (name && username && password) {
        const userData = {
          type: 'admin',
          username,
          name
        };

        // Usar el contexto de autenticación para iniciar sesión
        login(userData);

        await Swal.fire({
          icon: 'success',
          title: '¡Registro de Administrador Exitoso!',
          text: 'Bienvenido al panel de administración',
          confirmButtonColor: '#d97706',
          timer: 1500,
          timerProgressBar: true,
          showConfirmButton: false
        })

        navigate('/admin')
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Por favor completa todos los campos',
          confirmButtonColor: '#d97706'
        })
      }
    }
  }

  const handleReset = () => {
    setIsLogin(!isLogin)
    setError('')
    setUsername('')
    setPassword('')
    setName('')
  }

  return (
    <div className="bg-[#1a4b8c] min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <div className="flex justify-center">
            <Shield size={48} className="text-amber-500" />
          </div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-300">
            {isLogin ? 'Panel de Administrador' : 'Registro de Administrador'}
          </h2>
          <p className="mt-2 text-center text-sm text-gray-400">
            Acceso exclusivo para personal autorizado
          </p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="rounded-md shadow-sm -space-y-px">
            {!isLogin && (
              <div className="mb-4">
                <label htmlFor="name" className="sr-only">
                  Nombre
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" size={18} />
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    className="w-full pl-10 py-2 px-3 bg-gray-700 border border-gray-600 text-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                    placeholder="Nombre completo"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
              </div>
            )}
            <div className="mb-4">
              <label htmlFor="username" className="sr-only">
                Usuario
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" size={18} />
                <input
                  id="username"
                  name="username"
                  type="text"
                  autoComplete="username"
                  required
                  className="w-full pl-10 py-2 px-3 bg-gray-700 border border-gray-600 text-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                  placeholder="Usuario administrador"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>
            </div>
            <div>
              <label htmlFor="password" className="sr-only">
                Contraseña
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" size={18} />
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  className="w-full pl-10 py-2 px-3 bg-gray-700 border border-gray-600 text-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                  placeholder="Contraseña"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>
          </div>

          {error && (
            <div className="text-red-500 text-sm mt-2">{error}</div>
          )}

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-amber-600 hover:bg-amber-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500"
            >
              {isLogin ? 'Acceder como Administrador' : 'Registrar Administrador'}
            </button>
          </div>

          <div className="text-center mt-4">
            <button
              type="button"
              onClick={handleReset}
              className="text-amber-500 hover:text-amber-400"
            >
              {isLogin ? '¿Necesitas una cuenta de admin?' : '¿Ya tienes cuenta de admin?'}
            </button>
          </div>

          <div className="text-center mt-6 bg-gray-700 p-4 rounded-lg shadow-lg transform hover:scale-105 transition-transform duration-200">
            <Link
              to="/user-login"
              className="flex flex-col items-center space-y-2 text-gray-300 hover:text-amber-400"
            >
              <User size={24} className="text-amber-500" />
              <span className="text-lg font-semibold">¿Eres usuario?</span>
              <span className="text-sm">Haz clic aquí para iniciar sesión como usuario</span>
            </Link>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AdminLogin