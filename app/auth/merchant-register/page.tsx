"use client"

import type React from "react"

import { useState } from "react"
import {
  ArrowLeft,
  Eye,
  EyeOff,
  Mail,
  Lock,
  Store,
  Phone,
  User,
  CheckCircle,
  XCircle,
  Upload,
  X,
  Camera,
  Clock,
  Loader2,
  MapPin,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { registerMerchant } from "@/lib/auth"

const categories = [
  "Açougue",
  "Academia",
  "Acessórios",
  "Agências de turismo",
  "Autoescolas",
  "Autopeças",
  "Bancos",
  "Barbearia",
  "Bares",
  "Bazares",
  "Borracharia",
  "Cafés",
  "Centros de estética",
  "Clínicas médicas",
  "Clínicas veterinárias",
  "Consultórios odontológicos",
  "Empórios",
  "Escritórios de contabilidade",
  "Farmácias",
  "Floriculturas",
  "Hortifrutis",
  "Imobiliárias",
  "Lanchonetes",
  "Lava-rápidos",
  "Lavanderias",
  "Livrarias",
  "Lojas de artigos esportivos",
  "Lojas de brinquedos",
  "Lojas de calçados",
  "Lojas de conveniência",
  "Lojas de decoração",
  "Lojas de eletrônicos",
  "Lojas de materiais de construção",
  "Lojas de móveis",
  "Lojas de roupas",
  "Lojas de utensílios domésticos",
  "Lotéricas",
  "Mercearias",
  "Oficinas mecânicas",
  "Padarias",
  "Papelarias",
  "Peixarias",
  "Pet shops",
  "Postos de combustível",
  "Quitandas",
  "Restaurantes",
  "Salões de beleza",
  "Sorveterias",
  "Supermercados",
]

const plans = {
  basic: {
    name: "Básico",
    price: "Gratuito",
    color: "bg-green-500",
    features: ["📞 Telefone", "📍 Endereço", "🆔 CNPJ", "🖼️ 1 Foto", "⏰ Horário de funcionamento"],
    maxPhotos: 1,
    description: "Ideal para quem quer apenas uma presença simples no app",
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
    description: "Indicado para quem quer mais visibilidade",
  },
  gold: {
    name: "Ouro",
    price: "R$ 59,90/mês",
    color: "bg-yellow-500",
    features: [
      "✅ Tudo do Plano Prata",
      "🖼️ Até 5 Fotos",
      "✨ Destaque visual no app",
      "🎁 Sorteio semanal para destaque na home",
    ],
    maxPhotos: 5,
    description: "Perfeito para máxima exposição e atrair mais clientes",
  },
}

// Interface para resposta da API ViaCEP
interface ViaCEPResponse {
  cep: string
  logradouro: string
  complemento: string
  bairro: string
  localidade: string
  uf: string
  ibge: string
  gia: string
  ddd: string
  siafi: string
  erro?: boolean
}

// Função para formatar CEP
const formatCEP = (value: string) => {
  const numbers = value.replace(/\D/g, "")
  if (numbers.length <= 8) {
    return numbers.replace(/^(\d{5})(\d)/, "$1-$2")
  }
  return value
}

// Função para validar CEP do Vila Branca por faixa
const validateVilaBrancaCEP = (cep: string) => {
  const cleanCEP = cep.replace(/\D/g, "")

  if (cleanCEP.length !== 8) {
    return { isValid: false, message: "CEP deve ter 8 dígitos" }
  }

  // Converter CEP para número para comparação
  const cepNumber = Number.parseInt(cleanCEP)
  const minCEP = 12301000 // 12301-000
  const maxCEP = 12308300 // 12308-300

  if (cepNumber >= minCEP && cepNumber <= maxCEP) {
    return { isValid: true, message: "CEP válido para Vila Branca" }
  }

  return {
    isValid: false,
    message: "Este CEP não pertence ao bairro Vila Branca em Jacareí/SP",
  }
}

// Função para buscar endereço pelo CEP
const fetchAddressByCEP = async (cep: string): Promise<ViaCEPResponse | null> => {
  try {
    const cleanCEP = cep.replace(/\D/g, "")
    if (cleanCEP.length !== 8) return null

    const response = await fetch(`https://viacep.com.br/ws/${cleanCEP}/json/`)
    const data: ViaCEPResponse = await response.json()

    if (data.erro) {
      return null
    }

    return data
  } catch (error) {
    console.error("Erro ao buscar CEP:", error)
    return null
  }
}

// Função para formatar CNPJ
const formatCNPJ = (value: string) => {
  const numbers = value.replace(/\D/g, "")
  if (numbers.length <= 14) {
    return numbers
      .replace(/^(\d{2})(\d)/, "$1.$2")
      .replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3")
      .replace(/\.(\d{3})(\d)/, ".$1/$2")
      .replace(/(\d{4})(\d)/, "$1-$2")
  }
  return value
}

// Função para validar CNPJ
const validateCNPJ = (cnpj: string) => {
  const numbers = cnpj.replace(/\D/g, "")

  if (numbers.length !== 14) {
    return { isValid: false, message: "CNPJ deve ter 14 dígitos" }
  }

  if (/^(\d)\1+$/.test(numbers)) {
    return { isValid: false, message: "CNPJ não pode ter todos os dígitos iguais" }
  }

  const digits = numbers.split("").map(Number)

  // Primeiro dígito verificador
  let sum = 0
  let weight1 = 5
  for (let i = 0; i < 12; i++) {
    sum += digits[i] * weight1
    weight1 = weight1 === 2 ? 9 : weight1 - 1
  }
  const firstDigit = sum % 11 < 2 ? 0 : 11 - (sum % 11)

  if (digits[12] !== firstDigit) {
    return { isValid: false, message: "CNPJ inválido - primeiro dígito verificador" }
  }

  // Segundo dígito verificador
  sum = 0
  let weight2 = 6
  for (let i = 0; i < 13; i++) {
    sum += digits[i] * weight2
    weight2 = weight2 === 2 ? 9 : weight2 - 1
  }
  const secondDigit = sum % 11 < 2 ? 0 : 11 - (sum % 11)

  if (digits[13] !== secondDigit) {
    return { isValid: false, message: "CNPJ inválido - segundo dígito verificador" }
  }

  return { isValid: true, message: "CNPJ válido" }
}

export default function MerchantRegisterPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isRegistered, setIsRegistered] = useState(false)
  const [formData, setFormData] = useState({
    ownerName: "",
    storeName: "",
    cnpj: "",
    email: "",
    phone: "",
    cep: "",
    street: "",
    number: "",
    complement: "",
    neighborhood: "",
    city: "",
    state: "",
    password: "",
    confirmPassword: "",
    plan: "basic" as keyof typeof plans,
    category: "",
  })

  const [showLocationModal, setShowLocationModal] = useState(false)
  const [cnpjValidation, setCnpjValidation] = useState<{ isValid: boolean; message: string } | null>(null)
  const [cepValidation, setCepValidation] = useState<{ isValid: boolean; message: string } | null>(null)
  const [isLoadingCEP, setIsLoadingCEP] = useState(false)
  const [cepError, setCepError] = useState<string | null>(null)
  const [logo, setLogo] = useState<File | null>(null)
  const [photos, setPhotos] = useState<File[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  const handleCNPJChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCNPJ(e.target.value)
    setFormData({ ...formData, cnpj: formatted })

    if (formatted.replace(/\D/g, "").length === 14) {
      const validation = validateCNPJ(formatted)
      setCnpjValidation(validation)
    } else if (formatted.replace(/\D/g, "").length > 0) {
      setCnpjValidation({ isValid: false, message: "Digite o CNPJ completo" })
    } else {
      setCnpjValidation(null)
    }
  }

  const handleCEPChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCEP(e.target.value)
    setFormData({ ...formData, cep: formatted })
    setCepError(null)

    if (formatted.replace(/\D/g, "").length === 8) {
      const validation = validateVilaBrancaCEP(formatted)
      setCepValidation(validation)

      if (validation.isValid) {
        setIsLoadingCEP(true)
        try {
          const addressData = await fetchAddressByCEP(formatted)
          if (addressData) {
            // Verificar se o endereço é realmente de Jacareí/SP
            if (addressData.localidade.toLowerCase() === "jacareí" && addressData.uf.toLowerCase() === "sp") {
              setFormData((prev) => ({
                ...prev,
                street: addressData.logradouro || "",
                neighborhood: addressData.bairro || "",
                city: addressData.localidade || "",
                state: addressData.uf || "",
              }))
              setCepError(null)
            } else {
              setCepError("CEP encontrado, mas não pertence a Jacareí/SP")
              setCepValidation({ isValid: false, message: "CEP não pertence a Jacareí/SP" })
            }
          } else {
            setCepError("CEP não encontrado. Verifique se está correto.")
            setCepValidation({ isValid: false, message: "CEP não encontrado" })
          }
        } catch (error) {
          setCepError("Erro ao buscar CEP. Tente novamente.")
          console.error("Erro ao buscar CEP:", error)
        } finally {
          setIsLoadingCEP(false)
        }
      }
    } else if (formatted.replace(/\D/g, "").length > 0) {
      setCepValidation({ isValid: false, message: "Digite o CEP completo" })
      // Limpar campos de endereço se CEP incompleto
      setFormData((prev) => ({
        ...prev,
        street: "",
        neighborhood: "",
        city: "",
        state: "",
      }))
    } else {
      setCepValidation(null)
      setFormData((prev) => ({
        ...prev,
        street: "",
        neighborhood: "",
        city: "",
        state: "",
      }))
    }
  }

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setLogo(file)
    }
  }

  const handlePhotosUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    const maxPhotos = plans[formData.plan].maxPhotos
    const newPhotos = [...photos, ...files].slice(0, maxPhotos)
    setPhotos(newPhotos)
  }

  const removePhoto = (index: number) => {
    setPhotos(photos.filter((_, i) => i !== index))
  }

  const getFullAddress = () => {
    const parts = [
      formData.street,
      formData.number,
      formData.complement,
      formData.neighborhood,
      formData.city,
      formData.state,
    ].filter(Boolean)
    return parts.join(", ")
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    // Validar CNPJ
    const cnpjValidationResult = validateCNPJ(formData.cnpj)
    if (!cnpjValidationResult.isValid) {
      setCnpjValidation(cnpjValidationResult)
      setIsLoading(false)
      return
    }

    // Validar CEP
    const cepValidationResult = validateVilaBrancaCEP(formData.cep)
    if (!cepValidationResult.isValid) {
      setCepValidation(cepValidationResult)
      setIsLoading(false)
      return
    }

    // Validar senhas
    if (formData.password !== formData.confirmPassword) {
      setError("As senhas não coincidem")
      setIsLoading(false)
      return
    }

    if (formData.password.length < 6) {
      setError("A senha deve ter pelo menos 6 caracteres")
      setIsLoading(false)
      return
    }

    try {
      const result = await registerMerchant({
        ownerName: formData.ownerName,
        storeName: formData.storeName,
        cnpj: formData.cnpj,
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
        category: formData.category,
        plan: formData.plan,
        cep: formData.cep,
        street: formData.street,
        number: formData.number,
        complement: formData.complement,
        neighborhood: formData.neighborhood,
        city: formData.city,
        state: formData.state,
      })

      if (result.success) {
        // Salvar dados do lojista no localStorage
        localStorage.setItem("user_data", JSON.stringify(result.merchant))
        localStorage.setItem("user_type", "merchant")

        // Mostrar tela de sucesso
        setIsRegistered(true)
      } else {
        setError(result.error)
      }
    } catch (error: any) {
      setError("Erro ao cadastrar loja. Tente novamente.")
    } finally {
      setIsLoading(false)
    }
  }

  const selectedPlan = plans[formData.plan]

  // Tela de confirmação após cadastro
  if (isRegistered) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <Card className="max-w-md mx-auto">
          <CardHeader className="text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-10 h-10 text-green-600" />
            </div>
            <CardTitle className="text-xl text-green-800">Cadastro Realizado!</CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Clock className="w-5 h-5 text-blue-600" />
                <span className="font-semibold text-blue-800">Processamento em Andamento</span>
              </div>
              <p className="text-sm text-blue-700">
                Sua loja <strong>{formData.storeName}</strong> foi cadastrada com sucesso!
              </p>
            </div>

            <div className="text-left space-y-2">
              <p className="text-sm text-gray-600">
                <strong>⏰ Em até 24 horas</strong> todas as funcionalidades do seu cadastro estarão disponíveis:
              </p>
              <ul className="text-sm text-gray-600 space-y-1 ml-4">
                <li>• Sua loja aparecerá nas buscas</li>
                <li>• Todas as fotos serão processadas</li>
                <li>• Perfil completo estará ativo</li>
                <li>• Recursos do plano {selectedPlan.name} liberados</li>
              </ul>
            </div>

            <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-sm text-green-700">
                <strong>📧 Enviamos um e-mail</strong> para <strong>{formData.email}</strong> com os detalhes do seu
                cadastro.
              </p>
            </div>

            <div className="space-y-3 pt-4">
              <Link href="/merchant/dashboard">
                <Button className="w-full bg-green-600 hover:bg-green-700">Acessar Dashboard</Button>
              </Link>

              <Link href="/">
                <Button variant="outline" className="w-full bg-transparent">
                  Voltar ao Início
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-500 to-teal-500 text-white p-4 shadow-lg" role="banner">
        <div className="flex items-center gap-3">
          <Link href="/user">
            <Button variant="ghost" size="sm" className="text-white p-1" aria-label="Voltar">
              <ArrowLeft className="w-5 h-5" aria-hidden="true" />
            </Button>
          </Link>
          <h1 className="text-xl font-bold">Cadastrar Loja</h1>
        </div>
      </header>

      <main className="p-4 pt-8" role="main">
        <Card className="max-w-md mx-auto">
          <CardHeader className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Store className="w-8 h-8 text-teal-400" />
            </div>
            <CardTitle className="text-xl">Cadastrar Loja</CardTitle>
            <p className="text-gray-600">Registre sua loja no marketplace</p>

            {/* Modal Informativo */}
            {showLocationModal && (
              <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                <div className="bg-white rounded-lg p-6 max-w-sm mx-auto">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <MapPin className="w-8 h-8 text-blue-600" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">Área de Cobertura</h3>
                    <p className="text-gray-600 mb-4 text-sm">
                      O <strong>Connect Villa Branca</strong> é exclusivo para estabelecimentos localizados no bairro{" "}
                      <strong>Vila Branca</strong> em Jacareí-SP.
                    </p>
                    <p className="text-gray-600 mb-4 text-sm">
                      <strong>CEPs aceitos:</strong> 12301-000 até 12308-300
                    </p>
                    <p className="text-gray-600 mb-6 text-sm">
                      Isso garante que nossos usuários encontrem apenas comércios locais da região.
                    </p>
                    <Button
                      onClick={() => setShowLocationModal(false)}
                      className="w-full hover:bg-green-700 bg-teal-400"
                    >
                      Entendi
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </CardHeader>
          <CardContent>
            <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-blue-600" />
                  <span className="text-sm text-blue-700 font-medium">Apenas Vila Branca</span>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowLocationModal(true)}
                  className="text-blue-600 hover:text-blue-700 text-xs"
                >
                  Saiba mais
                </Button>
              </div>
            </div>
            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-red-700 text-sm">{error}</p>
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Informações Básicas */}
              <div className="space-y-4">
                <h3 className="font-semibold text-gray-800">Informações Básicas</h3>

                <div>
                  <label htmlFor="ownerName" className="block text-sm font-medium text-gray-700 mb-1">
                    Nome do Proprietário
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      id="ownerName"
                      type="text"
                      placeholder="Seu nome completo"
                      value={formData.ownerName}
                      onChange={(e) => setFormData({ ...formData, ownerName: e.target.value })}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="storeName" className="block text-sm font-medium text-gray-700 mb-1">
                    Nome da Loja
                  </label>
                  <div className="relative">
                    <Store className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      id="storeName"
                      type="text"
                      placeholder="Nome da sua loja"
                      value={formData.storeName}
                      onChange={(e) => setFormData({ ...formData, storeName: e.target.value })}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="cnpj" className="block text-sm font-medium text-gray-700 mb-1">
                    CNPJ
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm">📄</span>
                    <Input
                      id="cnpj"
                      type="text"
                      placeholder="00.000.000/0000-00"
                      value={formData.cnpj}
                      onChange={handleCNPJChange}
                      className={`pl-10 pr-10 ${
                        cnpjValidation?.isValid === true
                          ? "border-green-500 focus:border-green-500"
                          : cnpjValidation?.isValid === false
                            ? "border-red-500 focus:border-red-500"
                            : ""
                      }`}
                      maxLength={18}
                      required
                    />
                    {cnpjValidation && (
                      <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                        {cnpjValidation.isValid ? (
                          <CheckCircle className="w-4 h-4 text-teal-500" />
                        ) : (
                          <XCircle className="w-4 h-4 text-teal-500" />
                        )}
                      </div>
                    )}
                  </div>
                  {cnpjValidation && (
                    <p className={`text-xs mt-1 ${cnpjValidation.isValid ? "text-teal-600" : "text-teal-600"}`}>
                      {cnpjValidation.message}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">
                    Categoria
                  </label>
                  <Select
                    value={formData.category}
                    onValueChange={(value) => setFormData({ ...formData, category: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione a categoria" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((category) => (
                        <SelectItem key={category} value={category}>
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Localização */}
              <div className="space-y-4">
                <h3 className="font-semibold text-gray-800">Localização</h3>

                <div>
                  <label htmlFor="cep" className="block text-sm font-medium text-gray-700 mb-1">
                    CEP <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm">📮</span>
                    <Input
                      id="cep"
                      type="text"
                      placeholder="12301-000"
                      value={formData.cep}
                      onChange={handleCEPChange}
                      className={`pl-10 pr-10 ${
                        cepValidation?.isValid === true
                          ? "border-teal-500 focus:border-teal-500"
                          : cepValidation?.isValid === false
                            ? "border-red-500 focus:border-red-500"
                            : ""
                      }`}
                      maxLength={9}
                      required
                    />
                    <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                      {isLoadingCEP ? (
                        <Loader2 className="w-4 h-4 text-blue-500 animate-spin" />
                      ) : cepValidation ? (
                        cepValidation.isValid ? (
                          <CheckCircle className="w-4 h-4 text-green-500" />
                        ) : (
                          <XCircle className="w-4 h-4 text-red-500" />
                        )
                      ) : null}
                    </div>
                  </div>
                  {cepValidation && (
                    <p className={`text-xs mt-1 ${cepValidation.isValid ? "text-green-600" : "text-red-600"}`}>
                      {cepValidation.message}
                    </p>
                  )}
                  {cepError && <p className="text-xs mt-1 text-red-600">{cepError}</p>}
                  <p className="text-xs text-gray-500 mt-1">
                    Digite o CEP e o endereço será preenchido automaticamente
                  </p>
                </div>

                {/* Campos de endereço preenchidos automaticamente */}
                {formData.street && (
                  <div className="space-y-3 p-3 bg-teal-50 border border-teal-200 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle className="w-4 h-4 text-teal-600" />
                      <span className="text-sm font-medium text-teal-800">Endereço encontrado:</span>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="col-span-2">
                        <label htmlFor="street" className="block text-xs font-medium text-gray-700 mb-1">
                          Logradouro
                        </label>
                        <Input
                          id="street"
                          type="text"
                          value={formData.street}
                          onChange={(e) => setFormData({ ...formData, street: e.target.value })}
                          className="text-sm"
                          readOnly
                        />
                      </div>

                      <div>
                        <label htmlFor="number" className="block text-xs font-medium text-gray-700 mb-1">
                          Número <span className="text-red-500">*</span>
                        </label>
                        <Input
                          id="number"
                          type="text"
                          placeholder="123"
                          value={formData.number}
                          onChange={(e) => setFormData({ ...formData, number: e.target.value })}
                          className="text-sm"
                          required
                        />
                      </div>

                      <div>
                        <label htmlFor="complement" className="block text-xs font-medium text-gray-700 mb-1">
                          Complemento
                        </label>
                        <Input
                          id="complement"
                          type="text"
                          placeholder="Sala 1"
                          value={formData.complement}
                          onChange={(e) => setFormData({ ...formData, complement: e.target.value })}
                          className="text-sm"
                        />
                      </div>

                      <div>
                        <label htmlFor="neighborhood" className="block text-xs font-medium text-gray-700 mb-1">
                          Bairro
                        </label>
                        <Input
                          id="neighborhood"
                          type="text"
                          value={formData.neighborhood}
                          onChange={(e) => setFormData({ ...formData, neighborhood: e.target.value })}
                          className="text-sm"
                          readOnly
                        />
                      </div>

                      <div>
                        <label htmlFor="city" className="block text-xs font-medium text-gray-700 mb-1">
                          Cidade
                        </label>
                        <Input
                          id="city"
                          type="text"
                          value={formData.city}
                          onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                          className="text-sm"
                          readOnly
                        />
                      </div>
                    </div>

                    <div className="mt-3 p-2 bg-white border border-teal-300 rounded">
                      <p className="text-xs text-gray-600">
                        <strong>Endereço completo:</strong> {getFullAddress()}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Escolha do Plano */}
              <div className="space-y-4">
                <h3 className="font-semibold text-gray-800">Escolha seu Plano</h3>

                <div className="space-y-3">
                  {Object.entries(plans).map(([key, plan]) => (
                    <div
                      key={key}
                      className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${
                        formData.plan === key ? "border-teal-500 bg-teal-50" : "border-teal-200 hover:border-teal-300"
                      }`}
                      onClick={() => setFormData({ ...formData, plan: key as keyof typeof plans })}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <div className={`w-3 h-3 rounded-full ${plan.color}`}></div>
                          <span className="font-semibold">{plan.name}</span>
                          <Badge variant="outline" className="text-xs">
                            {plan.price}
                          </Badge>
                        </div>
                        <input
                          type="radio"
                          name="plan"
                          value={key}
                          checked={formData.plan === key}
                          onChange={() => setFormData({ ...formData, plan: key as keyof typeof plans })}
                          className="text-teal-600"
                        />
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{plan.description}</p>
                      <div className="text-xs text-gray-500 space-y-1">
                        {plan.features.map((feature, index) => (
                          <div key={index}>{feature}</div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Upload de Logo */}
              <div className="space-y-4">
                <h3 className="font-semibold text-gray-800">Logo da Loja</h3>

                <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
                  {logo ? (
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                          <Camera className="w-6 h-6 text-gray-500" />
                        </div>
                        <div>
                          <p className="text-sm font-medium">{logo.name}</p>
                          <p className="text-xs text-gray-500">{(logo.size / 1024).toFixed(1)} KB</p>
                        </div>
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => setLogo(null)}
                        className="text-red-500 hover:text-red-600"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  ) : (
                    <label htmlFor="logo" className="cursor-pointer">
                      <div className="text-center">
                        <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                        <p className="text-sm text-gray-600">Clique para enviar o logo</p>
                        <p className="text-xs text-gray-500">PNG, JPG até 5MB</p>
                      </div>
                      <input id="logo" type="file" accept="image/*" onChange={handleLogoUpload} className="hidden" />
                    </label>
                  )}
                </div>
              </div>

              {/* Upload de Fotos */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-gray-800">Fotos da Loja</h3>
                  <Badge variant="outline" className="text-xs">
                    {photos.length}/{selectedPlan.maxPhotos} fotos
                  </Badge>
                </div>

                {photos.length > 0 && (
                  <div className="grid grid-cols-2 gap-2 mb-4">
                    {photos.map((photo, index) => (
                      <div key={index} className="relative">
                        <div className="w-full h-24 bg-gray-100 rounded-lg flex items-center justify-center">
                          <Camera className="w-6 h-6 text-gray-500" />
                        </div>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => removePhoto(index)}
                          className="absolute -top-2 -right-2 w-6 h-6 p-0 bg-red-500 text-white rounded-full hover:bg-red-600"
                        >
                          <X className="w-3 h-3" />
                        </Button>
                        <p className="text-xs text-gray-500 mt-1 truncate">{photo.name}</p>
                      </div>
                    ))}
                  </div>
                )}

                {photos.length < selectedPlan.maxPhotos && (
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
                    <label htmlFor="photos" className="cursor-pointer">
                      <div className="text-center">
                        <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                        <p className="text-sm text-gray-600">Adicionar fotos da loja</p>
                        <p className="text-xs text-gray-500">PNG, JPG até 5MB cada</p>
                      </div>
                      <input
                        id="photos"
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handlePhotosUpload}
                        className="hidden"
                      />
                    </label>
                  </div>
                )}
              </div>

              {/* Contato */}
              <div className="space-y-4">
                <h3 className="font-semibold text-gray-800">Contato</h3>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                    E-mail
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="loja@email.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                    Telefone
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="(12) 99999-9999"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Senha */}
              <div className="space-y-4">
                <h3 className="font-semibold text-gray-800">Segurança</h3>

                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                    Senha
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Crie uma senha"
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      className="pl-10 pr-10"
                      required
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-1 top-1/2 transform -translate-y-1/2 p-1"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </Button>
                  </div>
                </div>

                <div>
                  <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1">
                    Confirmar Senha
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      id="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="Confirme sua senha"
                      value={formData.confirmPassword}
                      onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                      className="pl-10 pr-10"
                      required
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-1 top-1/2 transform -translate-y-1/2 p-1"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    >
                      {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </Button>
                  </div>
                </div>
              </div>

              <Button
                type="submit"
                className="w-full bg-teal-600 hover:bg-teal-700 h-12"
                disabled={
                  cnpjValidation?.isValid === false ||
                  cepValidation?.isValid === false ||
                  isLoadingCEP ||
                  !formData.number ||
                  isLoading
                }
              >
                {isLoading ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Cadastrando...
                  </div>
                ) : (
                  `Cadastrar Loja - ${selectedPlan.name} (${selectedPlan.price})`
                )}
              </Button>
            </form>

            <div className="text-center mt-6">
              <div className="text-sm text-gray-600">
                Já tem loja cadastrada?{" "}
                <Link href="/auth/merchant-login" className="text-teal-600 hover:text-teal-700 font-medium">
                  Faça login
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
