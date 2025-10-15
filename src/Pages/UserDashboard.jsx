import { ClipboardList, PlusCircle } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import { useAuth } from '../context/authHooks'

const UserDashboard = () => {
  const navigate = useNavigate()
  const { user } = useAuth()

  useEffect(() => {
    if (!user) {
      navigate('/user-login')
      return
    }

    if (user.type !== 'user') {
      navigate('/')
    }
  }, [user, navigate])

  const cards = [
    {
      title: 'Mis Reservas',
      description: 'Ver y gestionar tus reservaciones actuales',
      icon: <ClipboardList size={24} className="text-amber-600" />,
      path: '/mis-reservas'
    },
    {
      title: 'Nueva Reserva',
      description: 'Realizar una nueva reservación',
      icon: <PlusCircle size={24} className="text-amber-600" />,
      path: '/nueva-reserva'
    }
  ]

  if (!user) {
    return null;
  }

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Bienvenido, {user.name}
          </h1>
          <p className="mt-2 text-gray-600">
            Gestiona tus reservaciones y realiza nuevas reservas desde tu panel personal
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {cards.map((card, index) => (
            <div
              key={index}
              onClick={() => navigate(card.path)}
              className="bg-white rounded-lg shadow-md p-6 cursor-pointer transform transition-transform hover:scale-105"
            >
              <div className="flex items-center justify-center w-12 h-12 bg-amber-100 rounded-lg mb-4">
                {card.icon}
              </div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                {card.title}
              </h2>
              <p className="text-gray-600">
                {card.description}
              </p>
            </div>
          ))}
        </div>

        {/* Resumen de Reservas Recientes */}
        <div className="mt-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Reservas Recientes
          </h2>
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            {/* Aquí irá la lista de reservas recientes */}
            <div className="p-4 text-center text-gray-600">
              No hay reservas recientes para mostrar
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default UserDashboard 