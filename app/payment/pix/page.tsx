"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Copy, Check } from "lucide-react"
import { useRouter, useSearchParams } from "next/navigation"

const planDetails = {
  silver: { name: "Prata", price: 29.0 },
  gold: { name: "Ouro", price: 49.0 },
}

export default function PixPaymentPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const planId = searchParams.get("plan") as keyof typeof planDetails
  const [paymentStatus, setPaymentStatus] = useState<"pending" | "confirmed" | "success">("pending")
  const [copied, setCopied] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  const plan = planDetails[planId]
  const pixCode = `000201BR.GOV.BCB.PIX|KEY:pix@villabranca.app|MERCHANT:VillaBranca+|CITY:Jacarei|AMOUNT:${plan?.price.toFixed(2)}|TXID:DEMO91FJHDD2`

  useEffect(() => {
    if (!plan) {
      router.push("/plans")
    }
  }, [plan, router])

  const handleCopyPix = async () => {
    try {
      await navigator.clipboard.writeText(pixCode)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error("Erro ao copiar:", err)
    }
  }

  const handleSimulatePayment = () => {
    setPaymentStatus("confirmed")

    // Simular processamento
    setTimeout(() => {
      setPaymentStatus("success")
      setShowSuccess(true)
    }, 2000)
  }

  const handleClose = () => {
    router.push("/")
  }

  if (!plan) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <header className="flex items-center justify-between p-4 text-white">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center font-bold text-sm">VB+</div>
          <span className="font-semibold">Villa Branca +</span>
        </div>
        <span className="text-sm text-gray-300">Pagamento Fictício via Pix</span>
      </header>

      {/* Main Content */}
      <main className="px-4 pb-8">
        <div className="max-w-md mx-auto">
          {/* Payment Info */}
          <div className="text-center mb-6">
            <div className="flex items-center justify-between bg-slate-800 rounded-lg p-4 mb-6">
              <div>
                <span className="text-gray-400 text-sm">Plano:</span>
                <span className="text-white font-semibold ml-2">{plan.name}</span>
              </div>
              <div>
                <span className="text-gray-400 text-sm">Valor:</span>
                <span className="text-white font-semibold ml-2">R$ {plan.price.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* QR Code */}
          <Card className="bg-slate-800 border-slate-700 mb-6">
            <CardContent className="p-6">
              <div className="text-center">
                {/* QR Code Placeholder */}
                <div className="w-48 h-48 mx-auto mb-4 bg-white rounded-lg flex items-center justify-center">
                  <div className="w-40 h-40 bg-black rounded-lg relative">
                    {/* QR Code Pattern */}
                    <div className="absolute top-2 left-2 w-8 h-8 border-4 border-white"></div>
                    <div className="absolute top-2 right-2 w-8 h-8 border-4 border-white"></div>
                    <div className="absolute bottom-2 left-2 w-8 h-8 border-4 border-white"></div>

                    {/* Center pattern */}
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                      <div className="grid grid-cols-4 gap-1">
                        {Array.from({ length: 16 }).map((_, i) => (
                          <div key={i} className={`w-2 h-2 ${Math.random() > 0.5 ? "bg-white" : "bg-black"}`}></div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <p className="text-gray-400 text-sm">Escaneie o QR (fictício) ou copie o código abaixo.</p>
              </div>
            </CardContent>
          </Card>

          {/* PIX Code */}
          <Card className="bg-slate-800 border-slate-700 mb-6">
            <CardContent className="p-4">
              <div className="mb-3">
                <label className="text-white text-sm font-medium">Código Pix (fictício)</label>
              </div>

              <div className="relative">
                <textarea
                  value={pixCode}
                  readOnly
                  className="w-full bg-slate-700 text-white text-xs p-3 rounded border border-slate-600 resize-none h-20"
                />
                <Button
                  onClick={handleCopyPix}
                  variant="outline"
                  size="sm"
                  className="absolute top-2 right-2 bg-slate-600 border-slate-500 text-white hover:bg-slate-500"
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  {copied ? "Copiado" : "Copiar"}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Payment Status */}
          <Card className="bg-slate-800 border-slate-700 mb-6">
            <CardContent className="p-4">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-white text-sm font-medium">Status:</span>
                <div className="flex items-center gap-2">
                  {paymentStatus === "pending" && (
                    <>
                      <div className="w-3 h-3 bg-teal-500 rounded-full animate-pulse"></div>
                      <span className="text-teal-400 text-sm">Aguardando pagamento...</span>
                    </>
                  )}
                  {paymentStatus === "confirmed" && (
                    <>
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <span className="text-green-400 text-sm font-medium">Pagamento confirmado! ✅</span>
                    </>
                  )}
                  {paymentStatus === "success" && (
                    <>
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <span className="text-green-400 text-sm font-medium">Pagamento confirmado! ✅</span>
                    </>
                  )}
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-slate-700 rounded-full h-2 mb-4">
                <div
                  className={`bg-green-500 h-2 rounded-full transition-all duration-1000 ${
                    paymentStatus === "pending" ? "w-1/3" : paymentStatus === "confirmed" ? "w-2/3" : "w-full"
                  }`}
                ></div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                {paymentStatus === "pending" && (
                  <Button onClick={handleSimulatePayment} className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                    Simular confirmação
                  </Button>
                )}

                {paymentStatus === "success" && (
                  <Button
                    onClick={handleClose}
                    className="w-full bg-green-600 hover:bg-green-700 text-white font-medium"
                  >
                    Plano ativado com sucesso! 🎉
                  </Button>
                )}

                <Button
                  onClick={handleClose}
                  variant="outline"
                  className="w-full border-slate-600 text-gray-300 hover:bg-slate-700 bg-transparent"
                >
                  Fechar
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Success Message */}
          {showSuccess && (
            <Card className="bg-green-900/50 border-green-500/50 mb-6">
              <CardContent className="p-4 text-center">
                <div className="text-green-400 mb-2">🎉</div>
                <h3 className="text-white font-semibold mb-2">Plano Ativado!</h3>
                <p className="text-green-300 text-sm">
                  Seu plano {plan.name} estará ativo em até 24h. Você já pode aproveitar as funcionalidades!
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  )
}
