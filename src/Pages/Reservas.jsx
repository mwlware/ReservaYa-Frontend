import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Pencil, Trash2, Search } from 'lucide-react';
import Swal from 'sweetalert2';
import { EditReservaModal } from '../components/EditReservaModal';

const Reservas = () => {
  const [reservas, setReservas] = useState([]);
  const [selectedReserva, setSelectedReserva] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchReservas = async () => {
      try {
        const response = await axios.get('http://localhost:3000/api/reservaciones');
        setReservas(response.data.data);
      } catch (error) {
        console.error('Error al obtener las reservaciones:', error);
        Swal.fire('Error!', 'No se pudieron cargar las reservaciones.', 'error');
      }
    };

    fetchReservas();
  }, []);

  const handleEditClick = (reserva) => {
    setSelectedReserva(reserva);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedReserva(null);
  };

  const handleSave = async (updatedReserva) => {
    try {
      const response = await axios.put(`http://localhost:3000/api/reservaciones/${selectedReserva.id}`, updatedReserva);
      setReservas(reservas.map((reserva) => (reserva.id === selectedReserva.id ? response.data.data : reserva)));
      setIsModalOpen(false);
      
      Swal.fire({
        title: 'Actualizado!',
        text: 'La reservación ha sido actualizada exitosamente.',
        icon: 'success',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Ir al Login',
        cancelButtonText: 'Permanecer aquí'
      }).then((result) => {
        if (result.isConfirmed) {
          navigate('/');
        }
      });
    } catch (error) {
      console.error('Error al actualizar la reservación:', error);
      Swal.fire('Error!', 'Hubo un problema al actualizar la reservación.', 'error');
    }
  };

  const handleDeleteClick = async (id) => {
    const result = await Swal.fire({
      title: '¿Estás seguro?',
      text: "No podrás revertir esto!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Sí, eliminarlo!'
    });

    if (result.isConfirmed) {
      try {
        await axios.delete(`http://localhost:3000/api/reservaciones/${id}`);
        setReservas(reservas.filter((reserva) => reserva.id !== id));
        Swal.fire('Eliminado!', 'La reservación ha sido eliminada.', 'success');
      } catch (error) {
        console.error('Error al eliminar la reservación:', error);
        Swal.fire('Error!', 'Hubo un problema al eliminar la reservación.', 'error');
      }
    }
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: '2-digit', day: '2-digit' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const filteredReservas = reservas.filter((reserva) =>
    reserva.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    reserva.guestName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    reserva.location?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center space-x-4">
          <h1 className="text-3xl font-bold text-gray-800">Mis Reservas</h1>
          <div className="relative">
            <input
              type="text"
              placeholder="Buscar reservas..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          </div>
        </div>
        <button 
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          onClick={() => navigate('/crear')}
        >
          Realizar Reserva
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredReservas.length > 0 ? (
          filteredReservas.map((reserva) => (
            <div key={reserva.id} className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="bg-blue-600 text-white p-4">
                <h2 className="text-xl font-semibold">{reserva.name}</h2>
                <p className="text-sm opacity-90">{reserva.location}</p>
              </div>
              <div className="p-4 space-y-6">
                <div>
                  <h3 className="font-semibold text-lg mb-2">Datos Personales</h3>
                  <div className="space-y-1">
                    <p><span className="font-medium">Nombre:</span> {reserva.guestName}</p>
                    <p><span className="font-medium">Nombre:</span> {reserva.guestDocument}</p>
                    <p><span className="font-medium">Nombre:</span> {reserva.guestDocument1}</p>
                    <p><span className="font-medium">Email:</span> {reserva.guestEmail}</p>
                    <p><span className="font-medium">Teléfono:</span> {reserva.guestPhone}</p>
                    <p><span className="font-medium">Dirección:</span> {reserva.guestAddress}</p>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Datos del Alojamiento</h3>
                  <div className="space-y-1">
                    <p><span className="font-medium">Check-in:</span> {formatDate(reserva.checkIn)}</p>
                    <p><span className="font-medium">Check-out:</span> {formatDate(reserva.checkOut)}</p>
                    <p><span className="font-medium">Noches:</span> {reserva.nights}</p>
                    <p><span className="font-medium">Precio por noche:</span> ${reserva.price}</p>
                  </div>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-lg font-semibold">Costo Total: ${reserva.totalCost}</p>
                </div>
              </div>
              <div className="bg-gray-50 px-4 py-3 flex justify-end gap-4">
                <button 
                  onClick={() => handleEditClick(reserva)}
                  className="text-blue-600 hover:text-blue-800 font-medium px-4 py-2 rounded-lg border border-blue-600 hover:bg-blue-50 transition-colors flex items-center gap-2"
                >
                  <Pencil className="w-4 h-4" />
                  Editar
                </button>
                <button 
                  onClick={() => handleDeleteClick(reserva.id)}
                  className="text-red-600 hover:text-red-800 font-medium px-4 py-2 rounded-lg border border-red-600 hover:bg-red-50 transition-colors flex items-center gap-2"
                >
                  <Trash2 className="w-4 h-4" />
                  Eliminar
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-3 bg-white rounded-lg shadow-md p-8">
            <div className="flex flex-col items-center justify-center text-center">
              <div className="bg-yellow-100 rounded-full p-3 mb-4">
                <Search className="w-12 h-12 text-yellow-500" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                No se encontraron reservas
              </h3>
              <p className="text-gray-500 max-w-md mb-6">
                {searchTerm 
                  ? `No hay resultados para "${searchTerm}". Intenta con otros términos de búsqueda.`
                  : "No hay reservas disponibles en este momento. ¿Quieres crear una nueva reserva?"}
              </p>
              <button 
                onClick={() => navigate('/crear')}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Crear Nueva Reserva
              </button>
            </div>
          </div>
        )}
      </div>
      {selectedReserva && (
        <EditReservaModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          onSave={handleSave}
          reserva={selectedReserva}
        />
      )}
    </div>
  );
};

export default Reservas;

