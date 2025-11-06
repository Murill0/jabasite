"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Trash2, Receipt, Plus } from "lucide-react"
import type { InvoiceData, InvoiceItem } from "@/types/invoice"
import { ProductSelector } from "@/components/product-selector"
import { AddProductDialog } from "@/components/add-product-dialog"
import { getSupabase, type Product } from "@/lib/supabase"
import { useToast } from "@/hooks/use-toast"
import Image from "next/image"

interface InvoiceFormProps {
  onGenerate: (data: InvoiceData) => void
}

export function InvoiceForm({ onGenerate }: InvoiceFormProps) {
  const [items, setItems] = useState<InvoiceItem[]>([{ id: "1", produto: "", quantidade: 1, preco: 0 }])
  const [clienteNome, setClienteNome] = useState("")
  const [clienteEndereco, setClienteEndereco] = useState("")
  const [clienteTelefone, setClienteTelefone] = useState("")
  const [observacoes, setObservacoes] = useState("")
  const { toast } = useToast()

  const addItem = () => {
    setItems([...items, { id: Date.now().toString(), produto: "", quantidade: 1, preco: 0 }])
  }

  const removeItem = (id: string) => {
    if (items.length > 1) {
      setItems(items.filter((item) => item.id !== id))
    }
  }

  const updateItem = (id: string, field: keyof InvoiceItem, value: string | number) => {
    setItems(items.map((item) => (item.id === id ? { ...item, [field]: value } : item)))
  }

  const calculateTotal = () => {
    return items.reduce((sum, item) => sum + item.quantidade * item.preco, 0)
  }

  const handleProductSelect = (product: Product, itemId: string) => {
    setItems(
      items.map((item) =>
        item.id === itemId
          ? {
              ...item,
              produto: product.name,
              preco: product.price,
              product_id: product.id,
            }
          : item,
      ),
    )
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const invoiceData: InvoiceData = {
      numero: `NF-${Date.now().toString().slice(-6)}`,
      data: new Date().toLocaleDateString("pt-BR"),
      cliente: {
        nome: clienteNome,
        endereco: clienteEndereco,
        telefone: clienteTelefone,
      },
      items: items.filter((item) => item.produto && item.preco > 0),
      total: calculateTotal(),
      observacoes,
    }

    try {
      const supabase = getSupabase()

      for (const item of invoiceData.items) {
        if (item.product_id) {
          const { data: product, error: fetchError } = await supabase
            .from("products")
            .select("quantity")
            .eq("id", item.product_id)
            .single()

          if (fetchError) {
            toast({
              title: "Erro ao buscar estoque",
              description: `Não foi possível verificar o estoque de "${item.produto}".`,
              variant: "destructive",
            })
            continue
          }

          if (product.quantity < item.quantidade) {
            toast({
              title: "Estoque insuficiente",
              description: `Produto "${item.produto}" tem apenas ${product.quantity} unidades em estoque.`,
              variant: "destructive",
            })
            return
          }

          const newQuantity = product.quantity - item.quantidade

          const { error: updateError } = await supabase
            .from("products")
            .update({ quantity: newQuantity })
            .eq("id", item.product_id)

          if (updateError) {
            toast({
              title: "Erro ao atualizar estoque",
              description: `Não foi possível atualizar o estoque de "${item.produto}".`,
              variant: "destructive",
            })
            return
          }
        }
      }

      toast({
        title: "Estoque atualizado",
        description: "O estoque foi atualizado com sucesso!",
      })
    } catch (error) {
      toast({
        title: "Erro",
        description: "Ocorreu um erro ao processar o estoque.",
        variant: "destructive",
      })
      return
    }

    onGenerate(invoiceData)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <div className="bg-black text-white shadow-2xl border-b-4 border-primary">
        <div className="container max-w-4xl mx-auto py-4 md:py-6 px-4">
          <div className="flex items-center justify-center gap-4">
            <div className="relative w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden border-4 border-primary shadow-lg">
              <Image src="/logo.jpg" alt="Jaba Delivery" fill className="object-cover" />
            </div>
            <div className="text-center">
              <h1 className="text-3xl md:text-5xl font-bold tracking-tight">JABA DELIVERY</h1>
              <p className="text-white/80 text-sm md:text-base mt-1 font-medium">Gerador de Nota Fiscal</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container max-w-4xl mx-auto py-6 md:py-8 px-4">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Dados do Cliente */}
          <Card className="border-2 border-primary/30 shadow-xl">
            <CardHeader className="bg-gradient-to-r from-primary/10 to-primary/5 border-b-2 border-primary/20">
              <CardTitle className="text-primary text-xl">Dados do Cliente</CardTitle>
              <CardDescription>Informações do destinatário da nota fiscal</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 pt-6">
              <div className="space-y-2">
                <Label htmlFor="nome" className="text-base font-semibold">
                  Nome Completo
                </Label>
                <Input
                  id="nome"
                  value={clienteNome}
                  onChange={(e) => setClienteNome(e.target.value)}
                  placeholder="João Silva"
                  required
                  className="h-12 border-2 focus:border-primary"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="endereco" className="text-base font-semibold">
                  Endereço de Entrega
                </Label>
                <Textarea
                  id="endereco"
                  value={clienteEndereco}
                  onChange={(e) => setClienteEndereco(e.target.value)}
                  placeholder="Rua Exemplo, 123 - Bairro - Cidade/UF - CEP"
                  required
                  rows={3}
                  className="resize-none border-2 focus:border-primary"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="telefone" className="text-base font-semibold">
                  Telefone
                </Label>
                <Input
                  id="telefone"
                  value={clienteTelefone}
                  onChange={(e) => setClienteTelefone(e.target.value)}
                  placeholder="(11) 98765-4321"
                  required
                  className="h-12 border-2 focus:border-primary"
                />
              </div>
            </CardContent>
          </Card>

          {/* Produtos */}
          <Card className="border-2 border-primary/30 shadow-xl">
            <CardHeader className="bg-gradient-to-r from-primary/10 to-primary/5 border-b-2 border-primary/20">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <CardTitle className="text-primary text-xl">Produtos</CardTitle>
                  <CardDescription>Selecione os itens do estoque</CardDescription>
                </div>
                <AddProductDialog />
              </div>
            </CardHeader>
            <CardContent className="space-y-4 pt-6">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="space-y-3 p-4 md:p-5 border-2 border-primary/20 rounded-xl bg-gradient-to-br from-card to-primary/5 shadow-md"
                >
                  <ProductSelector onSelect={(product) => handleProductSelect(product, item.id)} />

                  <div className="flex flex-col md:flex-row gap-3 md:items-end">
                    <div className="flex-1 space-y-2">
                      <Label htmlFor={`produto-${item.id}`} className="font-semibold">
                        Produto
                      </Label>
                      <Input
                        id={`produto-${item.id}`}
                        value={item.produto}
                        placeholder="Selecione do estoque"
                        required
                        className="h-11 border-2 bg-muted"
                        readOnly
                      />
                    </div>
                    <div className="flex gap-3 md:items-end">
                      <div className="flex-1 md:w-24 space-y-2">
                        <Label htmlFor={`quantidade-${item.id}`} className="font-semibold">
                          Qtd
                        </Label>
                        <Input
                          id={`quantidade-${item.id}`}
                          type="number"
                          min="1"
                          value={item.quantidade}
                          onChange={(e) => updateItem(item.id, "quantidade", Number.parseInt(e.target.value) || 1)}
                          required
                          className="h-11 border-2"
                        />
                      </div>
                      <div className="flex-1 md:w-32 space-y-2">
                        <Label htmlFor={`preco-${item.id}`} className="font-semibold">
                          Preço (R$)
                        </Label>
                        <Input
                          id={`preco-${item.id}`}
                          type="number"
                          min="0"
                          step="0.01"
                          value={item.preco}
                          required
                          className="h-11 border-2 bg-muted"
                          readOnly
                        />
                      </div>
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        onClick={() => removeItem(item.id)}
                        disabled={items.length === 1}
                        className="h-11 w-11 border-2 border-destructive/50 hover:bg-destructive hover:text-destructive-foreground"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}

              <Button
                type="button"
                variant="outline"
                onClick={addItem}
                className="w-full border-2 border-primary/30 hover:bg-primary/10 bg-transparent"
              >
                <Plus className="h-4 w-4 mr-2" />
                Adicionar Mais Produtos
              </Button>

              <div className="pt-4 border-t-2 border-primary/20">
                <div className="bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-xl p-5 md:p-6 shadow-lg">
                  <div className="flex justify-between items-center">
                    <span className="text-lg md:text-xl font-bold">TOTAL:</span>
                    <span className="text-3xl md:text-4xl font-bold">
                      R$ {calculateTotal().toFixed(2).replace(".", ",")}
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Observações */}
          <Card className="border-2 border-primary/30 shadow-xl">
            <CardHeader className="bg-gradient-to-r from-primary/10 to-primary/5 border-b-2 border-primary/20">
              <CardTitle className="text-primary text-xl">Observações</CardTitle>
              <CardDescription>Informações adicionais (opcional)</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <Textarea
                value={observacoes}
                onChange={(e) => setObservacoes(e.target.value)}
                placeholder="Informações adicionais sobre a entrega ou produto..."
                rows={3}
                className="resize-none border-2 focus:border-primary"
              />
            </CardContent>
          </Card>

          <Button
            type="submit"
            size="lg"
            className="w-full h-16 text-xl font-bold shadow-2xl hover:shadow-xl bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90"
          >
            <Receipt className="h-6 w-6 mr-2" />
            Gerar Nota Fiscal
          </Button>
        </form>
      </div>
    </div>
  )
}
