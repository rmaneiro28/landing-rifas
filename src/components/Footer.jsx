import { Globe, MapPin, Phone, Instagram } from 'lucide-react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="bg-red-800 text-white py-5 px-3 text-center">
      <div className="flex justify-around flex-wrap max-w-6xl mx-auto gap-3">
        <div className="mb-0 w-1/5 min-w-36 px-0 py-3">
          <h2 className="text-white mb-2 text-lg">SORTEOS DO ALVES</h2>
          <p className="text-white text-sm leading-tight my-1">VENEZOLANo🇻🇪 Caracas 📍</p>
          <p className="text-white text-sm leading-tight my-1">Amante a las motos de 💖</p>
          <p className="text-white text-sm leading-tight my-1">Nada es imposible, en busca de hacer un sueño realidad💭</p>
        </div>
        
        <div className="mb-0 w-1/5 min-w-36 px-0 py-3">
          <h2 className="text-white mb-2 text-lg">SECCIONES</h2>
          <ul className="list-none p-0 m-0">
            <li>
              <Link to="/" className="text-white text-sm leading-tight my-1 no-underline hover:underline">
                Inicio
              </Link>
            </li>
            <li>
              <Link to="/comprar-boletos" className="text-white text-sm leading-tight my-1 no-underline hover:underline">
                Lista de Boletos
              </Link>
            </li>
            <li>
              <Link to="/verificador" className="text-white text-sm leading-tight my-1 no-underline hover:underline">
                Verificar mis Boletos
              </Link>
            </li>
          </ul>
        </div>
        
        <div className="mb-0 w-1/5 min-w-36 px-0 py-3">
          <h2 className="text-white mb-2 text-lg">CONTACTO</h2>
          <p className="text-white text-sm leading-tight my-1 flex items-center justify-center gap-1">
            <Globe size={14} /> www.sorteosdoalves.com
          </p>
          <p className="text-white text-sm leading-tight my-1 flex items-center justify-center gap-1">
            <MapPin size={14} /> Caracas, Venezuela
          </p>
          <p className="text-white text-sm leading-tight my-1 flex items-center justify-center gap-1">
            <Phone size={14} /> +58 4122144891
          </p>
        </div>
        
        <div className="mb-0 w-1/5 min-w-36 px-0 py-3">
          <h2 className="text-white mb-2 text-lg">SÍGUENOS</h2>
          <a 
            href="https://www.instagram.com/sorteosdoalves" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-white text-2xl mx-3 transition-colors duration-300 hover:text-red-600"
          >
            <Instagram size={32} />
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer

