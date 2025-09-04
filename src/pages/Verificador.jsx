import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Search } from 'lucide-react'

const Verificador = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [searchResults, setSearchResults] = useState(null)

  const handleSearch = () => {
    // Simulate search functionality
    if (searchTerm.trim()) {
      // This would normally make an API call
      setSearchResults({
        found: false,
        message: `No se encontraron boletos con el número "${searchTerm}"`
      })
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch()
    }
  }

  return (
    <main className="py-16 px-5 flex flex-col items-center bg-gray-100 min-h-screen">
      <section className="bg-white p-12 rounded-2xl max-w-4xl w-full shadow-xl text-left border border-gray-200">
        <h1 className="text-gray-800 text-6xl mb-8 text-center font-extrabold leading-tight">
          VERIFICADOR DE BOLETOS
        </h1>
        
        <p className="text-gray-600 text-lg mb-10 text-center">
          Ingresa el número de tu boleto para verificar su estado en el sorteo.
        </p>
        
        <div className="flex flex-col items-center gap-6 mt-10">
          <div className="relative w-full max-w-lg">
            <Input
              id="ticket-search-input"
              type="text"
              placeholder="Ingresa el número de tu boleto"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyPress={handleKeyPress}
              className="w-full px-8 py-6 border-2 border-gray-300 rounded-full text-xl text-center bg-white text-gray-800 transition-all duration-300 focus:border-red-800 focus:shadow-lg focus:shadow-red-800/30 placeholder:text-red-800 placeholder:opacity-80"
            />
          </div>
          
          <Button
            onClick={handleSearch}
            className="bg-red-800 hover:bg-red-900 text-white px-12 py-4 rounded-full font-bold text-xl transition-all duration-300 hover:-translate-y-1 shadow-lg hover:shadow-xl flex items-center gap-2"
          >
            <Search size={24} />
            BUSCAR BOLETO
          </Button>
        </div>
        
        {searchResults && (
          <div className="mt-10 p-6 bg-gray-100 rounded-xl border border-gray-200">
            <div className="text-center">
              {searchResults.found ? (
                <div className="text-green-600">
                  <h3 className="text-2xl font-bold mb-2">¡Boleto Encontrado!</h3>
                  <p className="text-lg">{searchResults.message}</p>
                </div>
              ) : (
                <div className="text-red-600">
                  <h3 className="text-2xl font-bold mb-2">Boleto No Encontrado</h3>
                  <p className="text-lg">{searchResults.message}</p>
                  <p className="text-sm text-gray-600 mt-4">
                    Verifica que el número esté correcto o contacta con soporte.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
        
        <div className="mt-12 p-6 bg-blue-50 rounded-xl border border-blue-200">
          <h3 className="text-xl font-bold text-blue-800 mb-4">¿Cómo funciona el verificador?</h3>
          <ul className="text-blue-700 space-y-2">
            <li>• Ingresa el número exacto de tu boleto</li>
            <li>• El sistema buscará en nuestra base de datos</li>
            <li>• Recibirás información sobre el estado de tu boleto</li>
            <li>• Si tienes problemas, contacta con nuestro soporte</li>
          </ul>
        </div>
      </section>
    </main>
  )
}

export default Verificador

