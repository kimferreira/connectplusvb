"use client"

import type React from "react"

import { useState, useEffect } from "react"
import {
  ArrowLeft,
  Store,
  Upload,
  X,
  Edit,
  Save,
  Phone,
  Mail,
  MapPin,
  CreditCard,
  ImageIcon,
  BarChart3,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Link from "next/link"
import { uploadMerchantImage, getMerchantImages } from "@/lib/supabase"

const plans = {
  basic: {
    name: "Básico",
    price: "Gratuito",
    color: "bg-teal-500",
    features: ["📞 Telefone", "📍 Endereço", "🆔 CNPJ", "🖼️ 1 Foto", "⏰ Horário de funcionamento"],
    maxPhotos: 1,
  },
  silver: {
    name: "Prata",
    price: "R$ 29,90/mês",
    color: "bg-gray-400",
    features: [
      "✅ Tudo do Plano Básico",
      "🖼️ Até 3 Fotos",
      "🔗 Links para Redes Sociais",
      "🔝 Prioridade na Visualização",
    ],
    maxPhotos: 3,
  },
  gold: {
    name: "Ouro",
    price: "R$ 59,90/mês",
    color: "bg-amber-500",
    features: [
      "✅ Tudo do Plano Prata",
      "🖼️ Até 5 Fotos",
      "✨ Destaque visual no app",
      "🎁 Sorteio semanal para destaque na home",
    ],
    maxPhotos: 5,
  },
}

export default function MerchantDashboard() {
  const [isEditing, setIsEditing] = useState(false)
  const [storeData, setStoreData] = useState({
    name: "",
    description: "",
    category: "",
    plan: "basic" as keyof typeof plans,
    email: "",
    phone: "",
    whatsapp: "",
    address: "",
    hours: {
      "Segunda a Sexta": "06:00 - 22:00",
      Sábado: "06:00 - 20:00",
      Domingo: "07:00 - 18:00",
    },
    social: {
      instagram: "",
      facebook: "",
    },
  })

  const [photos, setPhotos] = useState<string[]>([])
  const [logo, setLogo] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [uploadingPhoto, setUploadingPhoto] = useState(false)
  const [uploadingLogo, setUploadingLogo] = useState(false)

  useEffect(() => {
    // Verificar se é um lojista logado
    const userData = localStorage.getItem("user_data")
    const userType = localStorage.getItem("user_type")

    if (!userData || userType !== "merchant") {
      window.location.href = "/auth/merchant-login"
      return
    }

    const merchant = JSON.parse(userData)
    setStoreData({
      name: merchant.store_name || "",
      description: merchant.description || "",
      category: merchant.category || "",
      plan: merchant.plan || "basic",
      email: merchant.email || "",
      phone: merchant.phone || "",
      whatsapp: merchant.whatsapp || "",
      address: `${merchant.street || ""}, ${merchant.number || ""} - ${merchant.neighborhood || ""}, ${merchant.city || ""}-${merchant.state || ""}`,
      hours: merchant.business_hours || {
        "Segunda a Sexta": "06:00 - 22:00",
        Sábado: "06:00 - 20:00",
        Domingo: "07:00 - 18:00",
      },
      social: {
        instagram: merchant.social_instagram || "",
        facebook: merchant.social_facebook || "",
      },
    })

    loadImages(merchant.id)
  }, [])

  const loadImages = async (merchantId: string) => {
    try {
      const result = await getMerchantImages(merchantId)
      if (result.success && result.data) {
        const logoImage = result.data.find((img) => img.image_type === "logo")
        const galleryImages = result.data.filter((img) => img.image_type === "gallery")

        if (logoImage) {
          setLogo(logoImage.image_url)
        }

        setPhotos(galleryImages.map((img) => img.image_url))
      }
    } catch (error) {
      console.error("Erro ao carregar imagens:", error)
    }
  }

  const handleSave = () => {
    setIsEditing(false)
    // Aqui seria implementada a lógica para salvar no backend
    console.log("Dados salvos:", storeData)
  }

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    if (files.length === 0) return

    const userData = localStorage.getItem("user_data")
    if (!userData) return

    const merchant = JSON.parse(userData)
    const maxPhotos = plans[storeData.plan].maxPhotos

    setUploadingPhoto(true)

    try {
      for (const file of files) {
        if (photos.length >= maxPhotos) break

        const result = await uploadMerchantImage(merchant.id, file, "gallery")
        if (result.success && result.data) {
          setPhotos((prev) => [...prev, result.data.image_url])
        }
      }
    } catch (error) {
      console.error("Erro ao fazer upload:", error)
    } finally {
      setUploadingPhoto(false)
    }
  }

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const userData = localStorage.getItem("user_data")
    if (!userData) return

    const merchant = JSON.parse(userData)
    setUploadingLogo(true)

    try {
      const result = await uploadMerchantImage(merchant.id, file, "logo")
      if (result.success && result.data) {
        setLogo(result.data.image_url)
      }
    } catch (error) {
      console.error("Erro ao fazer upload do logo:", error)
    } finally {
      setUploadingLogo(false)
    }
  }

  const removePhoto = async (photoUrl: string) => {
    // Aqui você implementaria a lógica para deletar a imagem
    setPhotos(photos.filter((photo) => photo !== photoUrl))
  }

  const currentPlan = plans[storeData.plan]

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-500 to-teal-500 text-white p-4 shadow-lg" role="banner">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/user">
              <Button variant="ghost" size="sm" className="text-white p-1" aria-label="Voltar">
                <ArrowLeft className="w-5 h-5" aria-hidden="true" />
              </Button>
            </Link>
            <h1 className="text-xl font-bold">Dashboard</h1>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/merchant/analytics">
              <Button variant="ghost" size="sm" className="text-white p-1" aria-label="Analytics">
                <BarChart3 className="w-5 h-5" />
              </Button>
            </Link>
            <Badge className={`${currentPlan.color} text-white`}>{currentPlan.name}</Badge>
          </div>
        </div>
      </header>

      <main className="p-4" role="main">
        {/* Store Overview */}
        <Card className="mb-6">
          <CardHeader className="bg-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden">
                  {uploadingLogo ? (
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="w-6 h-6 border-2 border-teal-600 border-t-transparent rounded-full animate-spin"></div>
                    </div>
                  ) : (
                    <img
                      src={logo || "/placeholder.svg?height=64&width=64"}
                      alt="Logo da loja"
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
                <div>
                  <CardTitle className="text-xl">{storeData.name}</CardTitle>
                  <p className="text-gray-600">{storeData.category}</p>
                </div>
              </div>
              <Button
                variant={isEditing ? "default" : "outline"}
                onClick={isEditing ? handleSave : () => setIsEditing(true)}
                className={isEditing ? "bg-teal-600 hover:bg-teal-700" : ""}
                disabled={isLoading}
              >
                {isEditing ? <Save className="w-4 h-4 mr-2" /> : <Edit className="w-4 h-4 mr-2" />}
                {isEditing ? "Salvar" : "Editar"}
              </Button>
            </div>
          </CardHeader>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <Link href="/merchant/analytics">
            <Card className="hover:shadow-md transition-shadow cursor-pointer">
              <CardContent className="p-4 text-center bg-white">
                <BarChart3 className="w-8 h-8 text-teal-600 mx-auto mb-2" />
                <h3 className="font-semibold text-gray-800">Analytics</h3>
                <p className="text-sm text-gray-600">Ver estatísticas</p>
              </CardContent>
            </Card>
          </Link>
          <Card className="hover:shadow-md transition-shadow cursor-pointer">
            <CardContent className="p-4 text-center bg-white">
              <CreditCard className="w-8 h-8 text-teal-600 mx-auto mb-2" />
              <h3 className="font-semibold text-gray-800">Plano</h3>
              <p className="text-sm text-gray-600">{currentPlan.name}</p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="info" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 bg-white">
            <TabsTrigger value="info">Informações</TabsTrigger>
            <TabsTrigger value="photos">Fotos</TabsTrigger>
            <TabsTrigger value="plan">Plano</TabsTrigger>
          </TabsList>

          {/* Informações */}
          <TabsContent value="info" className="space-y-6">
            <Card>
              <CardHeader className="bg-white">
                <CardTitle className="flex items-center gap-2">
                  <Store className="w-5 h-5" />
                  Informações da Loja
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 bg-white">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Descrição</label>
                  {isEditing ? (
                    <Textarea
                      value={storeData.description}
                      onChange={(e) => setStoreData({ ...storeData, description: e.target.value })}
                      placeholder="Descreva sua loja..."
                      rows={3}
                    />
                  ) : (
                    <p className="text-gray-600 p-3 bg-gray-50 rounded-lg">
                      {storeData.description || "Adicione uma descrição para sua loja"}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">E-mail</label>
                    {isEditing ? (
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <Input
                          value={storeData.email}
                          onChange={(e) => setStoreData({ ...storeData, email: e.target.value })}
                          className="pl-10"
                        />
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
                        <Mail className="w-4 h-4 text-gray-500" />
                        <span className="text-gray-600">{storeData.email}</span>
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Telefone</label>
                    {isEditing ? (
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <Input
                          value={storeData.phone}
                          onChange={(e) => setStoreData({ ...storeData, phone: e.target.value })}
                          className="pl-10"
                        />
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
                        <Phone className="w-4 h-4 text-gray-500" />
                        <span className="text-gray-600">{storeData.phone}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Endereço</label>
                  {isEditing ? (
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <Input
                        value={storeData.address}
                        onChange={(e) => setStoreData({ ...storeData, address: e.target.value })}
                        className="pl-10"
                      />
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
                      <MapPin className="w-4 h-4 text-gray-500" />
                      <span className="text-gray-600">{storeData.address}</span>
                    </div>
                  )}
                </div>

                {/* Horário de funcionamento */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Horário de Funcionamento</label>
                  <div className="space-y-2">
                    {Object.entries(storeData.hours).map(([day, hours]) => (
                      <div key={day} className="flex justify-between items-center p-2 bg-gray-50 rounded-lg">
                        <span className="text-gray-600 font-medium">{day}</span>
                        {isEditing ? (
                          <Input
                            value={hours}
                            onChange={(e) =>
                              setStoreData({
                                ...storeData,
                                hours: { ...storeData.hours, [day]: e.target.value },
                              })
                            }
                            className="w-32 h-8"
                          />
                        ) : (
                          <span className="text-gray-800">{hours}</span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Redes sociais */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Redes Sociais</label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-gray-500 mb-1">Instagram</label>
                      {isEditing ? (
                        <Input
                          value={storeData.social.instagram}
                          onChange={(e) =>
                            setStoreData({
                              ...storeData,
                              social: { ...storeData.social, instagram: e.target.value },
                            })
                          }
                          placeholder="@usuario"
                        />
                      ) : (
                        <p className="text-gray-600 p-2 bg-gray-50 rounded">
                          {storeData.social.instagram || "Não informado"}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="block text-xs text-gray-500 mb-1">Facebook</label>
                      {isEditing ? (
                        <Input
                          value={storeData.social.facebook}
                          onChange={(e) =>
                            setStoreData({
                              ...storeData,
                              social: { ...storeData.social, facebook: e.target.value },
                            })
                          }
                          placeholder="Nome da página"
                        />
                      ) : (
                        <p className="text-gray-600 p-2 bg-gray-50 rounded">
                          {storeData.social.facebook || "Não informado"}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Fotos */}
          <TabsContent value="photos" className="space-y-6">
            <Card className="bg-white">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <ImageIcon className="w-5 h-5" />
                    Galeria de Fotos
                  </CardTitle>
                  <Badge variant="outline">
                    {photos.length}/{currentPlan.maxPhotos} fotos
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Logo */}
                <div>
                  <h3 className="font-medium text-gray-800 mb-2">Logo da Loja</h3>
                  <div className="flex items-center gap-4">
                    <div className="w-20 h-20 bg-gray-100 rounded-lg overflow-hidden">
                      {uploadingLogo ? (
                        <div className="w-full h-full flex items-center justify-center">
                          <div className="w-6 h-6 border-2 border-teal-600 border-t-transparent rounded-full animate-spin"></div>
                        </div>
                      ) : (
                        <img
                          src={logo || "/placeholder.svg?height=80&width=80"}
                          alt="Logo atual"
                          className="w-full h-full object-cover"
                        />
                      )}
                    </div>
                    <div>
                      <label htmlFor="logo-upload">
                        <Button variant="outline" size="sm" disabled={uploadingLogo} asChild>
                          <span className="cursor-pointer">
                            <Upload className="w-4 h-4 mr-2" />
                            {uploadingLogo ? "Enviando..." : "Alterar Logo"}
                          </span>
                        </Button>
                      </label>
                      <input
                        id="logo-upload"
                        type="file"
                        accept="image/*"
                        onChange={handleLogoUpload}
                        className="hidden"
                      />
                      <p className="text-xs text-gray-500 mt-1">PNG, JPG até 5MB</p>
                    </div>
                  </div>
                </div>

                {/* Fotos da loja */}
                <div>
                  <h3 className="font-medium text-gray-800 mb-2">Fotos da Loja</h3>
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    {photos.map((photo, index) => (
                      <div key={index} className="relative group">
                        <div className="w-full h-32 bg-gray-100 rounded-lg overflow-hidden">
                          <img
                            src={photo || "/placeholder.svg"}
                            alt={`Foto ${index + 1}`}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removePhoto(photo)}
                          className="absolute top-2 right-2 w-6 h-6 p-0 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
                        >
                          <X className="w-3 h-3" />
                        </Button>
                      </div>
                    ))}
                  </div>

                  {photos.length < currentPlan.maxPhotos && (
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6">
                      <label htmlFor="photos-upload" className="cursor-pointer">
                        <div className="text-center">
                          {uploadingPhoto ? (
                            <div className="flex flex-col items-center">
                              <div className="w-8 h-8 border-2 border-teal-600 border-t-transparent rounded-full animate-spin mb-2"></div>
                              <p className="text-sm text-gray-600">Enviando fotos...</p>
                            </div>
                          ) : (
                            <>
                              <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                              <p className="text-sm text-gray-600">Adicionar mais fotos</p>
                              <p className="text-xs text-gray-500">PNG, JPG até 5MB cada</p>
                            </>
                          )}
                        </div>
                        <input
                          id="photos-upload"
                          type="file"
                          accept="image/*"
                          multiple
                          onChange={handlePhotoUpload}
                          className="hidden"
                          disabled={uploadingPhoto}
                        />
                      </label>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Plano */}
          <TabsContent value="plan" className="space-y-6">
            <Card>
              <CardHeader className="bg-white">
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="w-5 h-5" />
                  Gerenciar Plano
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 bg-white">
                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className={`w-3 h-3 rounded-full ${currentPlan.color}`}></div>
                      <span className="font-semibold">Plano Atual: {currentPlan.name}</span>
                    </div>
                    <Badge className={`${currentPlan.color} text-white`}>{currentPlan.price}</Badge>
                  </div>
                  <div className="text-sm text-gray-600 space-y-1">
                    {currentPlan.features.map((feature, index) => (
                      <div key={index}>{feature}</div>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="font-medium text-gray-800">Outros Planos Disponíveis</h3>
                  {Object.entries(plans)
                    .filter(([key]) => key !== storeData.plan)
                    .map(([key, plan]) => (
                      <div key={key} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <div className={`w-3 h-3 rounded-full ${plan.color}`}></div>
                            <span className="font-semibold">{plan.name}</span>
                            <Badge variant="outline">{plan.price}</Badge>
                          </div>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setStoreData({ ...storeData, plan: key as keyof typeof plans })}
                          >
                            {key === "basic" ? "Fazer Downgrade" : "Fazer Upgrade"}
                          </Button>
                        </div>
                        <div className="text-sm text-gray-600 space-y-1">
                          {plan.features.map((feature, index) => (
                            <div key={index}>{feature}</div>
                          ))}
                        </div>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      {/* Bottom Navigation */}
      <nav
        className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-2"
        role="navigation"
        aria-label="Navegação principal"
      >
        <div className="flex justify-around">
          <Link href="/" className="flex flex-col items-center gap-1 p-2">
            <div className="w-6 h-6 text-gray-500">🏠</div>
            <span className="text-xs text-gray-500">Home</span>
          </Link>
          <Link href="/favorites" className="flex flex-col items-center gap-1 p-2">
            <div className="w-6 h-6 text-gray-500">❤️</div>
            <span className="text-xs text-gray-500">Favoritos</span>
          </Link>
          <Link href="/user" className="flex flex-col items-center gap-1 p-2">
            <div className="w-6 h-6 text-teal-600">👤</div>
            <span className="text-xs text-teal-600 font-medium">Usuário</span>
          </Link>
        </div>
      </nav>
    </div>
  )
}
