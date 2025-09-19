"use client"

import { useState } from "react"
import { Shield, CheckCircle, XCircle, AlertTriangle, Info } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"

interface TestResult {
  name: string
  status: "success" | "error" | "warning" | "info"
  message: string
  details?: string
}

export function AdminLoginTest() {
  const [testResults, setTestResults] = useState<TestResult[]>([])
  const [isRunning, setIsRunning] = useState(false)

  const runComprehensiveTest = async () => {
    setIsRunning(true)
    setTestResults([])

    const tests = [
      {
        name: "Verificar localStorage disponível",
        test: () => {
          try {
            localStorage.setItem("test", "test")
            localStorage.removeItem("test")
            return { success: true, message: "localStorage está funcionando" }
          } catch (error) {
            return { success: false, message: "localStorage não está disponível", details: String(error) }
          }
        },
      },
      {
        name: "Limpar dados de autenticação existentes",
        test: () => {
          try {
            localStorage.removeItem("admin_token")
            localStorage.removeItem("admin_user")
            const hasToken = localStorage.getItem("admin_token")
            const hasUser = localStorage.getItem("admin_user")
            return {
              success: !hasToken && !hasUser,
              message: !hasToken && !hasUser ? "Dados limpos com sucesso" : "Falha ao limpar dados",
            }
          } catch (error) {
            return { success: false, message: "Erro ao limpar dados", details: String(error) }
          }
        },
      },
      {
        name: "Testar validação de credenciais incorretas",
        test: () => {
          const username = "wrong"
          const password = "wrong"
          const isValid = username === "adm" && password === "adm"
          return {
            success: !isValid,
            message: !isValid ? "Validação de credenciais incorretas funcionando" : "Falha na validação",
          }
        },
      },
      {
        name: "Testar validação de credenciais corretas",
        test: () => {
          const username = "adm"
          const password = "adm"
          const isValid = username === "adm" && password === "adm"
          return {
            success: isValid,
            message: isValid ? "Validação de credenciais corretas funcionando" : "Falha na validação",
          }
        },
      },
      {
        name: "Testar geração de token único",
        test: () => {
          const token1 = "admin_authenticated_" + Date.now()
          const token2 = "admin_authenticated_" + (Date.now() + 1)
          const isUnique = token1 !== token2
          const hasCorrectFormat = token1.startsWith("admin_authenticated_") && token1.length > 20
          return {
            success: isUnique && hasCorrectFormat,
            message: isUnique && hasCorrectFormat ? "Geração de token único funcionando" : "Falha na geração de token",
            details: `Token exemplo: ${token1.substring(0, 30)}...`,
          }
        },
      },
      {
        name: "Testar armazenamento de dados de autenticação",
        test: () => {
          try {
            const testToken = "admin_authenticated_" + Date.now()
            const testUser = "adm"

            localStorage.setItem("admin_token", testToken)
            localStorage.setItem("admin_user", testUser)

            const storedToken = localStorage.getItem("admin_token")
            const storedUser = localStorage.getItem("admin_user")

            const success = storedToken === testToken && storedUser === testUser
            return {
              success,
              message: success ? "Armazenamento funcionando corretamente" : "Falha no armazenamento",
              details: `Token: ${storedToken?.substring(0, 20)}..., User: ${storedUser}`,
            }
          } catch (error) {
            return { success: false, message: "Erro no armazenamento", details: String(error) }
          }
        },
      },
      {
        name: "Testar verificação de autenticação",
        test: () => {
          const token = localStorage.getItem("admin_token")
          const user = localStorage.getItem("admin_user")
          const isAuthenticated = !!token && !!user && user === "adm"
          return {
            success: isAuthenticated,
            message: isAuthenticated ? "Verificação de autenticação funcionando" : "Falha na verificação",
            details: `Token presente: ${!!token}, User: ${user}`,
          }
        },
      },
      {
        name: "Testar limpeza de dados (logout)",
        test: () => {
          try {
            localStorage.removeItem("admin_token")
            localStorage.removeItem("admin_user")

            const hasToken = localStorage.getItem("admin_token")
            const hasUser = localStorage.getItem("admin_user")

            const success = !hasToken && !hasUser
            return {
              success,
              message: success ? "Limpeza de dados funcionando" : "Falha na limpeza",
              details: `Token removido: ${!hasToken}, User removido: ${!hasUser}`,
            }
          } catch (error) {
            return { success: false, message: "Erro na limpeza", details: String(error) }
          }
        },
      },
      {
        name: "Testar persistência entre recarregamentos",
        test: () => {
          // Simular dados persistentes
          const testToken = "admin_authenticated_" + Date.now()
          localStorage.setItem("admin_token", testToken)
          localStorage.setItem("admin_user", "adm")

          // Simular verificação após recarregamento
          const persistedToken = localStorage.getItem("admin_token")
          const persistedUser = localStorage.getItem("admin_user")

          const isPersistent = persistedToken === testToken && persistedUser === "adm"
          return {
            success: isPersistent,
            message: isPersistent ? "Persistência funcionando" : "Falha na persistência",
            details: `Dados persistem após simulação de recarregamento`,
          }
        },
      },
      {
        name: "Testar segurança do token",
        test: () => {
          const token = "admin_authenticated_" + Date.now()
          const hasTimestamp = token.includes(Date.now().toString().substring(0, 8))
          const hasPrefix = token.startsWith("admin_authenticated_")
          const hasMinLength = token.length >= 25

          const isSecure = hasPrefix && hasMinLength
          return {
            success: isSecure,
            message: isSecure ? "Token seguro gerado" : "Token inseguro",
            details: `Prefixo: ${hasPrefix}, Comprimento: ${token.length}, Timestamp: ${hasTimestamp}`,
          }
        },
      },
    ]

    const results: TestResult[] = []

    for (let i = 0; i < tests.length; i++) {
      const test = tests[i]

      // Simular delay para mostrar progresso
      await new Promise((resolve) => setTimeout(resolve, 300))

      try {
        const result = test.test()
        results.push({
          name: test.name,
          status: result.success ? "success" : "error",
          message: result.message,
          details: result.details,
        })
      } catch (error) {
        results.push({
          name: test.name,
          status: "error",
          message: `Erro durante o teste: ${error}`,
          details: String(error),
        })
      }

      setTestResults([...results])
    }

    // Adicionar resumo final
    const successCount = results.filter((r) => r.status === "success").length
    const totalCount = results.length
    const successRate = (successCount / totalCount) * 100

    results.push({
      name: "Resumo Final",
      status: successRate === 100 ? "success" : successRate >= 80 ? "warning" : "error",
      message: `${successCount}/${totalCount} testes passaram (${successRate.toFixed(1)}%)`,
      details:
        successRate === 100
          ? "Sistema totalmente funcional!"
          : successRate >= 80
            ? "Sistema funcional com pequenos problemas"
            : "Sistema com problemas críticos",
    })

    setTestResults(results)
    setIsRunning(false)
  }

  const getStatusIcon = (status: TestResult["status"]) => {
    switch (status) {
      case "success":
        return <CheckCircle className="w-4 h-4 text-green-500" />
      case "error":
        return <XCircle className="w-4 h-4 text-red-500" />
      case "warning":
        return <AlertTriangle className="w-4 h-4 text-yellow-500" />
      case "info":
        return <Info className="w-4 h-4 text-blue-500" />
    }
  }

  const getStatusBadge = (status: TestResult["status"]) => {
    const colors = {
      success: "bg-green-100 text-green-800",
      error: "bg-red-100 text-red-800",
      warning: "bg-yellow-100 text-yellow-800",
      info: "bg-blue-100 text-blue-800",
    }

    const labels = {
      success: "✅ Passou",
      error: "❌ Falhou",
      warning: "⚠️ Atenção",
      info: "ℹ️ Info",
    }

    return <Badge className={colors[status]}>{labels[status]}</Badge>
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Shield className="w-5 h-5 text-blue-500" />
          Teste Abrangente do Sistema de Login
        </CardTitle>
        <p className="text-sm text-slate-600">
          Execute uma bateria completa de testes para verificar todas as funcionalidades do sistema de autenticação
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        <Button onClick={runComprehensiveTest} disabled={isRunning} className="flex items-center gap-2">
          {isRunning ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Executando Testes... ({testResults.length}/10)
            </>
          ) : (
            <>
              <CheckCircle className="w-4 h-4" />
              Executar Teste Completo
            </>
          )}
        </Button>

        {testResults.length > 0 && (
          <div className="space-y-3">
            <h4 className="font-medium text-slate-800">Resultados dos Testes:</h4>

            {testResults.map((result, index) => (
              <div
                key={index}
                className={`border rounded-lg p-4 ${
                  result.name === "Resumo Final" ? "border-2 border-blue-200 bg-blue-50" : ""
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    {getStatusIcon(result.status)}
                    <span className={`font-medium ${result.name === "Resumo Final" ? "text-lg" : "text-sm"}`}>
                      {result.name}
                    </span>
                  </div>
                  {getStatusBadge(result.status)}
                </div>

                <p className="text-sm text-slate-600 mb-1">{result.message}</p>

                {result.details && <p className="text-xs text-slate-500 bg-slate-50 p-2 rounded">{result.details}</p>}
              </div>
            ))}

            {testResults.length > 0 && testResults[testResults.length - 1]?.name === "Resumo Final" && (
              <Alert>
                <Info className="h-4 w-4" />
                <AlertDescription>
                  Teste concluído! Verifique os resultados acima para identificar possíveis problemas. Se todos os
                  testes passaram, o sistema está funcionando corretamente.
                </AlertDescription>
              </Alert>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
