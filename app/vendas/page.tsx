"use client"

import { useState } from "react"
import { InvoiceForm } from "@/components/invoice-form"
import { InvoicePreview } from "@/components/invoice-preview"
import type { InvoiceData } from "@/types/invoice"

export default function VendasPage() {
  const [invoiceData, setInvoiceData] = useState<InvoiceData | null>(null)
  const [showPreview, setShowPreview] = useState(false)

  const handleGenerateInvoice = (data: InvoiceData) => {
    setInvoiceData(data)
    setShowPreview(true)
  }

  const handleBack = () => {
    setShowPreview(false)
  }

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="min-h-screen">
      {!showPreview ? (
        <InvoiceForm onGenerate={handleGenerateInvoice} />
      ) : (
        invoiceData && <InvoicePreview data={invoiceData} onBack={handleBack} onPrint={handlePrint} />
      )}
    </div>
  )
}
