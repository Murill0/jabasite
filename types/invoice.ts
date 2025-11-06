export interface InvoiceItem {
  id: string
  produto: string
  quantidade: number
  preco: number
  product_id?: number
}

export interface InvoiceData {
  numero: string
  data: string
  cliente: {
    nome: string
    endereco: string
    telefone: string
  }
  items: InvoiceItem[]
  total: number
  observacoes?: string
}
