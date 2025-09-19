"use client"
import { Share2, MapPin, Clock, Phone, FileText, Instagram, Facebook, Globe, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"

const storeData = {
  id: "padaria-central",
  name: "Padaria do Bairro",
  category: "Padarias",
  cnpj: "00.623.904/0001-73",
  image: "/bakery-hero-image.jpg",
  description:
    "Culinária italiana autêntica com ingredientes frescos e ambiente acolhedor. Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
  shortDescription:
    "Culinária italiana autêntica com ingredientes frescos e ambiente acolhedor. Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
  address: "Av. Principal, nº 456",
  addressDetailed: "Rua das Palmeiras, 456",
  phone: "(12) 3456-7891",
  phoneDetailed: "(12) 3456-7890",
  whatsapp: "5512345678901",
  hours: {
    standard: "Segunda a Sexta: 09:00 - 18:00\nSábados: 09:00 - 12:00",
    extended: "Terça a Domingo: 11:00 - 20:00",
    special: "25 de Dezembro: 10:00 - 15:00",
  },
  isOpen: true,
  openUntil: "20h",
  openUntilDetailed: "23:00",
  plan: "gold", // Can be: basic, silver, gold
  specialties: ["Massas artesanais", "Pizzas no forno a lenha", "Vinhos selecionados"],
  promotion: "20% OFF em pizzas até domingo",
}

export default function PadariaCentralPage() {
  const router = useRouter()

  const handleWhatsApp = () => {
    const message = encodeURIComponent(`Olá! Gostaria de entrar em contato com a ${storeData.name}.`)
    window.open(`https://wa.me/${storeData.whatsapp}?text=${message}`, "_blank")
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: storeData.name,
        text: storeData.description,
        url: window.location.href,
      })
    }
  }

  const handleRoute = () => {
    const address = encodeURIComponent(storeData.addressDetailed || storeData.address)
    window.open(`https://maps.google.com/?q=${address}`, "_blank")
  }

  const handleBack = () => {
    router.back()
  }

  const renderBasicPlan = () => (
    <div className="min-h-screen bg-white">
      <div className="flex items-center p-4 border-b border-gray-200">
        <Button onClick={handleBack} variant="ghost" size="sm" className="text-teal-500 hover:bg-teal-50">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Voltar
        </Button>
      </div>

      {/* Hero Image with Badge */}
      <div className="relative h-64">
        <img src={storeData.image || "/placeholder.svg"} alt={storeData.name} className="w-full h-full object-cover" />
        <div className="absolute top-4 right-4">
          <span className="bg-teal-500 text-white px-3 py-1 rounded-full text-sm font-medium">Outras Lojas</span>
        </div>
      </div>

      <div className="px-6 py-6">
        {/* WhatsApp Button */}
        <div className="text-right mb-4">
          <Button
            onClick={handleWhatsApp}
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-full"
          >
            WhatsApp
          </Button>
        </div>

        {/* Store Info */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-teal-500 mb-2">{storeData.name}</h1>
          <p className="text-gray-600 mb-4">({storeData.category})</p>

          <div className="space-y-2 text-gray-700">
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-teal-500" />
              <span>{storeData.cnpj}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-teal-500" />
              <span>{storeData.address}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-teal-500" />
              <span>Aberto até {storeData.openUntil}</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-teal-500" />
              <span>{storeData.phone}</span>
            </div>
          </div>
        </div>

        {/* Detailed Hours */}
        <div className="mb-6">
          <h2 className="text-xl font-bold text-teal-500 mb-4">Horário de Funcionamento:</h2>
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-gray-800 mb-1">Horário comercial padrão:</h3>
              <div className="text-gray-700 text-sm space-y-1">
                <p>
                  <em>Segunda a Sexta: 09:00 - 18:00</em>
                </p>
                <p>
                  <em>Sábados: 09:00 - 12:00</em>
                </p>
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 mb-1">Horário estendido:</h3>
              <p className="text-gray-700 text-sm">
                <em>Terça a Domingo: 11:00 - 20:00</em>
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 mb-1">Exemplo com horário especial de feriado:</h3>
              <p className="text-gray-700 text-sm">
                <em>25 de Dezembro: 10:00 - 15:00</em>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  const renderSilverPlan = () => (
    <div className="min-h-screen bg-white">
      <div className="flex items-center p-4 border-b border-gray-200">
        <Button onClick={handleBack} variant="ghost" size="sm" className="text-teal-500 hover:bg-teal-50">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Voltar
        </Button>
      </div>

      {/* Hero Image with Badge and Dots */}
      <div className="relative h-64">
        <img src={storeData.image || "/placeholder.svg"} alt={storeData.name} className="w-full h-full object-cover" />
        <div className="absolute top-4 right-4">
          <span className="bg-teal-500 text-white px-3 py-1 rounded-full text-sm font-medium">Lojas Populares</span>
        </div>
        {/* Page Indicators */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
          <div className="w-2 h-2 bg-teal-500 rounded-full"></div>
          <div className="w-2 h-2 bg-teal-300 rounded-full"></div>
          <div className="w-2 h-2 bg-teal-300 rounded-full"></div>
        </div>
      </div>

      <div className="px-6 py-6">
        {/* Header with Share Button */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-teal-500">{storeData.name}</h1>
          <Button
            onClick={handleShare}
            variant="outline"
            className="text-teal-500 border-teal-500 hover:bg-teal-50 bg-transparent"
          >
            <Share2 className="w-4 h-4 mr-2" />
            Compartilhar
          </Button>
        </div>

        <p className="text-gray-600 mb-6">({storeData.category})</p>

        {/* CNPJ */}
        <div className="flex items-center gap-2 mb-6">
          <FileText className="w-4 h-4 text-teal-500" />
          <span className="font-semibold">{storeData.cnpj}</span>
        </div>

        {/* About Section */}
        <div className="mb-6">
          <h2 className="text-lg font-bold text-teal-500 mb-3">Sobre</h2>
          <p className="text-gray-700 text-sm leading-relaxed">{storeData.shortDescription}</p>
        </div>

        {/* Contact Info */}
        <div className="space-y-4 mb-6">
          <div>
            <h3 className="text-lg font-bold text-teal-500 mb-2">Endereço</h3>
            <p className="text-gray-700">{storeData.addressDetailed}</p>
          </div>

          <div>
            <h3 className="text-lg font-bold text-teal-500 mb-2">Telefone</h3>
            <p className="text-gray-700">{storeData.phoneDetailed}</p>
          </div>

          <div>
            <h3 className="text-lg font-bold text-teal-500 mb-2">Horário de funcionamento</h3>
            <p className="text-gray-700">Aberto até {storeData.openUntilDetailed}</p>
          </div>
        </div>

        {/* Social Media Icons */}
        <div className="flex gap-4 mb-6">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
            <Instagram className="w-6 h-6 text-white" />
          </div>
          <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
            <Facebook className="w-6 h-6 text-white" />
          </div>
          <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center">
            <Globe className="w-6 h-6 text-white" />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <Button
            onClick={handleRoute}
            className="bg-teal-500 hover:bg-teal-600 text-white px-8 py-3 rounded-full flex-1"
          >
            Ver rotas
          </Button>
          <Button
            onClick={handleWhatsApp}
            className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-full flex-1"
          >
            WhatsApp
          </Button>
        </div>
      </div>
    </div>
  )

  const renderGoldPlan = () => (
    <div className="min-h-screen bg-white">
      <div className="flex items-center p-4 border-b border-gray-200">
        <Button onClick={handleBack} variant="ghost" size="sm" className="text-teal-500 hover:bg-teal-50">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Voltar
        </Button>
      </div>

      {/* Hero Image with Badge and More Dots */}
      <div className="relative h-64">
        <img src={storeData.image || "/placeholder.svg"} alt={storeData.name} className="w-full h-full object-cover" />
        <div className="absolute top-4 right-4">
          <span className="bg-teal-500 text-white px-3 py-1 rounded-full text-sm font-medium">Lojas Destaque</span>
        </div>
        {/* Page Indicators - More dots for premium */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
          <div className="w-2 h-2 bg-teal-500 rounded-full"></div>
          <div className="w-2 h-2 bg-teal-300 rounded-full"></div>
          <div className="w-2 h-2 bg-teal-300 rounded-full"></div>
          <div className="w-2 h-2 bg-teal-300 rounded-full"></div>
          <div className="w-2 h-2 bg-teal-300 rounded-full"></div>
        </div>
      </div>

      <div className="px-6 py-6">
        {/* Header with Share Button */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-teal-500">{storeData.name}</h1>
          <Button
            onClick={handleShare}
            variant="outline"
            className="text-teal-500 border-teal-500 hover:bg-teal-50 bg-transparent"
          >
            <Share2 className="w-4 h-4 mr-2" />
            Compartilhar
          </Button>
        </div>

        <p className="text-gray-600 mb-6">({storeData.category})</p>

        {/* CNPJ */}
        <div className="flex items-center gap-2 mb-6">
          <FileText className="w-4 h-4 text-teal-500" />
          <span className="font-semibold">{storeData.cnpj}</span>
        </div>

        {/* Promotion Banner */}
        <div className="bg-teal-100 border border-teal-200 rounded-lg p-4 mb-6 flex items-center gap-3">
          <div className="text-teal-600">🎁</div>
          <span className="text-teal-700 font-medium">{storeData.promotion}</span>
        </div>

        {/* About Section */}
        <div className="mb-6">
          <h2 className="text-lg font-bold text-teal-500 mb-3">Sobre</h2>
          <p className="text-gray-700 text-sm leading-relaxed mb-4">{storeData.description}</p>

          {/* Specialty Tags */}
          <div className="flex flex-wrap gap-2">
            {storeData.specialties.map((specialty, index) => (
              <span key={index} className="bg-teal-500 text-white px-3 py-1 rounded-full text-sm">
                {specialty}
              </span>
            ))}
          </div>
        </div>

        {/* Contact Info */}
        <div className="space-y-4 mb-6">
          <div>
            <h3 className="text-lg font-bold text-teal-500 mb-2">Endereço</h3>
            <p className="text-gray-700">{storeData.addressDetailed}</p>
          </div>

          <div>
            <h3 className="text-lg font-bold text-teal-500 mb-2">Telefone</h3>
            <p className="text-gray-700">{storeData.phoneDetailed}</p>
          </div>

          <div>
            <h3 className="text-lg font-bold text-teal-500 mb-2">Horário de funcionamento</h3>
            <p className="text-gray-700">Aberto até {storeData.openUntilDetailed}</p>
          </div>
        </div>

        {/* Social Media Icons */}
        <div className="flex gap-4 mb-6">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
            <Instagram className="w-6 h-6 text-white" />
          </div>
          <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
            <Facebook className="w-6 h-6 text-white" />
          </div>
          <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center">
            <Globe className="w-6 h-6 text-white" />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <Button
            onClick={handleRoute}
            className="bg-teal-500 hover:bg-teal-600 text-white px-8 py-3 rounded-full flex-1"
          >
            Ver rotas
          </Button>
          <Button
            onClick={handleWhatsApp}
            className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-full flex-1"
          >
            WhatsApp
          </Button>
        </div>
      </div>
    </div>
  )

  switch (storeData.plan) {
    case "basic":
      return renderBasicPlan()
    case "silver":
      return renderSilverPlan()
    case "gold":
      return renderGoldPlan()
    default:
      return renderBasicPlan()
  }
}
