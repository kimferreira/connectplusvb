"use client"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Check } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

const plans = [
  {
    id: "free",
    name: "Grátis",
    price: 0,
    period: "/mês",
    description: "Para começar a aparecer no app.",
    features: ["Cadastro básico da loja", "1 foto", "Exibição padrão"],
    buttonText: "Ativar Grátis",
    buttonColor: "bg-gray-600 hover:bg-gray-700",
    popular: false,
  },
  {
    id: "silver",
    name: "Prata",
    price: 29,
    period: "/mês",
    description: "Mais visibilidade e recursos.",
    features: ["Até 10 fotos", "Link para redes sociais", "Prioridade na listagem"],
    buttonText: "Assinar Prata (Pix)",
    buttonColor: "bg-green-600 hover:bg-green-700",
    popular: true,
  },
  {
    id: "gold",
    name: "Ouro",
    price: 49,
    period: "/mês",
    description: "Máximo destaque + benefícios premium.",
    features: ["Até 35 fotos + vitrine", "Destaque na home", "Campanha mensal promocional"],
    buttonText: "Assinar Ouro (Pix)",
    buttonColor: "bg-teal-500 hover:bg-teal-600",
    popular: false,
  },
]

export default function PlansPage() {
  const router = useRouter()

  const handlePlanSelect = (planId: string) => {
    if (planId === "free") {
      // Para plano grátis, ativar diretamente
      alert("Plano Grátis ativado com sucesso!")
      router.push("/")
    } else {
      // Para planos pagos, ir para tela de pagamento PIX
      router.push(`/payment/pix?plan=${planId}`)
    }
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
        {/* Title */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">
            Ative seu plano em <span className="text-green-400">segundos</span> — Pix fictício
          </h1>
          <p className="text-gray-300 text-sm max-w-2xl mx-auto">
            Esta é uma demonstração. O QR Code abaixo não realiza cobrança real, apenas simula a confirmação do
            pagamento e ativa os recursos do plano para validação de fluxo.
          </p>
        </div>

        {/* Plans Grid */}
        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {plans.map((plan) => (
            <Card
              key={plan.id}
              className={`relative bg-slate-800 border-slate-700 text-white ${
                plan.popular ? "ring-2 ring-green-500" : ""
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-green-500 text-white text-xs px-3 py-1 rounded-full font-medium">Ativo</span>
                </div>
              )}

              <CardContent className="p-6">
                {/* Plan Header */}
                <div className="mb-6">
                  <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                  <p className="text-gray-400 text-sm mb-4">{plan.description}</p>

                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-bold">R$ {plan.price}</span>
                    <span className="text-gray-400 text-sm">{plan.period}</span>
                  </div>
                </div>

                {/* Features */}
                <div className="mb-8">
                  <ul className="space-y-3">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-center gap-3 text-sm">
                        <Check className="w-4 h-4 text-green-400 flex-shrink-0" />
                        <span className="text-gray-300">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Button */}
                <Button
                  onClick={() => handlePlanSelect(plan.id)}
                  className={`w-full ${plan.buttonColor} text-white font-medium py-3`}
                >
                  {plan.buttonText}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Back Link */}
        <div className="text-center mt-8">
          <Link href="/" className="text-gray-400 hover:text-white text-sm">
            ← Voltar ao início
          </Link>
        </div>
      </main>
    </div>
  )
}
