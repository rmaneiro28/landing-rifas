import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { MessageCircle, Phone, Mail, MapPin } from 'lucide-react'

const Contacto = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission here
    console.log('Form submitted:', formData)
    alert('Mensaje enviado correctamente. Te contactaremos pronto.')
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    })
  }

  return (
    <main className="py-16 px-5 flex flex-col items-center bg-gray-100 min-h-screen">
      <section className="bg-white p-12 rounded-2xl max-w-4xl w-full shadow-xl">
        <h1 className="text-red-800 text-5xl mb-8 text-left font-bold">Contacto</h1>
        <p className="text-gray-600 text-lg mb-10">
          Aquí puedes contactarnos vía WhatsApp o mediante el formulario de contacto.
        </p>

        {/* Contact Methods */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="bg-green-50 p-6 rounded-xl border border-green-200">
            <div className="flex items-center gap-4 mb-4">
              <MessageCircle className="text-green-600" size={32} />
              <h3 className="text-xl font-bold text-green-800">WhatsApp</h3>
            </div>
            <p className="text-gray-700 mb-4">
              Contáctanos directamente por WhatsApp para una respuesta rápida.
            </p>
            <Button 
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-full font-bold"
              onClick={() => window.open('https://wa.me/584122144891', '_blank')}
            >
              Abrir WhatsApp
            </Button>
          </div>

          <div className="bg-blue-50 p-6 rounded-xl border border-blue-200">
            <div className="flex items-center gap-4 mb-4">
              <Phone className="text-blue-600" size={32} />
              <h3 className="text-xl font-bold text-blue-800">Teléfono</h3>
            </div>
            <p className="text-gray-700 mb-2">
              <strong>+58 4122144891</strong>
            </p>
            <p className="text-gray-600 text-sm">
              Horario de atención: Lunes a Viernes, 9:00 AM - 6:00 PM
            </p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-gray-50 p-8 rounded-xl border border-gray-200">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
            <Mail size={28} />
            Formulario de Contacto
          </h2>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="name" className="text-gray-700 font-semibold">
                  Nombre *
                </Label>
                <Input
                  id="name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="mt-2"
                  required
                />
              </div>
              
              <div>
                <Label htmlFor="email" className="text-gray-700 font-semibold">
                  Correo Electrónico *
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className="mt-2"
                  required
                />
              </div>
            </div>
            
            <div>
              <Label htmlFor="subject" className="text-gray-700 font-semibold">
                Asunto
              </Label>
              <Input
                id="subject"
                type="text"
                value={formData.subject}
                onChange={(e) => handleInputChange('subject', e.target.value)}
                className="mt-2"
              />
            </div>
            
            <div>
              <Label htmlFor="message" className="text-gray-700 font-semibold">
                Mensaje *
              </Label>
              <Textarea
                id="message"
                rows={5}
                value={formData.message}
                onChange={(e) => handleInputChange('message', e.target.value)}
                className="mt-2 resize-none"
                required
              />
            </div>
            
            <div className="text-center">
              <Button 
                type="submit" 
                className="bg-red-800 hover:bg-red-900 text-white px-12 py-4 rounded-full font-bold text-lg"
              >
                Enviar Mensaje
              </Button>
            </div>
          </form>
        </div>

        {/* Additional Contact Info */}
        <div className="mt-12 bg-red-50 p-6 rounded-xl border border-red-200">
          <h3 className="text-xl font-bold text-red-800 mb-4 flex items-center gap-2">
            <MapPin size={24} />
            Información Adicional
          </h3>
          <div className="text-gray-700 space-y-2">
            <p><strong>Ubicación:</strong> Caracas, Venezuela</p>
            <p><strong>Sitio Web:</strong> www.sorteosdoalves.com</p>
            <p><strong>Instagram:</strong> @sorteosdoalves</p>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Contacto

