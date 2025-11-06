"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Plus, Package } from "lucide-react"
import { getSupabase } from "@/lib/supabase"
import { useToast } from "@/hooks/use-toast"

export function AddProductDialog() {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState("")
  const [quantity, setQuantity] = useState("")
  const [price, setPrice] = useState("")
  const [loading, setLoading] = useState(false)
  const { toast } = useToast()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const supabase = getSupabase()
      const { error } = await supabase.from("products").insert({
        name,
        quantity: Number.parseInt(quantity),
        price: Number.parseFloat(price),
      })

      if (error) {
        console.error("[v0] Erro ao adicionar produto:", error)
        toast({
          title: "Erro ao adicionar produto",
          description: error.message,
          variant: "destructive",
        })
        return
      }

      toast({
        title: "Produto adicionado!",
        description: `${name} foi adicionado ao estoque com sucesso.`,
      })

      setName("")
      setQuantity("")
      setPrice("")
      setOpen(false)
    } catch (error) {
      console.error("[v0] Erro:", error)
      toast({
        title: "Erro",
        description: "Ocorreu um erro ao adicionar o produto.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          className="border-2 border-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
        >
          <Package className="h-4 w-4 mr-2" />
          Gerenciar Estoque
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="text-primary">Adicionar Produto ao Estoque</DialogTitle>
          <DialogDescription>Cadastre um novo produto no banco de dados</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 pt-4">
          <div className="space-y-2">
            <Label htmlFor="product-name">Nome do Produto</Label>
            <Input
              id="product-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Pod Descartável Mango Ice"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="product-quantity">Quantidade</Label>
            <Input
              id="product-quantity"
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              placeholder="50"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="product-price">Preço (R$)</Label>
            <Input
              id="product-price"
              type="number"
              min="0"
              step="0.01"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="45.90"
              required
            />
          </div>
          <div className="flex gap-3 pt-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)} className="flex-1">
              Cancelar
            </Button>
            <Button type="submit" disabled={loading} className="flex-1">
              <Plus className="h-4 w-4 mr-2" />
              {loading ? "Adicionando..." : "Adicionar"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
