import { ClipboardList, BedDouble, LogOut, Home } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import Swal from 'sweetalert2'

const AdminPanel = () => {
  const navigate = useNavigate()

  useEffect(() => {
    const userInfo = localStorage.getItem('userInfo')
    if (!userInfo) {
      navigate('/login')
      return
    }

    const user = JSON.parse(userInfo)
    if (user.type !== 'admin') {
      navigate('/')
    }
  }, [navigate])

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
      localStorage.removeItem('userInfo')
      navigate('/')
    }
  }

  return (
    <div className="p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Panel de Administración</h1>
          <p className="mt-2 text-gray-600">Gestiona las reservas y habitaciones del hotel</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Tarjeta de Reservas */}
          <div 
            onClick={() => navigate('/reservas')}
            className="bg-white rounded-lg shadow-md p-6 cursor-pointer transform transition-transform hover:scale-105"
          >
            <div className="flex items-center justify-center w-16 h-16 bg-amber-100 rounded-full mx-auto mb-4">
              <ClipboardList className="h-8 w-8 text-amber-600" />
            </div>
            <h2 className="text-xl font-semibold text-center text-gray-900 mb-2">Ver Reservas</h2>
            <p className="text-gray-600 text-center">
              Gestiona las reservaciones actuales, modifica o cancela según sea necesario
            </p>
          </div>

          {/* Tarjeta de Gestionar Habitaciones */}
          <div 
            onClick={() => navigate('/habitaciones')}
            className="bg-white rounded-lg shadow-md p-6 cursor-pointer transform transition-transform hover:scale-105"
          >
            <div className="flex items-center justify-center w-16 h-16 bg-amber-100 rounded-full mx-auto mb-4">
              <Home className="h-8 w-8 text-amber-600" />
            </div>
            <h2 className="text-xl font-semibold text-center text-gray-900 mb-2">Gestionar Habitaciones</h2>
            <p className="text-gray-600 text-center">
              Administra las habitaciones publicadas, edita o elimina según necesites
            </p>
          </div>

          {/* Tarjeta de Publicar Habitación */}
          <div 
            onClick={() => navigate('/publicar-habitacion')}
            className="bg-white rounded-lg shadow-md p-6 cursor-pointer transform transition-transform hover:scale-105"
          >
            <div className="flex items-center justify-center w-16 h-16 bg-amber-100 rounded-full mx-auto mb-4">
              <BedDouble className="h-8 w-8 text-amber-600" />
            </div>
            <h2 className="text-xl font-semibold text-center text-gray-900 mb-2">Publicar Habitación</h2>
            <p className="text-gray-600 text-center">
              Crea nuevas publicaciones de habitaciones con fotos y detalles
            </p>
          </div>
        </div>

        {/* Botón de Cerrar Sesión */}
        <div className="mt-8 text-center">
          <button
            onClick={handleLogout}
            className="inline-flex items-center px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors"
          >
            <LogOut className="h-5 w-5 mr-2" />
            Cerrar Sesión
          </button>
        </div>
      </div>
    </div>
  )
}

export default AdminPanel 