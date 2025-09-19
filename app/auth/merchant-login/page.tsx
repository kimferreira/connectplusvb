"use client"

import type React from "react"
import { useState } from "react"
import { ArrowLeft, Eye, EyeOff, Mail, Lock, Store } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function MerchantLoginPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  })
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Criar dados simulados do lojista
    const merchantData = {
      id: "merchant_001",
      owner_name: "Lojista Demonstração",
      store_name: "Loja Demonstração",
      email: formData.email || "loja@demo.com",
      phone: "(11) 99999-9999",
      category: "Alimentação",
      plan: "basic",
      status: "active",
      created_at: new Date().toISOString(),
    }

    // Salvar dados simulados
    localStorage.setItem("user_data", JSON.stringify(merchantData))
    localStorage.setItem("user_type", "merchant")

    // Redirecionar para dashboard do lojista
    router.push("/merchant/dashboard")

    setIsLoading(false)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-teal-500 to-teal-600 text-white p-4 shadow-lg" role="banner">
        <div className="flex items-center gap-3">
          <Link href="/user">
            <Button variant="ghost" size="sm" className="text-white p-1" aria-label="Voltar">
              <ArrowLeft className="w-5 h-5" aria-hidden="true" />
            </Button>
          </Link>
          <h1 className="text-xl font-bold">Login Lojista</h1>
        </div>
      </header>

      <main className="p-4 pt-8" role="main">
        <Card className="max-w-md mx-auto">
          <CardHeader className="text-center">
            <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Store className="w-8 h-8 text-teal-500" />
            </div>
            <CardTitle className="text-xl">Entrar como Lojista</CardTitle>
            <p className="text-gray-600">Modo demonstração - Use qualquer login</p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                  E-mail (Qualquer e-mail)
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="qualquer@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="pl-10"
                    required
                    aria-label="Digite qualquer e-mail"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                  Senha (Qualquer senha)
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Qualquer senha"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="pl-10 pr-10"
                    required
                    aria-label="Digite qualquer senha"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-1 top-1/2 transform -translate-y-1/2 p-1"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </Button>
                </div>
              </div>

              <Button
                type="submit"
                className="w-full bg-teal-500 hover:bg-teal-600 text-white h-12"
                disabled={isLoading}
              >
                {isLoading ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Entrando...
                  </div>
                ) : (
                  "Entrar no Painel"
                )}
              </Button>
            </form>

            <div className="text-center mt-6 space-y-2">
              <div className="bg-teal-50 border border-teal-200 rounded-lg p-3">
                <p className="text-teal-700 text-sm font-medium">Modo Demonstração</p>
                <p className="text-teal-600 text-xs">Use qualquer e-mail e senha para acessar o painel</p>
              </div>

              <div className="text-sm text-gray-600">
                Não tem loja cadastrada?{" "}
                <Link href="/auth/merchant-register" className="hover:text-teal-600 font-medium text-teal-500">
                  Cadastre sua loja
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
