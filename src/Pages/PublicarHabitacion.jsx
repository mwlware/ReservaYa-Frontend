import { useState, useEffect } from 'react'
import { Upload, X, Plus, Wifi, Tv, Wind, Bath, Coffee, Utensils, Car, Dumbbell } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Swal from 'sweetalert2'

const API_URL = 'http://localhost:3000/api';

const MAX_IMAGE_SIZE = 8000; // máximo tamaño en píxeles

const compressImage = (file) => {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target.result;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;

        // Calcular las nuevas dimensiones manteniendo la proporción
        if (width > height) {
          if (width > MAX_IMAGE_SIZE) {
            height = Math.round((height * MAX_IMAGE_SIZE) / width);
            width = MAX_IMAGE_SIZE;
          }
        } else {
          if (height > MAX_IMAGE_SIZE) {
            width = Math.round((width * MAX_IMAGE_SIZE) / height);
            height = MAX_IMAGE_SIZE;
          }
        }

        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);

        // Comprimir la imagen con calidad 0.7 (70%)
        const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.7);
        resolve(compressedDataUrl);
      };
    };
  });
};

// Amenidades predefinidas
const AMENITIES_OPTIONS = [
  { id: 'wifi', label: 'WiFi', icon: <Wifi className="w-4 h-4" /> },
  { id: 'tv', label: 'TV 4K', icon: <Tv className="w-4 h-4" /> },
  { id: 'ac', label: 'Aire acondicionado', icon: <Wind className="w-4 h-4" /> },
  { id: 'bath', label: 'Baño privado', icon: <Bath className="w-4 h-4" /> },
  { id: 'minibar', label: 'Minibar', icon: <Coffee className="w-4 h-4" /> },
  { id: 'restaurant', label: 'Restaurante', icon: <Utensils className="w-4 h-4" /> },
  { id: 'parking', label: 'Parqueadero', icon: <Car className="w-4 h-4" /> },
  { id: 'gym', label: 'Gimnasio', icon: <Dumbbell className="w-4 h-4" /> },
];

const PublicarHabitacion = () => {
  const navigate = useNavigate();
  const [habitacion, setHabitacion] = useState({
    name: '',
    location: '',
    price: '',
    description: '',
    imageUrl: '',
    amenities: []
  });
  const [isEditing, setIsEditing] = useState(false);
  const [previewImage, setPreviewImage] = useState(null);
  const [customAmenity, setCustomAmenity] = useState('');

  useEffect(() => {
    const userInfo = localStorage.getItem('userInfo');
    if (!userInfo) {
      navigate('/login');
      return;
    }

    const user = JSON.parse(userInfo);
    if (user.type !== 'admin') {
      navigate('/');
      return;
    }

    // Verificar si hay una habitación para editar
    const editingRoom = localStorage.getItem('editingRoom');
    if (editingRoom) {
      const roomData = JSON.parse(editingRoom);
      setHabitacion({
        id: roomData.id,
        name: roomData.name,
        location: roomData.location,
        price: roomData.price,
        description: roomData.description,
        imageUrl: roomData.image || roomData.imageUrl,
        amenities: roomData.amenities || []
      });
      setPreviewImage(roomData.image || roomData.imageUrl);
      setIsEditing(true);
      // Limpiar el localStorage después de cargar los datos
      localStorage.removeItem('editingRoom');
    }
  }, [navigate]);

  const handleImageChange = async (e) => {
    const file = e.target.files[0]
    if (file) {
      try {
        const compressedImage = await compressImage(file);
        setPreviewImage(compressedImage);
        setHabitacion({ ...habitacion, imageUrl: compressedImage });
      } catch (error) {
        console.error('Error al comprimir la imagen:', error);
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Error al procesar la imagen',
          confirmButtonColor: '#d97706'
        });
      }
    }
  }

  const handleToggleAmenity = (amenityLabel) => {
    setHabitacion(prev => {
      const amenities = prev.amenities.includes(amenityLabel)
        ? prev.amenities.filter(a => a !== amenityLabel)
        : [...prev.amenities, amenityLabel];
      return { ...prev, amenities };
    });
  };

  const handleAddCustomAmenity = () => {
    if (customAmenity.trim()) {
      setHabitacion(prev => ({
        ...prev,
        amenities: [...prev.amenities, customAmenity.trim()]
      }));
      setCustomAmenity('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      let response;
      const roomData = {
        name: habitacion.name,
        location: habitacion.location,
        price: Number(habitacion.price),
        description: habitacion.description,
        imageUrl: habitacion.imageUrl,
        amenities: habitacion.amenities
      };

      if (isEditing) {
        // Actualizar habitación existente
        response = await fetch(`${API_URL}/rooms/${habitacion.id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(roomData),
        });
      } else {
        // Crear nueva habitación
        response = await fetch(`${API_URL}/rooms`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(roomData),
        });
      }

      const data = await response.json();

      if (data.success) {
        await Swal.fire({
          icon: 'success',
          title: '¡Éxito!',
          text: isEditing ? 'Habitación actualizada correctamente' : 'Habitación publicada correctamente',
          confirmButtonColor: '#d97706',
          timer: 1500,
          timerProgressBar: true,
          showConfirmButton: false
        });

        // Limpiar el formulario
        setHabitacion({
          name: '',
          location: '',
          price: '',
          description: '',
          imageUrl: '',
          amenities: []
        });
        setPreviewImage(null);
        
        // Redirigir al panel de habitaciones
        navigate('/habitaciones');
      } else {
        throw new Error(data.message || 'Error al procesar la habitación');
      }
    } catch (err) {
      console.error('Error:', err);
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: `Hubo un problema al ${isEditing ? 'actualizar' : 'publicar'} la habitación: ${err.message}`,
        confirmButtonColor: '#d97706'
      });
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          {isEditing ? 'Editar Habitación' : 'Publicar Nueva Habitación'}
        </h2>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Imagen */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              Imagen de la Habitación
            </label>
            <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
              {previewImage ? (
                <div className="relative">
                  <img
                    src={previewImage}
                    alt="Preview"
                    className="max-h-64 rounded-lg"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setPreviewImage(null)
                      setHabitacion({ ...habitacion, imageUrl: '' })
                    }}
                    className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600"
                  >
                    <X size={16} />
                  </button>
                </div>
              ) : (
                <div className="space-y-1 text-center">
                  <Upload className="mx-auto h-12 w-12 text-gray-400" />
                  <div className="flex text-sm text-gray-600">
                    <label className="relative cursor-pointer bg-white rounded-md font-medium text-amber-600 hover:text-amber-500">
                      <span>Subir imagen</span>
                      <input
                        type="file"
                        className="sr-only"
                        accept="image/*"
                        onChange={handleImageChange}
                      />
                    </label>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Nombre */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Nombre de la Habitación
            </label>
            <input
              type="text"
              required
              value={habitacion.name}
              onChange={(e) => setHabitacion({ ...habitacion, name: e.target.value })}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-amber-500 focus:border-amber-500"
            />
          </div>

          {/* Ubicación */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Ubicación
            </label>
            <input
              type="text"
              required
              value={habitacion.location}
              onChange={(e) => setHabitacion({ ...habitacion, location: e.target.value })}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-amber-500 focus:border-amber-500"
            />
          </div>

          {/* Precio */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Precio por Noche
            </label>
            <div className="mt-1 relative rounded-md shadow-sm">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <span className="text-gray-500 sm:text-sm">$</span>
              </div>
              <input
                type="number"
                required
                value={habitacion.price}
                onChange={(e) => setHabitacion({ ...habitacion, price: e.target.value })}
                className="block w-full pl-7 pr-12 border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-amber-500 focus:border-amber-500"
                placeholder="0.00"
              />
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                <span className="text-gray-500 sm:text-sm">COP</span>
              </div>
            </div>
          </div>

          {/* Descripción */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Descripción
            </label>
            <textarea
              required
              value={habitacion.description}
              onChange={(e) => setHabitacion({ ...habitacion, description: e.target.value })}
              rows={3}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-amber-500 focus:border-amber-500"
            />
          </div>

          {/* Amenidades */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Amenidades
            </label>
            
            {/* Opciones predefinidas */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-4">
              {AMENITIES_OPTIONS.map(amenity => (
                <button
                  key={amenity.id}
                  type="button"
                  onClick={() => handleToggleAmenity(amenity.label)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg border ${
                    habitacion.amenities.includes(amenity.label)
                      ? 'bg-amber-100 border-amber-500 text-amber-700'
                      : 'border-gray-300 hover:border-amber-500 hover:bg-amber-50'
                  }`}
                >
                  {amenity.icon}
                  <span>{amenity.label}</span>
                </button>
              ))}
            </div>

            {/* Amenidad personalizada */}
            <div className="mt-3">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={customAmenity}
                  onChange={(e) => setCustomAmenity(e.target.value)}
                  placeholder="Agregar otra amenidad"
                  className="flex-1 border border-gray-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-amber-500 focus:border-amber-500"
                />
                <button
                  type="button"
                  onClick={handleAddCustomAmenity}
                  className="inline-flex items-center px-4 py-2 border border-transparent rounded-lg text-sm font-medium text-white bg-amber-600 hover:bg-amber-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Lista de amenidades seleccionadas */}
            <div className="mt-3 flex flex-wrap gap-2">
              {habitacion.amenities.map((item, index) => (
                <span
                  key={index}
                  className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-amber-100 text-amber-800"
                >
                  {item}
                  <button
                    type="button"
                    onClick={() => {
                      const newAmenities = habitacion.amenities.filter((_, i) => i !== index);
                      setHabitacion({ ...habitacion, amenities: newAmenities });
                    }}
                    className="ml-2 inline-flex items-center p-0.5 rounded-full bg-amber-200 hover:bg-amber-300"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* Botón de envío */}
          <div>
            <button
              type="submit"
              className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-amber-600 hover:bg-amber-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500"
            >
              {isEditing ? 'Guardar Cambios' : 'Publicar Habitación'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default PublicarHabitacion 