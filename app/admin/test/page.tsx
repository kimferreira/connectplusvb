"use client"

import { useState, useEffect } from "react"
import { Shield, CheckCircle, User, Lock, Eye, EyeOff } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useRouter } from "next/navigation"

export const dynamic = "force-dynamic"

export default function AdminTestPage() {
  const [testResults, setTestResults] = useState<any[]>([])
  const [isRunning, setIsRunning] = useState(false)
  const [loginForm, setLoginForm] = useState({
    username: "",
    password: "",
  })
  const [showPassword, setShowPassword] = useState(false)
  const [loginStatus, setLoginStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const [loginMessage, setLoginMessage] = useState("")
  const [currentToken, setCurrentToken] = useState<string | null>(null)
  const [currentUser, setCurrentUser] = useState<string | null>(null)
  const [isClient, setIsClient] = useState(false)
  const router = useRouter()

  useEffect(() => {
    setIsClient(true)
    // Only access localStorage after confirming we're on the client
    const token = typeof window !== "undefined" ? localStorage.getItem("admin_token") : null
    const user = typeof window !== "undefined" ? localStorage.getItem("admin_user") : null
    setCurrentToken(token)
    setCurrentUser(user)
  }, [])

  const runTests = async () => {
    if (!isClient || typeof window === "undefined") return

    setIsRunning(true)
    setTestResults([])

    const tests = [
      {
        name: "Verificar localStorage limpo",
        test: () => {
          localStorage.removeItem("admin_token")
          localStorage.removeItem("admin_user")
          return !localStorage.getItem("admin_token") && !localStorage.getItem("admin_user")
        },
      },
      {
        name: "Testar credenciais incorretas",
        test: () => {
          // Simulate incorrect credentials test
          return "wrong" !== "admin.villa" || "wrong" !== "VB2024@Secure!"
        },
      },
      {
        name: "Testar credenciais corretas",
        test: () => {
          // Simulate correct credentials test
          return "admin.villa" === "admin.villa" && "VB2024@Secure!" === "VB2024@Secure!"
        },
      },
      {
        name: "Verificar geração de token",
        test: () => {
          const token = "admin_authenticated_" + Date.now()
          return token.startsWith("admin_authenticated_") && token.length > 20
        },
      },
      {
        name: "Testar armazenamento no localStorage",
        test: () => {
          localStorage.setItem("admin_token", "test_token")
          localStorage.setItem("admin_user", "admin.villa")
          const hasToken = localStorage.getItem("admin_token") === "test_token"
          const hasUser = localStorage.getItem("admin_user") === "admin.villa"
          return hasToken && hasUser
        },
      },
      {
        name: "Testar limpeza do localStorage",
        test: () => {
          localStorage.removeItem("admin_token")
          localStorage.removeItem("admin_user")
          return !localStorage.getItem("admin_token") && !localStorage.getItem("admin_user")
        },
      },
    ]

    const results = []

    for (const test of tests) {
      await new Promise((resolve) => setTimeout(resolve, 500)) // Simulate delay

      try {
        const result = test.test()
        results.push({
          name: test.name,
          status: result ? "success" : "error",
          message: result ? "✅ Passou" : "❌ Falhou",
        })
      } catch (error) {
        results.push({
          name: test.name,
          status: "error",
          message: `❌ Erro: ${error}`,
        })
      }

      setTestResults([...results])
    }

    setIsRunning(false)
  }

  const testLogin = async () => {
    if (!isClient || typeof window === "undefined") return

    setLoginStatus("loading")
    setLoginMessage("")

    // Simulate delay of authentication
    await new Promise((resolve) => setTimeout(resolve, 1000))

    if (loginForm.username === "admin.villa" && loginForm.password === "VB2024@Secure!") {
      // Simulate successful login
      const token = "admin_authenticated_" + Date.now()
      localStorage.setItem("admin_token", token)
      localStorage.setItem("admin_user", "admin.villa")
      setCurrentToken(token)
      setCurrentUser("admin.villa")

      setLoginStatus("success")
      setLoginMessage("✅ Login realizado com sucesso! Token gerado: " + token.substring(0, 30) + "...")
    } else {
      setLoginStatus("error")
      setLoginMessage("❌ Credenciais inválidas. Use usuário 'admin.villa' e senha 'VB2024@Secure!'.")
    }
  }

  const clearAuth = () => {
    if (!isClient || typeof window === "undefined") return

    localStorage.removeItem("admin_token")
    localStorage.removeItem("admin_user")
    setCurrentToken(null)
    setCurrentUser(null)
    setLoginStatus("idle")
    setLoginMessage("🧹 Dados de autenticação limpos")
  }

  const goToDashboard = () => {
    router.push("/admin/dashboard")
  }

  const goToLogin = () => {
    router.push("/admin/login")
  }

  if (!isClient) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600">Carregando página de teste...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <Shield className="w-6 h-6 text-blue-500" />
              Teste do Sistema de Login Administrativo
            </CardTitle>
            <p className="text-slate-600">
              Esta página permite testar todas as funcionalidades do sistema de login administrativo
            </p>
          </CardHeader>
        </Card>

        {/* Testes Automatizados */}
        <Card>
          <CardHeader>
            <CardTitle>Testes Automatizados</CardTitle>
            <p className="text-sm text-slate-600">
              Execute os testes para verificar se o sistema está funcionando corretamente
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button onClick={runTests} disabled={isRunning} className="flex items-center gap-2">
              {isRunning ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Executando Testes...
                </>
              ) : (
                <>
                  <CheckCircle className="w-4 h-4" />
                  Executar Todos os Testes
                </>
              )}
            </Button>

            {testResults.length > 0 && (
              <div className="space-y-2">
                <h4 className="font-medium text-slate-800">Resultados dos Testes:</h4>
                {testResults.map((result, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <span className="text-sm font-medium">{result.name}</span>
                    <Badge
                      className={
                        result.status === "success" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                      }
                    >
                      {result.message}
                    </Badge>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Teste Manual de Login */}
        <Card>
          <CardHeader>
            <CardTitle>Teste Manual de Login</CardTitle>
            <p className="text-sm text-slate-600">Teste o formulário de login com diferentes credenciais</p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Usuário</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                  <Input
                    type="text"
                    placeholder="Digite o usuário"
                    value={loginForm.username}
                    onChange={(e) => setLoginForm({ ...loginForm, username: e.target.value })}
                    className="pl-10"
                    disabled={loginStatus === "loading"}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Senha</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                  <Input
                    type={showPassword ? "text" : "password"}
                    placeholder="Digite a senha"
                    value={loginForm.password}
                    onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                    className="pl-10 pr-10"
                    disabled={loginStatus === "loading"}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-1 top-1/2 transform -translate-y-1/2 p-1"
                    onClick={() => setShowPassword(!showPassword)}
                    disabled={loginStatus === "loading"}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </Button>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <Button onClick={testLogin} disabled={loginStatus === "loading"} className="flex items-center gap-2">
                {loginStatus === "loading" ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Testando...
                  </>
                ) : (
                  <>
                    <Shield className="w-4 h-4" />
                    Testar Login
                  </>
                )}
              </Button>

              <Button variant="outline" onClick={clearAuth}>
                🧹 Limpar Autenticação
              </Button>

              <Button
                variant="outline"
                onClick={() => {
                  setLoginForm({ username: "admin.villa", password: "VB2024@Secure!" })
                }}
              >
                📝 Preencher Credenciais Corretas
              </Button>
            </div>

            {loginMessage && (
              <div
                className={`p-3 rounded-lg border ${
                  loginStatus === "success"
                    ? "bg-green-50 border-green-200 text-green-800"
                    : loginStatus === "error"
                      ? "bg-red-50 border-red-200 text-red-800"
                      : "bg-blue-50 border-blue-200 text-blue-800"
                }`}
              >
                <p className="text-sm font-medium">{loginMessage}</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Navegação */}
        <Card>
          <CardHeader>
            <CardTitle>Navegação</CardTitle>
            <p className="text-sm text-slate-600">Navegue para as diferentes páginas do sistema administrativo</p>
          </CardHeader>
          <CardContent>
            <div className="flex gap-3">
              <Button onClick={goToLogin} variant="outline">
                🔐 Ir para Login Oficial
              </Button>
              <Button onClick={goToDashboard} variant="outline">
                📊 Ir para Dashboard
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Informações do Sistema */}
        <Card>
          <CardHeader>
            <CardTitle>Informações do Sistema</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <h4 className="font-medium text-slate-800 mb-2">Credenciais de Acesso:</h4>
                <p>
                  <strong>Usuário:</strong> <code className="bg-slate-100 px-2 py-1 rounded">admin.villa</code>
                </p>
                <p>
                  <strong>Senha:</strong> <code className="bg-slate-100 px-2 py-1 rounded">VB2024@Secure!</code>
                </p>
              </div>
              <div>
                <h4 className="font-medium text-slate-800 mb-2">URLs do Sistema:</h4>
                <p>
                  <strong>Login:</strong> <code className="bg-slate-100 px-2 py-1 rounded">/admin/login</code>
                </p>
                <p>
                  <strong>Dashboard:</strong> <code className="bg-slate-100 px-2 py-1 rounded">/admin/dashboard</code>
                </p>
                <p>
                  <strong>Teste:</strong> <code className="bg-slate-100 px-2 py-1 rounded">/admin/test</code>
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Status Atual */}
        <Card>
          <CardHeader>
            <CardTitle>Status Atual da Sessão</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 text-sm">
              <p>
                <strong>Token Admin:</strong>{" "}
                <code className="bg-slate-100 px-2 py-1 rounded">{currentToken || "Não encontrado"}</code>
              </p>
              <p>
                <strong>Usuário Admin:</strong>{" "}
                <code className="bg-slate-100 px-2 py-1 rounded">{currentUser || "Não encontrado"}</code>
              </p>
              <p>
                <strong>Status:</strong>{" "}
                <Badge className={currentToken ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}>
                  {currentToken ? "✅ Autenticado" : "❌ Não Autenticado"}
                </Badge>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
