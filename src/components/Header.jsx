import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'

const Header = () => {
  return (
    <header className="bg-white text-gray-800 px-10 py-4 flex justify-between items-center border-b-4 border-red-800 shadow-lg">
      <div className="cursor-pointer">
        <Link to="/">
          <img 
            src="/src/assets/logo.png" 
            alt="Daniel Do Alves Logo" 
            className="h-16 rounded-full border-4 border-red-800 shadow-lg"
            onError={(e) => {
              e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64' viewBox='0 0 64 64'%3E%3Ccircle cx='32' cy='32' r='30' fill='%23800000'/%3E%3Ctext x='32' y='38' text-anchor='middle' fill='white' font-size='24' font-weight='bold'%3EDA%3C/text%3E%3C/svg%3E"
            }}
          />
        </Link>
      </div>
      
      <nav className="navigation">
        <ul className="flex list-none m-0 p-0">
          <li className="mx-6">
            <Link 
              to="/" 
              className="text-gray-600 no-underline text-center flex flex-col font-semibold text-lg transition-colors duration-300 hover:text-red-800"
            >
              INICIO
              <span className="text-xs text-gray-400 font-normal mt-1">Home</span>
            </Link>
          </li>
          <li className="mx-6">
            <Link 
              to="/verificador" 
              className="text-gray-600 no-underline text-center flex flex-col font-semibold text-lg transition-colors duration-300 hover:text-red-800"
            >
              VERIFICADOR
              <span className="text-xs text-gray-400 font-normal mt-1">Buscar tus números</span>
            </Link>
          </li>
          <li className="mx-6">
            <Link 
              to="/contacto" 
              className="text-gray-600 no-underline text-center flex flex-col font-semibold text-lg transition-colors duration-300 hover:text-red-800"
            >
              CONTACTO
              <span className="text-xs text-gray-400 font-normal mt-1">WhatsApp Ayuda</span>
            </Link>
          </li>
        </ul>
      </nav>
      
      <Link to="/comprar-boletos">
        <Button className="bg-red-800 text-white px-8 py-3 rounded-full font-bold text-lg transition-all duration-300 hover:bg-red-900 hover:-translate-y-1 shadow-lg hover:shadow-xl">
          COMPRAR BOLETOS
        </Button>
      </Link>
    </header>
  )
}

export default Header

