"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DollarSign, Package, TrendingUp, Wallet } from "lucide-react"
import { supabase } from "@/lib/supabase"
import {
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"

interface Stats {
  totalRevenue: number
  totalStock: number
  totalSold: number
  averagePrice: number
  stockValue: number // Adicionando valor total em estoque
}

interface Product {
  id: string
  name: string
  quantity: number
  price: number
}

export default function Dashboard() {
  const [stats, setStats] = useState<Stats>({
    totalRevenue: 0,
    totalStock: 0,
    totalSold: 0,
    averagePrice: 0,
    stockValue: 0,
  })
  const [products, setProducts] = useState<Product[]>([])

  useEffect(() => {
    loadStats()
  }, [])

  const loadStats = async () => {
    const { data: products } = await supabase.from("products").select("*")

    if (products) {
      setProducts(products)
      const totalStock = products.reduce((sum, p) => sum + p.quantity, 0)
      const averagePrice =
        products.length > 0 ? products.reduce((sum, p) => sum + Number(p.price), 0) / products.length : 0
      const stockValue = products.reduce((sum, p) => sum + p.quantity * Number(p.price), 0)

      setStats({
        totalRevenue: 0,
        totalStock,
        totalSold: 0,
        averagePrice,
        stockValue,
      })
    }
  }

  const pieData = products.slice(0, 5).map((p) => ({
    name: p.name,
    value: p.quantity,
  }))

  const COLORS = ["#ef4444", "#f97316", "#f59e0b", "#eab308", "#84cc16"]

  return (
    <div className="min-h-screen p-4 md:p-8">
      {/* Header */}
      <div className="mb-6 md:mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-white">JABA PODS</h1>
        <p className="text-sm md:text-base text-white/60">Controle Premium de Estoque e Vendas</p>
      </div>

      {/* Stats Cards - Adicionando responsividade mobile e novo card de valor em estoque */}
      <div className="mb-6 md:mb-8 grid gap-4 md:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="border-none bg-gradient-to-br from-[#4a1a1a] to-[#3a1414]">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs md:text-sm font-medium text-white/80">Receita Total</CardTitle>
            <DollarSign className="h-6 w-6 md:h-8 md:w-8 rounded-full bg-red-500/20 p-1.5 md:p-2 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl md:text-3xl font-bold text-red-500">R$ {stats.totalRevenue.toFixed(2)}</div>
          </CardContent>
        </Card>

        <Card className="border-none bg-gradient-to-br from-[#4a2a1a] to-[#3a2014]">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs md:text-sm font-medium text-white/80">Produtos em Estoque</CardTitle>
            <Package className="h-6 w-6 md:h-8 md:w-8 rounded-full bg-orange-500/20 p-1.5 md:p-2 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl md:text-3xl font-bold text-orange-500">{stats.totalStock}</div>
          </CardContent>
        </Card>

        <Card className="border-none bg-gradient-to-br from-[#1a4a2a] to-[#143a20]">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs md:text-sm font-medium text-white/80">Valor em Estoque</CardTitle>
            <Wallet className="h-6 w-6 md:h-8 md:w-8 rounded-full bg-green-500/20 p-1.5 md:p-2 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl md:text-3xl font-bold text-green-500">R$ {stats.stockValue.toFixed(2)}</div>
          </CardContent>
        </Card>

        <Card className="border-none bg-gradient-to-br from-[#3a1a4a] to-[#2a1438]">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs md:text-sm font-medium text-white/80">Preço Médio</CardTitle>
            <TrendingUp className="h-6 w-6 md:h-8 md:w-8 rounded-full bg-purple-500/20 p-1.5 md:p-2 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl md:text-3xl font-bold text-purple-500">R$ {stats.averagePrice.toFixed(2)}</div>
          </CardContent>
        </Card>
      </div>

      {/* Charts - Melhorando responsividade */}
      <div className="grid gap-4 md:gap-6 grid-cols-1 lg:grid-cols-2">
        <Card className="border-none bg-[#1a2332]">
          <CardHeader>
            <CardTitle className="text-sm md:text-base text-white">Vendas (Últimos 7 dias)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250} className="md:h-[300px]">
              <LineChart data={[]}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
                <XAxis stroke="#ffffff60" tick={{ fontSize: 12 }} />
                <YAxis stroke="#ffffff60" tick={{ fontSize: 12 }} />
                <Tooltip contentStyle={{ backgroundColor: "#1a2332", border: "none", fontSize: 12 }} />
                <Line type="monotone" dataKey="value" stroke="#ef4444" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-none bg-[#1a2332]">
          <CardHeader>
            <CardTitle className="text-sm md:text-base text-white">Distribuição de Estoque</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250} className="md:h-[300px]">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(entry) => entry.value}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: "#1a2332", border: "none", fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Produtos Mais Vendidos */}
      <Card className="mt-4 md:mt-6 border-none bg-[#1a2332]">
        <CardHeader>
          <CardTitle className="text-sm md:text-base text-white">Produtos Mais Vendidos</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-sm text-white/60">Nenhuma venda registrada ainda</div>
        </CardContent>
      </Card>
    </div>
  )
}
