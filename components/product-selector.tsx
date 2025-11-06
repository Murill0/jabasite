"use client"

import { useState, useEffect } from "react"
import { getSupabase, type Product } from "@/lib/supabase"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Search, Package } from "lucide-react"
import { ScrollArea } from "@/components/ui/scroll-area"

interface ProductSelectorProps {
  onSelect: (product: Product) => void
}

export function ProductSelector({ onSelect }: ProductSelectorProps) {
  const [products, setProducts] = useState<Product[]>([])
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [isOpen, setIsOpen] = useState(false)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (isOpen) {
      loadProducts()
    }
  }, [isOpen])

  useEffect(() => {
    if (searchTerm) {
      const filtered = products.filter((product) => product.name.toLowerCase().includes(searchTerm.toLowerCase()))
      setFilteredProducts(filtered)
    } else {
      setFilteredProducts(products)
    }
  }, [searchTerm, products])

  const loadProducts = async () => {
    setLoading(true)
    try {
      const supabase = getSupabase()
      const { data, error } = await supabase.from("products").select("*").gt("quantity", 0).order("name")

      if (error) {
        console.error("Erro ao carregar produtos:", error)
        return
      }

      setProducts(data || [])
      setFilteredProducts(data || [])
    } catch (error) {
      console.error("Exceção ao carregar produtos:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleSelect = (product: Product) => {
    onSelect(product)
    setIsOpen(false)
    setSearchTerm("")
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button
          type="button"
          variant="outline"
          className="w-full bg-primary/5 border-2 border-primary/30 hover:bg-primary/10"
        >
          <Package className="h-4 w-4 mr-2" />
          Buscar do Estoque
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Selecionar Produto do Estoque</DialogTitle>
          <DialogDescription>Escolha um produto disponível no seu estoque</DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar produto..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9"
            />
          </div>

          <ScrollArea className="h-[400px] pr-4">
            {loading ? (
              <div className="text-center py-8 text-muted-foreground">Carregando produtos...</div>
            ) : filteredProducts.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                {searchTerm ? "Nenhum produto encontrado" : "Nenhum produto em estoque"}
              </div>
            ) : (
              <div className="space-y-2">
                {filteredProducts.map((product) => (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => handleSelect(product)}
                    className="w-full text-left p-4 rounded-lg border-2 hover:bg-primary/10 hover:border-primary transition-colors"
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <h4 className="font-medium text-lg">{product.name}</h4>
                        <div className="flex gap-4 mt-2 text-sm">
                          <span className="text-muted-foreground">
                            Estoque: <span className="font-medium text-foreground">{product.quantity}</span>
                          </span>
                        </div>
                      </div>
                      <div className="text-right ml-4">
                        <div className="text-xl font-bold text-primary">
                          R$ {product.price.toFixed(2).replace(".", ",")}
                        </div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </ScrollArea>
        </div>
      </DialogContent>
    </Dialog>
  )
}
