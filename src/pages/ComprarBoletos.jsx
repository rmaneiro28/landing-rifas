import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Minus, Plus, Copy, Check, Upload } from 'lucide-react'

const ComprarBoletos = () => {
  const [ticketQuantity, setTicketQuantity] = useState(1)
  const [activeBank, setActiveBank] = useState('banesco')
  const [copiedText, setCopiedText] = useState('')
  const [selectedFile, setSelectedFile] = useState(null)
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    referenceNumber: ''
  })

  const pricePerTicketUSD = 3.00
  const exchangeRate = 313.33

  const handleCopy = async (text) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedText(text)
      setTimeout(() => setCopiedText(''), 1500)
    } catch (err) {
      console.error('Failed to copy text: ', err)
    }
  }

  const handleFileChange = (event) => {
    const file = event.target.files[0]
    setSelectedFile(file)
  }

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const updateTotals = () => {
    const usdTotal = (ticketQuantity * pricePerTicketUSD).toFixed(2)
    const bsTotal = (ticketQuantity * pricePerTicketUSD * exchangeRate).toFixed(2)
    return { usdTotal, bsTotal }
  }

  const { usdTotal, bsTotal } = updateTotals()

  const CopyIcon = ({ text }) => (
    <button 
      onClick={() => handleCopy(text)}
      className="ml-2 text-red-800 hover:text-red-600 transition-colors"
    >
      {copiedText === text ? <Check size={16} /> : <Copy size={16} />}
    </button>
  )

  return (
    <main className="py-16 px-5 flex flex-col items-center bg-gray-100 min-h-screen">
      <section className="bg-white p-12 rounded-2xl max-w-4xl w-full shadow-xl">
        <h1 className="text-red-800 text-5xl mb-10 text-center font-bold">BOLETOS</h1>
        
        {/* Ticket Quantity Selector */}
        <div className="flex items-center justify-center gap-4 mb-6">
          <Button 
            onClick={() => setTicketQuantity(Math.max(1, ticketQuantity - 1))}
            className="bg-red-800 hover:bg-red-900 text-white rounded-full w-12 h-12 flex items-center justify-center"
          >
            <Minus size={20} />
          </Button>
          <span className="text-3xl font-bold text-gray-800 min-w-16 text-center">{ticketQuantity}</span>
          <Button 
            onClick={() => setTicketQuantity(ticketQuantity + 1)}
            className="bg-red-800 hover:bg-red-900 text-white rounded-full w-12 h-12 flex items-center justify-center"
          >
            <Plus size={20} />
          </Button>
        </div>
        
        <p className="text-center text-xl mb-2">Total: USD <span className="font-bold">{usdTotal}</span></p>
        <p className="text-center text-xl mb-6">Total: Bs.S <span className="font-bold">{bsTotal}</span> ({ticketQuantity} boletos)</p>
        
        <div className="text-center mb-8">
          <Button className="bg-red-800 hover:bg-red-900 text-white px-8 py-3 rounded-full font-bold text-lg">
            ⭐ CONFIRMAR CANTIDAD ⭐
          </Button>
        </div>

        <div className="border-t border-gray-300 my-8"></div>

        {/* Personal Data Form */}
        <h2 className="text-2xl font-bold text-gray-800 mb-6">DATOS PERSONALES</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div>
            <Label htmlFor="first-name" className="text-gray-700 font-semibold">Nombre *</Label>
            <Input 
              id="first-name" 
              placeholder="Tu Nombre" 
              value={formData.firstName}
              onChange={(e) => handleInputChange('firstName', e.target.value)}
              className="mt-2"
              required 
            />
          </div>
          <div>
            <Label htmlFor="last-name" className="text-gray-700 font-semibold">Apellido *</Label>
            <Input 
              id="last-name" 
              placeholder="Tu Apellido" 
              value={formData.lastName}
              onChange={(e) => handleInputChange('lastName', e.target.value)}
              className="mt-2"
              required 
            />
          </div>
          <div>
            <Label htmlFor="phone" className="text-gray-700 font-semibold">Teléfono *</Label>
            <div className="flex mt-2">
              <Select defaultValue="+58">
                <SelectTrigger className="w-24">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="+58">VE +58</SelectItem>
                </SelectContent>
              </Select>
              <Input 
                id="phone" 
                placeholder="Ej: 4121234567" 
                value={formData.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                className="ml-2 flex-1"
                required 
              />
            </div>
          </div>
          <div>
            <Label htmlFor="email" className="text-gray-700 font-semibold">Correo *</Label>
            <Input 
              id="email" 
              type="email" 
              placeholder="ejemplo@dominio.com" 
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              className="mt-2"
              required 
            />
          </div>
        </div>

        <div className="border-t border-gray-300 my-8"></div>

        {/* Payment Methods */}
        <h2 className="text-2xl font-bold text-gray-800 mb-4">MODOS DE PAGO</h2>
        <p className="text-gray-600 mb-6">Elige una opción.</p>
        
        <h3 className="text-red-800 text-3xl mb-8 text-center font-bold">CUENTAS DE PAGO</h3>
        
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
        
        <div className="flex justify-center mb-8">
          {/* Banesco Details */}
          {activeBank === 'banesco' && (
            <div className="bg-gray-100 rounded-xl p-8 shadow-lg text-center max-w-md border border-gray-200">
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
            <div className="bg-gray-100 rounded-xl p-8 shadow-lg text-center max-w-md border border-gray-200">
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

        <div className="mb-8">
          <Label htmlFor="reference-number" className="text-gray-700 font-semibold">
            Número de referencia del comprobante de pago *
          </Label>
          <Input 
            id="reference-number" 
            placeholder="Ingresa el número de referencia" 
            value={formData.referenceNumber}
            onChange={(e) => handleInputChange('referenceNumber', e.target.value)}
            className="mt-2"
            required 
          />
        </div>

        <div className="border-t border-gray-300 my-8"></div>

        {/* Proof of Payment */}
        <h2 className="text-2xl font-bold text-gray-800 mb-6">COMPROBANTE DE PAGO</h2>
        <div className="mb-8">
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
            <input 
              type="file" 
              id="proof-upload" 
              accept="image/*" 
              onChange={handleFileChange}
              className="hidden" 
            />
            <label 
              htmlFor="proof-upload" 
              className="cursor-pointer flex flex-col items-center gap-4 text-gray-600 hover:text-red-800 transition-colors"
            >
              <Upload size={48} />
              <span className="text-lg font-semibold">Foto o Captura de Pantalla</span>
            </label>
            {selectedFile && (
              <p className="mt-4 text-green-600 font-semibold">{selectedFile.name}</p>
            )}
          </div>
        </div>

        <div className="text-center">
          <Button className="bg-red-800 hover:bg-red-900 text-white px-12 py-4 rounded-full font-bold text-xl">
            Enviar
          </Button>
        </div>
      </section>
    </main>
  )
}

export default ComprarBoletos

