import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Pencil, Trash2, Search, BedDouble } from 'lucide-react';
import Swal from 'sweetalert2';
import axios from 'axios';

const API_URL = 'http://localhost:3000/api';

const HabitacionesPanel = () => {
  const [habitaciones, setHabitaciones] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchHabitaciones = async () => {
      try {
        // Intentar obtener de la API
        const response = await fetch(`${API_URL}/rooms`);
        const data = await response.json();
        
        if (data.success) {
          // Asegurarnos de que cada habitación tenga un ID en string
          const apiHabitaciones = data.data.map(room => ({
            ...room,
            id: String(room.id), // Convertir ID a string
            image: room.image_url || room.image // Manejar ambos formatos de imagen
          }));
          setHabitaciones(apiHabitaciones);
        }
        
        // Obtener habitaciones locales
        const localRooms = JSON.parse(localStorage.getItem('localRooms') || '[]');
        setHabitaciones(prev => [...prev, ...localRooms]);
      } catch (error) {
        console.error('Error al cargar las habitaciones:', error);
        // Si falla la API, al menos mostrar las locales
        const localRooms = JSON.parse(localStorage.getItem('localRooms') || '[]');
        setHabitaciones(localRooms);
      }
    };

    fetchHabitaciones();
  }, []);

  const handleDeleteHabitacion = async (id, isLocal) => {
    const result = await Swal.fire({
      title: '¿Estás seguro?',
      text: "No podrás revertir esto!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Sí, eliminar!'
    });

    if (result.isConfirmed) {
      try {
        if (!isLocal) {
          // Si es una habitación de la API, convertir el ID a número si es necesario
          const apiId = String(id).startsWith('local-') ? id : Number(id);
          await axios.delete(`${API_URL}/rooms/${apiId}`);
        }
        
        // Si es local o después de eliminar de la API
        const localRooms = JSON.parse(localStorage.getItem('localRooms') || '[]');
        const updatedRooms = localRooms.filter(room => String(room.id) !== String(id));
        localStorage.setItem('localRooms', JSON.stringify(updatedRooms));
        
        // Actualizar estado
        setHabitaciones(prev => prev.filter(room => String(room.id) !== String(id)));
        
        Swal.fire('Eliminado!', 'La habitación ha sido eliminada.', 'success');
      } catch (error) {
        console.error('Error al eliminar la habitación:', error);
        Swal.fire('Error!', 'Hubo un problema al eliminar la habitación.', 'error');
      }
    }
  };

  const handleEditHabitacion = (habitacion) => {
    // Guardar la habitación a editar en localStorage
    localStorage.setItem('editingRoom', JSON.stringify(habitacion));
    navigate('/publicar-habitacion');
  };

  const filteredHabitaciones = habitaciones.filter((habitacion) =>
    habitacion.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    habitacion.location?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center space-x-4">
          <h1 className="text-3xl font-bold text-gray-800">Habitaciones Publicadas</h1>
          <div className="relative">
            <input
              type="text"
              placeholder="Buscar habitaciones..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          </div>
        </div>
        <button 
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          onClick={() => navigate('/publicar-habitacion')}
        >
          Publicar Nueva Habitación
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredHabitaciones.length > 0 ? (
          filteredHabitaciones.map((habitacion) => (
            <div key={habitacion.id} className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="relative h-48">
                <img
                  src={habitacion.image || habitacion.imageUrl}
                  alt={habitacion.name}
                  className="w-full h-full object-cover"
                />
                {String(habitacion.id).startsWith('local-') && (
                  <span className="absolute top-2 right-2 bg-yellow-500 text-white text-xs font-bold px-2 py-1 rounded">
                    Local
                  </span>
                )}
              </div>
              <div className="p-4">
                <h2 className="text-xl font-semibold mb-2">{habitacion.name}</h2>
                <p className="text-gray-600 mb-2">{habitacion.location}</p>
                <p className="text-gray-700 mb-4">{habitacion.description}</p>
                
                {/* Amenidades */}
                {habitacion.amenities && habitacion.amenities.length > 0 && (
                  <div className="mb-4">
                    <h3 className="font-semibold mb-2">Amenidades:</h3>
                    <div className="flex flex-wrap gap-2">
                      {habitacion.amenities.map((amenity, index) => (
                        <span
                          key={index}
                          className="bg-gray-100 text-gray-700 text-sm px-2 py-1 rounded"
                        >
                          {amenity}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex justify-between items-center">
                  <p className="text-lg font-bold">
                    COP {Number(habitacion.price).toLocaleString()}
                  </p>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEditHabitacion(habitacion)}
                      className="text-blue-600 hover:text-blue-800 p-2 rounded-lg hover:bg-blue-50"
                    >
                      <Pencil size={20} />
                    </button>
                    <button
                      onClick={() => handleDeleteHabitacion(habitacion.id, habitacion.id.startsWith('local-'))}
                      className="text-red-600 hover:text-red-800 p-2 rounded-lg hover:bg-red-50"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-3 bg-white rounded-lg shadow-md p-8">
            <div className="flex flex-col items-center justify-center text-center">
              <div className="bg-blue-100 rounded-full p-3 mb-4">
                <BedDouble className="w-12 h-12 text-blue-500" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                No se encontraron habitaciones
              </h3>
              <p className="text-gray-500 max-w-md mb-6">
                {searchTerm 
                  ? `No hay resultados para "${searchTerm}". Intenta con otros términos de búsqueda.`
                  : "No hay habitaciones publicadas. ¿Quieres publicar una nueva habitación?"}
              </p>
              <button 
                onClick={() => navigate('/publicar-habitacion')}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Publicar Nueva Habitación
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default HabitacionesPanel; 