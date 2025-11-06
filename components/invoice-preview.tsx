"use client"

import { Button } from "@/components/ui/button"
import { ArrowLeft, Printer } from "lucide-react"
import type { InvoiceData } from "@/types/invoice"
import Image from "next/image"

interface InvoicePreviewProps {
  data: InvoiceData
  onBack: () => void
  onPrint: () => void
}

export function InvoicePreview({ data, onBack, onPrint }: InvoicePreviewProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <div className="no-print bg-black text-white shadow-2xl border-b-4 border-primary sticky top-0 z-10">
        <div className="container max-w-4xl mx-auto py-4 px-4 flex flex-col sm:flex-row gap-3 items-center">
          <Button variant="secondary" onClick={onBack} className="h-12 w-full sm:w-auto">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Voltar
          </Button>
          <Button onClick={onPrint} className="flex-1 h-12 bg-primary hover:bg-primary/90">
            <Printer className="h-4 w-4 mr-2" />
            Imprimir Nota Fiscal
          </Button>
        </div>
      </div>

      <div className="container max-w-4xl mx-auto py-6 md:py-8 px-4 print:p-0 print:max-w-none">
        <div className="bg-card border-2 border-primary/30 rounded-xl p-6 md:p-8 shadow-2xl print:shadow-none print:border-0 print:rounded-none print:p-2 print:w-[58mm]">
          <div className="border-b-2 border-primary pb-4 mb-4 print:pb-2 print:mb-2 print:border-b print:text-center">
            <div className="flex items-center justify-center gap-3 mb-3 print:gap-1 print:mb-1">
              <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-primary print:w-6 print:h-6 print:border">
                <Image src="/logo.jpg" alt="Jaba Delivery" fill className="object-cover" />
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-primary print:text-base">JABA DELIVERY</h1>
            </div>
            <p className="text-sm text-muted-foreground font-medium print:text-[8px]">Cigarros Eletrônicos</p>
            <div className="mt-4 print:mt-2">
              <div className="bg-gradient-to-r from-primary to-accent text-primary-foreground px-6 py-3 rounded-lg inline-block shadow-lg print:px-2 print:py-1 print:rounded print:shadow-none print:bg-primary">
                <p className="text-xs font-bold print:text-[8px]">NOTA FISCAL</p>
                <p className="text-xl font-bold print:text-xs">{data.numero}</p>
              </div>
              <p className="text-sm text-muted-foreground mt-3 font-medium print:text-[8px] print:mt-1">
                Data: {data.data}
              </p>
            </div>
          </div>

          {/* Cliente */}
          <div className="mb-4 bg-primary/5 rounded-lg p-4 border border-primary/20 print:bg-transparent print:p-0 print:mb-2 print:border-0">
            <h2 className="text-sm font-bold text-primary mb-2 uppercase tracking-wide print:text-[9px] print:mb-1">
              Cliente
            </h2>
            <div className="space-y-1 print:space-y-0">
              <p className="font-bold text-foreground print:text-[9px]">{data.cliente.nome}</p>
              <p className="text-sm text-muted-foreground print:text-[8px]">{data.cliente.endereco}</p>
              <p className="text-sm text-muted-foreground print:text-[8px]">Tel: {data.cliente.telefone}</p>
            </div>
          </div>

          {/* Produtos */}
          <div className="mb-4 print:mb-2">
            <h2 className="text-sm font-bold text-primary mb-3 uppercase tracking-wide print:text-[9px] print:mb-1">
              Produtos
            </h2>

            <div className="border-2 border-primary/20 rounded-lg overflow-hidden print:border-0 print:rounded-none">
              <div className="hidden print:block">
                {data.items.map((item, index) => (
                  <div key={item.id} className="border-b border-dashed border-border py-1 last:border-b-0">
                    <div className="font-bold text-[9px]">{item.produto}</div>
                    <div className="flex justify-between text-[8px] mt-0.5">
                      <span>
                        {item.quantidade} x R$ {item.preco.toFixed(2).replace(".", ",")}
                      </span>
                      <span className="font-bold">
                        R$ {(item.quantidade * item.preco).toFixed(2).replace(".", ",")}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <table className="w-full print:hidden">
                <thead className="bg-gradient-to-r from-primary to-accent text-primary-foreground">
                  <tr>
                    <th className="text-left py-3 px-4 font-bold text-sm">Produto</th>
                    <th className="text-center py-3 px-4 font-bold text-sm w-20">Qtd</th>
                    <th className="text-right py-3 px-4 font-bold text-sm w-28">Preço Unit.</th>
                    <th className="text-right py-3 px-4 font-bold text-sm w-28">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {data.items.map((item, index) => (
                    <tr key={item.id} className={index % 2 === 0 ? "bg-primary/5" : ""}>
                      <td className="py-3 px-4 text-sm font-medium">{item.produto}</td>
                      <td className="py-3 px-4 text-center text-sm font-medium">{item.quantidade}</td>
                      <td className="py-3 px-4 text-right text-sm">R$ {item.preco.toFixed(2).replace(".", ",")}</td>
                      <td className="py-3 px-4 text-right text-sm font-bold">
                        R$ {(item.quantidade * item.preco).toFixed(2).replace(".", ",")}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Total */}
          <div className="mb-4 print:mb-2">
            <div className="bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-xl px-6 py-5 shadow-lg print:bg-transparent print:px-0 print:py-1 print:border-t-2 print:border-b-2 print:border-primary print:text-foreground print:shadow-none print:rounded-none">
              <div className="flex justify-between items-center gap-4">
                <span className="text-xl md:text-2xl font-bold print:text-[10px]">TOTAL:</span>
                <span className="text-3xl md:text-4xl font-bold print:text-sm">
                  R$ {data.total.toFixed(2).replace(".", ",")}
                </span>
              </div>
            </div>
          </div>

          {/* Observações */}
          {data.observacoes && (
            <div className="mb-4 bg-muted/50 rounded-lg p-4 border border-primary/10 print:bg-transparent print:p-0 print:mb-2 print:border-0">
              <h2 className="text-sm font-bold text-primary mb-2 uppercase tracking-wide print:text-[9px] print:mb-1">
                Observações
              </h2>
              <p className="text-sm text-muted-foreground whitespace-pre-wrap print:text-[8px]">{data.observacoes}</p>
            </div>
          )}

          {/* Footer */}
          <div className="border-t-2 border-primary/20 pt-4 text-center print:border-t print:pt-2">
            <p className="text-sm text-muted-foreground mb-1 font-bold print:text-[8px] print:mb-0">
              Obrigado pela preferência!
            </p>
            <p className="text-xs text-primary font-bold print:text-[7px]">JABA DELIVERY - Cigarros Eletrônicos</p>
          </div>
        </div>
      </div>
    </div>
  )
}
