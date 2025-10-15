import {  Mail, Phone, Github,Linkedin } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-[#1a4b8c] text-gray-300 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-bold text-xl mb-4">Nombre del hotel</h3>
              <p className="text-sm">Experimente el lujo y el confort en el corazón de la ciudad.</p>
            </div>
            <div>
              <h4 className="font-semibold text-lg mb-4">Acerca de nosotros</h4>
              <div className='space-y-2'>
                <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Dolorem amet molestias incidunt officia tempora. Accusamus veritatis quidem numquam et quam laudantium velit. Quis incidunt nam amet in ab suscipit voluptas.</p>
              </div>
            </div>
            <div>
              {/* Contacto */}
            <h4 className="font-semibold text-lg mb-4">Contacto del desarrollador</h4>
              <ul className="space-y-6">
                  <li className="flex items-center">
                    <a href="https://github.com/mwlware" target="_blank" rel="noopener noreferrer" className="flex items-center">
                      <span className="mr-2"><Github size={18} /></span>
                      <span className="text-sm">https://github.com/mwlware</span>
                    </a>
                  </li>
                  <li className="flex items-center">
                    <a href="https://www.linkedin.com/in/brandon-esteven-ni%C3%B1o-quiroga-669a52173/" target="_blank" rel="noopener noreferrer" className="flex items-center">
                      <span className="mr-2"><Linkedin size={18} /></span>
                      <span className="text-sm">Brandon Esteven Niño Quiroga</span>
                    </a>
                  </li>
                  
                  <li className="flex items-center">
                    <a href="https://wa.me/573234695834?text=Estoy%20interesado%20en%20contratarte%20:D" target="_blank" rel="noopener noreferrer" className="flex items-center">
                      <span className="mr-2"><Phone size={18} /></span>
                      <span className="text-sm">3234695834</span>
                    </a>
                  </li>

                  <li className="flex items-center">
                    <a href="mailto:brandonq718@gmail.com" className="flex items-center">
                      <span className="mr-2"><Mail size={18} /></span>
                      <span className="text-sm">brandonq718@gmail.com</span>
                    </a>
                  </li>
                  
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-700 flex justify-center items-center">
             <p className="text-sm text-center mx-auto">&copy; 2024 Hotel. Todos los derechos reservados.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
