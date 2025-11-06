"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import Image from "next/image"
import { LayoutDashboard, Package, ShoppingCart, Wallet, Database } from "lucide-react"
import { cn } from "@/lib/utils"

const menuItems = [
  {
    title: "Dashboard",
    href: "/",
    icon: LayoutDashboard,
  },
  {
    title: "Estoque",
    href: "/estoque",
    icon: Package,
  },
  {
    title: "Vendas",
    href: "/vendas",
    icon: ShoppingCart,
  },
  {
    title: "Controle de Caixa",
    href: "/caixa",
    icon: Wallet,
  },
  {
    title: "Backups",
    href: "/backups",
    icon: Database,
  },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <>
      <aside className="hidden md:fixed md:left-0 md:top-0 md:z-40 md:h-screen md:w-64 md:flex md:flex-col bg-gradient-to-b from-[#3d1a1a] to-[#2d1414] text-white">
        <div className="flex h-full flex-col">
          {/* Logo */}
          <div className="flex items-center gap-3 border-b border-white/10 p-6">
            <div className="relative h-12 w-12 overflow-hidden rounded-full">
              <Image src="/logo.jpg" alt="Jaba Delivery" fill className="object-cover" />
            </div>
            <div>
              <h1 className="text-lg font-bold">JABA PODS</h1>
              <p className="text-xs text-white/60">Gerenciador Premium</p>
            </div>
          </div>

          {/* Menu */}
          <nav className="flex-1 space-y-1 p-4">
            {menuItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors",
                    isActive ? "bg-primary text-white shadow-lg" : "text-white/70 hover:bg-white/5 hover:text-white",
                  )}
                >
                  <Icon className="h-5 w-5" />
                  {item.title}
                </Link>
              )
            })}
          </nav>

          {/* Version */}
          <div className="border-t border-white/10 p-4">
            <p className="text-xs text-white/40">v2.0.0</p>
          </div>
        </div>
      </aside>

      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-gradient-to-t from-[#3d1a1a] to-[#2d1414] border-t border-white/10 px-2 py-3">
        <div className="flex items-center justify-around">
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-colors",
                  isActive ? "bg-primary text-white" : "text-white/70",
                )}
              >
                <Icon className="h-5 w-5" />
                <span className="text-[10px] font-medium">{item.title.split(" ")[0]}</span>
              </Link>
            )
          })}
        </div>
      </nav>
    </>
  )
}
