import React, { useState } from 'react';
import { Save, Trash2, ClipboardList } from 'lucide-react';
import axios from 'axios';
import Swal from 'sweetalert2';

const Crear = ({ accommodation, onSubmit, onDelete }) => {
  const roomPrices = {
    'Habitación 101 en el piso 1': 100.000,
    'Habitación 102 en el piso 1': 120.000,
    'Suite 301 en el piso 3': 200.000,
  };

  const [formData, setFormData] = useState({
    // Datos personales
    guestName: accommodation?.guestName || '',
    guestEmail: accommodation?.guestEmail || '',
    guestPhone: accommodation?.guestPhone || '',
    guestAddress: accommodation?.guestAddress || '',
    guestDocument: accommodation?.guestDocument || '',
    guestDocument1: accommodation?.guestDocument1 || '',
    // Datos de alojamiento
    name: accommodation?.name || '',
    location: accommodation?.location || '',
    price: accommodation?.price || 0,
    checkIn: accommodation?.checkIn || '',
    checkOut: accommodation?.checkOut || '',
    nights: accommodation?.nights || 1,
    totalCost: 0,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const locationOptions = ['Edificio A', 'Edificio B', 'Torre Principal'];
  const DocumentOptions = ['Cedula ', 'Cedula de extranjeria', 'Pasaporte', 'Tarjeta de Identidad'];
  const lodgingOptions = Object.keys(roomPrices);

  const calculateTotalCost = (price, checkIn, checkOut) => {
    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);

    if (checkInDate && checkOutDate && checkOutDate > checkInDate) {
      const nights = Math.ceil((checkOutDate - checkInDate) / (1000 * 60 * 60 * 24));
      return { nights, totalCost: nights * price };
    }
    return { nights: 1, totalCost: price };
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    let newFormData = { ...formData, [name]: value };

    if (name === 'name') {
      const price = roomPrices[value] || 0;
      const { nights, totalCost } = calculateTotalCost(price, newFormData.checkIn, newFormData.checkOut);
      newFormData = { ...newFormData, price, nights, totalCost };
    }

    if (name === 'checkIn' || name === 'checkOut') {
      const { nights, totalCost } = calculateTotalCost(newFormData.price, newFormData.checkIn, newFormData.checkOut);
      newFormData = { ...newFormData, nights, totalCost };
    }

    setFormData(newFormData);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    if (new Date(formData.checkIn) >= new Date(formData.checkOut)) {
      Swal.fire({
        icon: 'error',
        title: 'Error en las fechas',
        text: 'La fecha de entrada debe ser anterior a la fecha de salida',
        confirmButtonColor: '#3085d6'
      });
      setLoading(false);
      return;
    }

    try {
      // Mostrar loading
      Swal.fire({
        title: 'Guardando reservación...',
        allowOutsideClick: false,
        didOpen: () => {
          Swal.showLoading();
        }
      });

      const response = await axios.post('http://localhost:3000/api/reservaciones', formData);
      
      // Verificar si la respuesta contiene datos
      if (response && response.status === 201) {
        await Swal.fire({
          icon: 'success',
          title: '¡Reservación Exitosa!',
          text: 'La reservación se ha creado correctamente',
          confirmButtonColor: '#3085d6',
          timer: 2000,
          showConfirmButton: false
        });
        
        // Solo llamar onSubmit si tenemos datos válidos
        if (response.data) {
          onSubmit(response.data);
        }
      } else {
        throw new Error('No se recibió una respuesta válida del servidor');
      }
    } catch (err) {
      console.error('Error details:', err);
      
      // Asegurarse de que el Swal.fire anterior se cierre
      await Swal.close();
      
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      const result = await Swal.fire({
        title: '¿Estás seguro?',
        text: "No podrás revertir esta acción",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Sí, bórralo'
      });

      if (result.isConfirmed) {
        setLoading(true);
        await axios.delete(`http://localhost:3000/api/reservaciones/${id}`);
        await Swal.fire(
          '¡Borrado!',
          'La reservación ha sido borrada.',
          'success'
        );
        onDelete(id);
      }
    } catch (error) {
      console.error("Error deleting accommodation:", error);
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        text: 'Algo salió mal al borrar la reservación',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-full mx-auto">
        <div className="bg-white shadow-xl rounded-lg overflow-hidden">
          <div className="flex flex-col lg:flex-row">
            <div className="w-full lg:w-1/5 bg-[#1a4b8c] p-6">
              <a 
                href="/reservas"
                className="w-full mb-4 bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center transition duration-300 ease-in-out transform hover:scale-105"
              >
                <ClipboardList className="mr-2 h-5 w-5" /> Revisar Reservas
              </a>
            </div>
            <div className="w-full lg:w-4/5 p-6">
              <h2 className="text-3xl font-extrabold text-gray-900 mb-8">
                {accommodation?.id ? 'Editar Reservación' : 'Nueva Reservación'}
              </h2>
              {error && (
                <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-6 rounded-lg">
                  <p className="font-bold">Error</p>
                  <p>{error}</p>
                </div>
              )}
              <form onSubmit={handleSubmit}>
                {/* Datos Personales */}
                <div className="mb-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-4 pb-2 border-b-2 border-gray-200">Datos Personales</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Nombre del Huésped */}
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="guestName">
                        Nombre Completo
                      </label>
                      <input
                        type="text"
                        id="guestName"
                        name="guestName"
                        value={formData.guestName}
                        onChange={handleChange}
                        className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md bg-white-100 p-2.5 border-2 bg-gray-50 hover:border-indigo-300 transition-colors duration-200"
                        required
                      />
                    </div>


                    {/* Tipo de Documento */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="location">
                        Seleccione tipo de documento
                      </label>
                      <select
                        id="guestDocument"
                        name="guestDocument"
                        value={formData.guestDocument}
                        onChange={handleChange}
                        className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md bg-white-100 p-2.5 border-2 bg-gray-50 hover:border-indigo-300 transition-colors duration-200"
                        required
                      >
                        <option value="">Seleccione el documento</option>
                        {DocumentOptions.map((option, index) => (
                          <option key={index} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>


                    {/* Número de Documento */}

                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="guestEmail">
                        Numero de documento
                      </label>
                      <input
                        type="text"
                        id="guestDocument1"
                        name="guestDocument1"
                        value={formData.guestDocument1}
                        onChange={handleChange}
                        className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md bg-white-100 p-2.5 border-2 bg-gray-50 hover:border-indigo-300 transition-colors duration-200"
                        required
                      />
                    </div>


                    {/* Correo Electrónico */}
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="guestEmail">
                        Correo Electrónico
                      </label>
                      <input
                        type="email"
                        id="guestEmail"
                        name="guestEmail"
                        value={formData.guestEmail}
                        onChange={handleChange}
                        className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md bg-white-100 p-2.5 border-2 bg-gray-50 hover:border-indigo-300 transition-colors duration-200"
                        required
                      />
                    </div>

                    {/* Teléfono */}
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="guestPhone">
                        Teléfono
                      </label>
                      <input
                        type="tel"
                        id="guestPhone"
                        name="guestPhone"
                        value={formData.guestPhone}
                        onChange={handleChange}
                        className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md bg-white-100 p-2.5 border-2 bg-gray-50 hover:border-indigo-300 transition-colors duration-200"
                        required
                      />
                    </div>

                    {/* Dirección */}
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="guestAddress">
                        Dirección de Residencia
                      </label>
                      <input
                        type="text"
                        id="guestAddress"
                        name="guestAddress"
                        value={formData.guestAddress}
                        onChange={handleChange}
                        className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md bg-white-100 p-2.5 border-2 bg-gray-50 hover:border-indigo-300 transition-colors duration-200"
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Datos del Alojamiento */}
                <div className="mb-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-4 pb-2 border-b-2 border-gray-200">Datos del Alojamiento</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    {/* Nombre del Alojamiento */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="name">
                        Nombre de la Habitación
                      </label>
                      <select
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md bg-white-100 p-2.5 border-2 bg-gray-50 hover:border-indigo-300 transition-colors duration-200"
                        required
                      >
                        <option value="">Seleccione una habitación</option>
                        {lodgingOptions.map((option, index) => (
                          <option key={index} value={option}>
                            {option} - ${roomPrices[option]} / noche
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Ubicación */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="location">
                        Ubicación
                      </label>
                      <select
                        id="location"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md bg-white-100 p-2.5 border-2 bg-gray-50 hover:border-indigo-300 transition-colors duration-200"
                        required
                      >
                        <option value="">Seleccione una ubicación</option>
                        {locationOptions.map((option, index) => (
                          <option key={index} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    {/* Fechas de entrada y salida */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="checkIn">
                        Fecha de Entrada
                      </label>
                      <input
                        id="checkIn"
                        name="checkIn"
                        type="date"
                        className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md bg-white-100 p-2.5 border-2 bg-gray-50 hover:border-indigo-300 transition-colors duration-200"
                        value={formData.checkIn}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="checkOut">
                        Fecha de Salida
                      </label>
                      <input
                        id="checkOut"
                        name="checkOut"
                        type="date"
                        className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md bg-white-100 p-2.5 border-2 bg-gray-50 hover:border-indigo-300 transition-colors duration-200"
                        value={formData.checkOut}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  {/* Precio, Noches y Costo Total */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 bg-gray-100 p-4 rounded-lg">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Precio por Noche</label>
                      <div className="text-lg font-semibold text-gray-900">${formData.price}</div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Cantidad de Noches</label>
                      <div className="text-lg font-semibold text-gray-900">{formData.nights} {formData.nights === 1 ? 'noche' : 'noches'}</div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Costo Total</label>
                      <div className="text-lg font-semibold text-gray-900">${formData.totalCost.toFixed(2)}</div>
                    </div>
                  </div>
                </div>

                {/* Botones */}
                <div className="flex flex-col sm:flex-row justify-between gap-4">
                  <button
                    type="submit"
                    className={`w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg flex items-center justify-center transition duration-300 ease-in-out ${
                      loading ? 'opacity-50 cursor-not-allowed' : 'transform hover:scale-105'
                    }`}
                    disabled={loading}
                  >
                    <Save className="inline-block mr-2 h-5 w-5" />
                    {loading ? 'Guardando...' : 'Guardar'}
                  </button>
                  {onDelete && accommodation?.id && (
                    <button
                      type="button"
                      onClick={() => handleDelete(accommodation.id)}
                      className="w-full sm:w-auto bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded-lg flex items-center justify-center transition duration-300 ease-in-out transform hover:scale-105"
                      disabled={loading}
                    >
                      <Trash2 className="inline-block mr-2 h-5 w-5" /> Eliminar
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Crear;

