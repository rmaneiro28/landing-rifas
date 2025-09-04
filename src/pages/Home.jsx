import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Copy, Check } from 'lucide-react'

const Home = () => {
  const [activeBank, setActiveBank] = useState('banesco')
  const [copiedText, setCopiedText] = useState('')

  const handleCopy = async (text) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedText(text)
      setTimeout(() => setCopiedText(''), 1500)
    } catch (err) {
      console.error('Failed to copy text: ', err)
    }
  }

  const CopyIcon = ({ text }) => (
    <button 
      onClick={() => handleCopy(text)}
      className="ml-2 text-red-800 hover:text-red-600 transition-colors"
    >
      {copiedText === text ? <Check size={16} /> : <Copy size={16} />}
    </button>
  )

  return (
    <main className="py-16 px-5 flex flex-col items-center gap-16 bg-gray-100 min-h-screen">
      {/* Raffle Details Section */}
      <section className="flex flex-col bg-white rounded-2xl overflow-hidden max-w-5xl w-full shadow-2xl border border-red-800 transition-transform duration-300 hover:-translate-y-2">
        <div className="raffle-image">
          <img 
            src="/src/assets/camioneta.jpg" 
            alt="KLR 650 Raffle" 
            className="w-full h-96 object-cover block"
            onError={(e) => {
              e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='400' viewBox='0 0 800 400'%3E%3Crect width='800' height='400' fill='%23f3f4f6'/%3E%3Ctext x='400' y='200' text-anchor='middle' fill='%23800000' font-size='24' font-weight='bold'%3EKLR 650%3C/text%3E%3C/svg%3E"
            }}
          />
        </div>
        <div className="p-8 flex flex-col justify-center items-start text-left">
          <p className="my-2 text-lg text-gray-600">📅 18 SEP 2025 ⏰ 10:00 PM</p>
          <h1 className="text-red-800 text-6xl my-4 leading-tight">KLR 650</h1>
          <p className="my-2 text-lg text-gray-600">PREMIO: KLR 650</p>
          <p className="my-2 text-lg text-gray-600">VALOR: 1$</p>
          <Link to="/comprar-boletos">
            <Button className="bg-red-800 text-white px-8 py-3 rounded-full font-bold text-lg transition-all duration-300 hover:bg-red-900 hover:-translate-y-1 shadow-lg hover:shadow-xl mt-4">
              LISTA DE DISPONIBLES
            </Button>
          </Link>
        </div>
      </section>

      {/* Additional Sections */}
      <div className="mt-16 w-full max-w-5xl">
        <div className="flex justify-center gap-8 mb-12">
          <Button className="bg-red-800 text-white px-9 py-4 rounded-full font-bold text-xl transition-all duration-300 hover:bg-red-900 hover:-translate-y-1 shadow-lg hover:shadow-xl">
            RIFAS DISPONIBLES
          </Button>
        </div>
        
        {/* Raffles Section */}
        <section className="bg-white p-12 rounded-2xl mb-16 shadow-xl text-center border border-gray-200">
          <h1 className="text-red-800 mb-10 text-5xl">RIFAS DISPONIBLES</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 justify-center p-5">
            {/* Raffle Card 1 */}
            <div className="bg-gray-100 rounded-xl overflow-hidden shadow-lg text-left transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl border border-gray-200">
              <img 
                src="/src/assets/moto.png" 
                alt="Raffle Item 1" 
                className="w-full h-56 object-cover border-b border-gray-200"
                onError={(e) => {
                  e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='220' viewBox='0 0 400 220'%3E%3Crect width='400' height='220' fill='%23f3f4f6'/%3E%3Ctext x='200' y='110' text-anchor='middle' fill='%23800000' font-size='18' font-weight='bold'%3EMoto X%3C/text%3E%3C/svg%3E"
                }}
              />
              <h3 className="text-red-800 p-5 m-0 text-2xl">Rifa de Moto X</h3>
              <p className="px-5 my-2 text-gray-600">Fecha: 01 ENE 2026</p>
              <p className="px-5 my-2 text-gray-600">Precio: $5</p>
              <Button className="bg-red-800 text-white border-none p-3 rounded-none rounded-b-xl w-full cursor-pointer font-bold text-lg transition-all duration-300 hover:bg-red-900 hover:-translate-y-1">
                Comprar Ahora
              </Button>
            </div>
            
            {/* Raffle Card 2 */}
            <div className="bg-gray-100 rounded-xl overflow-hidden shadow-lg text-left transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl border border-gray-200">
              <img 
                src="/src/assets/carro.png" 
                alt="Raffle Item 2" 
                className="w-full h-56 object-cover border-b border-gray-200"
                onError={(e) => {
                  e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='220' viewBox='0 0 400 220'%3E%3Crect width='400' height='220' fill='%23f3f4f6'/%3E%3Ctext x='200' y='110' text-anchor='middle' fill='%23800000' font-size='18' font-weight='bold'%3ECarro Y%3C/text%3E%3C/svg%3E"
                }}
              />
              <h3 className="text-red-800 p-5 m-0 text-2xl">Rifa de Carro Y</h3>
              <p className="px-5 my-2 text-gray-600">Fecha: 15 FEB 2026</p>
              <p className="px-5 my-2 text-gray-600">Precio: $10</p>
              <Button className="bg-red-800 text-white border-none p-3 rounded-none rounded-b-xl w-full cursor-pointer font-bold text-lg transition-all duration-300 hover:bg-red-900 hover:-translate-y-1">
                Comprar Ahora
              </Button>
            </div>
          </div>
        </section>

        {/* Payment Methods Section */}
        <section className="bg-white p-12 rounded-2xl mb-16 shadow-xl text-center border border-gray-200">
          <h1 className="text-red-800 mb-10 text-5xl">CUENTAS DE PAGO</h1>
          <div className="flex justify-center gap-8 mb-10">
            <img 
              src="/src/assets/banesco.png" 
              alt="Banesco Logo" 
              className={`max-w-24 h-auto cursor-pointer p-4 rounded-xl border-2 transition-all duration-300 ${
                activeBank === 'banesco' 
                  ? 'border-red-800 filter-none opacity-100 shadow-lg' 
                  : 'border-gray-200 grayscale opacity-70 hover:filter-none hover:opacity-100 hover:-translate-y-1 hover:shadow-md'
              }`}
              onClick={() => setActiveBank('banesco')}
              onError={(e) => {
                e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='60' viewBox='0 0 100 60'%3E%3Crect width='100' height='60' fill='%23003d82'/%3E%3Ctext x='50' y='35' text-anchor='middle' fill='white' font-size='12' font-weight='bold'%3EBANESCO%3C/text%3E%3C/svg%3E"
              }}
            />
            <img 
              src="/src/assets/zelle.png" 
              alt="Zelle Logo" 
              className={`max-w-24 h-auto cursor-pointer p-4 rounded-xl border-2 transition-all duration-300 ${
                activeBank === 'zelle' 
                  ? 'border-red-800 filter-none opacity-100 shadow-lg' 
                  : 'border-gray-200 grayscale opacity-70 hover:filter-none hover:opacity-100 hover:-translate-y-1 hover:shadow-md'
              }`}
              onClick={() => setActiveBank('zelle')}
              onError={(e) => {
                e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='60' viewBox='0 0 100 60'%3E%3Crect width='100' height='60' fill='%236d1ed4'/%3E%3Ctext x='50' y='35' text-anchor='middle' fill='white' font-size='14' font-weight='bold'%3EZelle%3C/text%3E%3C/svg%3E"
              }}
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 justify-center p-5">
            {/* Banesco Details */}
            {activeBank === 'banesco' && (
              <div className="bg-gray-100 rounded-xl p-8 shadow-lg text-center w-full max-w-sm mx-auto border border-gray-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
                <h3 className="text-red-800 mb-6 text-2xl font-bold">BANESCO</h3>
                <p className="mb-4 text-gray-700">
                  <span className="font-semibold">PAGO MÓVIL - TELÉFONO:</span> 
                  <strong className="block text-lg">04242031222</strong>
                  <CopyIcon text="04242031222" />
                </p>
                <p className="mb-4 text-gray-700">
                  <span className="font-semibold">CÉDULA:</span> 
                  <strong className="block text-lg">19581592</strong>
                  <CopyIcon text="19581592" />
                </p>
                <p className="mb-4 text-gray-700">
                  <span className="font-semibold">Titular:</span> 
                  <strong className="block text-lg">Jheydarliana Gutiérrez</strong>
                  <CopyIcon text="Jheydarliana Gutiérrez" />
                </p>
              </div>
            )}
            
            {/* Zelle Details */}
            {activeBank === 'zelle' && (
              <div className="bg-gray-100 rounded-xl p-8 shadow-lg text-center w-full max-w-sm mx-auto border border-gray-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
                <h3 className="text-red-800 mb-6 text-2xl font-bold">ZELLE</h3>
                <p className="mb-4 text-gray-700">
                  <span className="font-semibold">CORREO ELECTRÓNICO:</span> 
                  <strong className="block text-lg">Andresaudrines@gmail.com</strong>
                  <CopyIcon text="Andresaudrines@gmail.com" />
                </p>
                <p className="mb-4 text-gray-700">
                  <span className="font-semibold">Titular:</span> 
                  <strong className="block text-lg">Andrés Fuentes</strong>
                  <CopyIcon text="Andrés Fuentes" />
                </p>
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  )
}

export default Home

