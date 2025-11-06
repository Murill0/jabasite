"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { supabase } from "@/lib/supabase"
import { useToast } from "@/hooks/use-toast"
import { Plus, Pencil, Trash2, Package } from "lucide-react"

interface Product {
  id: string
  name: string
  quantity: number
  price: number
}

export default function EstoquePage() {
  const [products, setProducts] = useState<Product[]>([])
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [formData, setFormData] = useState({ name: "", quantity: 0, price: 0 })
  const { toast } = useToast()

  useEffect(() => {
    loadProducts()
  }, [])

  const loadProducts = async () => {
    const { data, error } = await supabase.from("products").select("*").order("name")

    if (error) {
      toast({ title: "Erro ao carregar produtos", description: error.message, variant: "destructive" })
    } else {
      setProducts(data || [])
    }
  }

  const handleAddProduct = async () => {
    const { error } = await supabase.from("products").insert([formData])

    if (error) {
      toast({ title: "Erro ao adicionar produto", description: error.message, variant: "destructive" })
    } else {
      toast({ title: "Produto adicionado com sucesso!" })
      setIsAddDialogOpen(false)
      setFormData({ name: "", quantity: 0, price: 0 })
      loadProducts()
    }
  }

  const handleUpdateProduct = async () => {
    if (!editingProduct) return

    const { error } = await supabase.from("products").update(formData).eq("id", editingProduct.id)

    if (error) {
      toast({ title: "Erro ao atualizar produto", description: error.message, variant: "destructive" })
    } else {
      toast({ title: "Produto atualizado com sucesso!" })
      setEditingProduct(null)
      setFormData({ name: "", quantity: 0, price: 0 })
      loadProducts()
    }
  }

  const handleDeleteProduct = async (id: string) => {
    const { error } = await supabase.from("products").delete().eq("id", id)

    if (error) {
      toast({ title: "Erro ao deletar produto", description: error.message, variant: "destructive" })
    } else {
      toast({ title: "Produto deletado com sucesso!" })
      loadProducts()
    }
  }

  return (
    <div className="min-h-screen p-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Gerenciamento de Estoque</h1>
          <p className="text-white/60">Controle completo dos seus produtos</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-primary hover:bg-primary/90">
              <Plus className="mr-2 h-4 w-4" />
              Adicionar Produto
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-[#1a2332] text-white">
            <DialogHeader>
              <DialogTitle>Adicionar Novo Produto</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label>Nome do Produto</Label>
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="bg-[#0f1729] border-white/10"
                />
              </div>
              <div>
                <Label>Quantidade</Label>
                <Input
                  type="number"
                  value={formData.quantity}
                  onChange={(e) => setFormData({ ...formData, quantity: Number.parseInt(e.target.value) || 0 })}
                  className="bg-[#0f1729] border-white/10"
                />
              </div>
              <div>
                <Label>Preço (R$)</Label>
                <Input
                  type="number"
                  step="0.01"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: Number.parseFloat(e.target.value) || 0 })}
                  className="bg-[#0f1729] border-white/10"
                />
              </div>
              <Button onClick={handleAddProduct} className="w-full bg-primary hover:bg-primary/90">
                Adicionar
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <Card key={product.id} className="border-none bg-[#1a2332]">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <Package className="h-5 w-5 text-primary" />
                {product.name}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-white/80">
                <p>
                  Quantidade: <span className="font-bold text-primary">{product.quantity}</span>
                </p>
                <p>
                  Preço: <span className="font-bold text-green-500">R$ {Number(product.price).toFixed(2)}</span>
                </p>
                <div className="flex gap-2 pt-4">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1 border-white/10 bg-white/5 hover:bg-white/10"
                        onClick={() => {
                          setEditingProduct(product)
                          setFormData({ name: product.name, quantity: product.quantity, price: Number(product.price) })
                        }}
                      >
                        <Pencil className="mr-2 h-4 w-4" />
                        Editar
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="bg-[#1a2332] text-white">
                      <DialogHeader>
                        <DialogTitle>Editar Produto</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div>
                          <Label>Nome do Produto</Label>
                          <Input
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="bg-[#0f1729] border-white/10"
                          />
                        </div>
                        <div>
                          <Label>Quantidade</Label>
                          <Input
                            type="number"
                            value={formData.quantity}
                            onChange={(e) =>
                              setFormData({ ...formData, quantity: Number.parseInt(e.target.value) || 0 })
                            }
                            className="bg-[#0f1729] border-white/10"
                          />
                        </div>
                        <div>
                          <Label>Preço (R$)</Label>
                          <Input
                            type="number"
                            step="0.01"
                            value={formData.price}
                            onChange={(e) =>
                              setFormData({ ...formData, price: Number.parseFloat(e.target.value) || 0 })
                            }
                            className="bg-[#0f1729] border-white/10"
                          />
                        </div>
                        <Button onClick={handleUpdateProduct} className="w-full bg-primary hover:bg-primary/90">
                          Salvar Alterações
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                  <Button variant="destructive" size="sm" onClick={() => handleDeleteProduct(product.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {products.length === 0 && (
        <Card className="border-none bg-[#1a2332]">
          <CardContent className="py-12 text-center">
            <Package className="mx-auto mb-4 h-12 w-12 text-white/40" />
            <p className="text-white/60">Nenhum produto cadastrado ainda</p>
            <p className="text-sm text-white/40">Clique em "Adicionar Produto" para começar</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
