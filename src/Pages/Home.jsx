import { useState, useEffect } from 'react'
import heroImage from '../assets/img/1.jpg'
import hotelDefault from '../assets/hotel.png'
import { Calendar, MapPin, Users, Search, Star, Wifi, Tv, Wind, Bath, Coffee } from 'lucide-react'
import DatePicker from 'react-datepicker'
import "react-datepicker/dist/react-datepicker.css"
import Swal from 'sweetalert2'

const API_URL = 'http://localhost:3000/api';

const getAmenityIcon = (amenity) => {
  const normalizedAmenity = amenity.toLowerCase();
  if (normalizedAmenity.includes('wifi')) return <Wifi className="w-4 h-4" />;
  if (normalizedAmenity.includes('tv')) return <Tv className="w-4 h-4" />;
  if (normalizedAmenity.includes('aire')) return <Wind className="w-4 h-4" />;
  if (normalizedAmenity.includes('baño')) return <Bath className="w-4 h-4" />;
  if (normalizedAmenity.includes('minibar')) return <Coffee className="w-4 h-4" />;
  return null;
};

// Habitaciones de ejemplo que siempre se mostrarán
const defaultRooms = Array(2).fill({
  id: 'default',
  name: 'Suite Premium con Vista',
  location: 'Centro Histórico',
  image: heroImage,
  rating: 9.5,
  reviews: 32,
  price: 280000,
  originalPrice: 350000,
  amenities: ['WiFi', 'TV 4K', 'Aire acondicionado', 'Baño de lujo', 'Minibar']
}).map((room, index) => ({
  ...room,
  id: `default-${index}`
}));

const Home = () => {
  const [destination, setDestination] = useState('')
  const [startDate, setStartDate] = useState(null)
  const [endDate, setEndDate] = useState(null)
  const [guests, setGuests] = useState('2 adultos · 0 niños · 1 habitación')
  const [offers, setOffers] = useState(defaultRooms)
  const [allOffers, setAllOffers] = useState([])
  const [imageErrors, setImageErrors] = useState({})
  const [isSearching, setIsSearching] = useState(false)

  useEffect(() => {
    const fetchRooms = async () => {
      let localRooms = [];
      try {
        // Obtener habitaciones locales
        localRooms = JSON.parse(localStorage.getItem('localRooms') || '[]').map(room => ({
          ...room,
          originalPrice: room.price * 1.25
        }));
        
        // Intentar obtener habitaciones de la base de datos
        const response = await fetch(`${API_URL}/rooms`);
        const data = await response.json();

        if (data.success) {
          const dbRooms = data.data.map(room => ({
            id: room.id,
            name: room.name,
            location: room.location,
            image: room.image_url,
            rating: 8.9,
            reviews: 0,
            price: Number(room.price),
            originalPrice: Number(room.price) * 1.25,
            amenities: room.amenities || []
          }));
          
          const allRooms = [...defaultRooms, ...localRooms, ...dbRooms];
          setAllOffers(allRooms);
          setOffers(allRooms);
        } else {
          const allRooms = [...defaultRooms, ...localRooms];
          setAllOffers(allRooms);
          setOffers(allRooms);
        }
      } catch (err) {
        console.error('Error al cargar habitaciones de la base de datos:', err);
        const allRooms = [...defaultRooms, ...localRooms];
        setAllOffers(allRooms);
        setOffers(allRooms);
      }
    };

    fetchRooms();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault()
    setIsSearching(true)

    // Filtrar las habitaciones según los criterios
    const filteredRooms = allOffers.filter(room => {
      const matchLocation = destination === '' || 
        room.location.toLowerCase().includes(destination.toLowerCase()) ||
        room.name.toLowerCase().includes(destination.toLowerCase());

      // Si no hay fechas seleccionadas, no filtramos por fecha
      const matchDates = !startDate || !endDate || true; // Aquí podrías agregar lógica de disponibilidad

      // Por ahora no filtramos por huéspedes, pero podrías agregar esa lógica
      const matchGuests = true;

      return matchLocation && matchDates && matchGuests;
    });

    setOffers(filteredRooms);

    // Si no hay resultados, mostrar mensaje
    if (filteredRooms.length === 0) {
      Swal.fire({
        icon: 'info',
        title: 'Sin resultados',
        text: 'No se encontraron habitaciones con los criterios seleccionados',
        confirmButtonColor: '#3085d6'
      });
    }
  }

  const handleClearSearch = () => {
    setDestination('');
    setStartDate(null);
    setEndDate(null);
    setGuests('2 adultos · 0 niños · 1 habitación');
    setOffers(allOffers);
    setIsSearching(false);
  }

  const handleImageError = (offerId) => {
    setImageErrors(prev => ({
      ...prev,
      [offerId]: true
    }));
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Hero Section */}
      <div className="relative h-[600px]">
        <img
          src={heroImage}
          alt="Hotel vista panorámica"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col items-center justify-center text-white px-4">
          <h1 className="text-4xl md:text-6xl font-bold text-center mb-4">
            Hospedaje acogedor para tu viaje
          </h1>
          <p className="text-xl md:text-2xl text-center mb-8">
            Reserva un lugar completo solo para ti
          </p>
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
            Descubre rentas vacacionales
          </button>
        </div>
      </div>

      {/* barra de busqueda */}
      <div className="container mx-auto px-4 -mt-16 relative z-10">
        <form onSubmit={handleSearch} className="bg-white rounded-lg shadow-xl p-6 grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="flex items-center gap-2 border-b md:border-b-0 md:border-r border-gray-200 pb-2 md:pb-0">
            <MapPin className="text-gray-400" />
            <input
              type="text"
              placeholder="¿A dónde vas?"
              className="w-full outline-none"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2 border-b md:border-b-0 md:border-r border-gray-200 pb-2 md:pb-0 col-span-2">
            <Calendar className="text-gray-400" />
            <div className="flex-1 flex gap-2">
              <DatePicker
                selected={startDate}
                onChange={(date) => setStartDate(date)}
                selectsStart
                startDate={startDate}
                endDate={endDate}
                placeholderText="Fecha de entrada"
                className="w-full outline-none"
                dateFormat="dd/MM/yyyy"
                minDate={new Date()}
              />
              <span className="text-gray-400">—</span>
              <DatePicker
                selected={endDate}
                onChange={(date) => setEndDate(date)}
                selectsEnd
                startDate={startDate}
                endDate={endDate}
                minDate={startDate}
                placeholderText="Fecha de salida"
                className="w-full outline-none"
                dateFormat="dd/MM/yyyy"
              />
            </div>
          </div>
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 flex-1">
              <Users className="text-gray-400" />
              <input
                type="text"
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="w-full outline-none"
              />
            </div>
            <div className="flex gap-2">
              {isSearching && (
                <button
                  type="button"
                  onClick={handleClearSearch}
                  className="bg-gray-200 hover:bg-gray-300 text-gray-600 p-2 rounded"
                >
                  Limpiar
                </button>
              )}
              <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded">
                <Search className="h-5 w-5" />
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* seccion de ofertas */}
      <div className="container mx-auto px-4 py-12">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Habitaciones disponibles</h2>
          {isSearching && (
            <p className="text-gray-600">
              {offers.length} {offers.length === 1 ? 'resultado' : 'resultados'} encontrados
            </p>
          )}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {offers.map((offer) => (
            <div key={offer.id} className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="relative h-48">
                <img
                  src={imageErrors[offer.id] ? hotelDefault : offer.image}
                  alt={offer.name}
                  className="w-full h-full object-cover"
                  onError={() => handleImageError(offer.id)}
                  loading="lazy"
                />
                {offer.badge && (
                  <span className="absolute top-2 right-2 bg-green-600 text-white text-xs font-bold px-2 py-1 rounded">
                    {offer.badge}
                  </span>
                )}
              </div>
              <div className="p-4">
                <h3 className="font-bold text-lg mb-2">{offer.name}</h3>
                <p className="text-gray-600 text-sm mb-2">{offer.location}</p>
                
                {/* Amenidades */}
                {offer.amenities && offer.amenities.length > 0 && (
                  <div className="mb-3">
                    <div className="flex flex-wrap gap-2">
                      {offer.amenities.map((amenity, index) => {
                        const icon = getAmenityIcon(amenity);
                        return (
                          <div
                            key={index}
                            className="flex items-center bg-gray-100 rounded-full px-3 py-1 text-xs text-gray-600"
                            title={amenity}
                          >
                            {icon && <span className="mr-1">{icon}</span>}
                            <span>{amenity}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="flex items-center mb-2">
                  <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded flex items-center">
                    <Star className="h-4 w-4 mr-1" />
                    {offer.rating}
                  </span>
                  <span className="text-sm text-gray-500 ml-2">{offer.reviews} comentarios</span>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-gray-500 line-through text-sm">
                      COP {(offer.originalPrice || 0).toLocaleString()}
                    </span>
                    <p className="text-lg font-bold">
                      COP {(offer.price || 0).toLocaleString()}
                    </p>
                  </div>
                  <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
                    Reservar
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Home