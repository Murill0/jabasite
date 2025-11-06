"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Wallet } from "lucide-react"

export default function CaixaPage() {
  return (
    <div className="min-h-screen p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white">Controle de Caixa</h1>
        <p className="text-white/60">Gerencie entradas e saídas financeiras</p>
      </div>

      <Card className="border-none bg-[#1a2332]">
        <CardContent className="py-12 text-center">
          <Wallet className="mx-auto mb-4 h-12 w-12 text-white/40" />
          <p className="text-white/60">Funcionalidade em desenvolvimento</p>
          <p className="text-sm text-white/40">Em breve você poderá controlar todo o fluxo de caixa</p>
        </CardContent>
      </Card>
    </div>
  )
}
