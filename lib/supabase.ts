import { createBrowserClient } from "@supabase/ssr"

const SUPABASE_URL = "https://zfkaxbpfarndwxaelctc.supabase.co"
const SUPABASE_ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inpma2F4YnBmYXJuZHd4YWVsY3RjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIyNTM3MzksImV4cCI6MjA3NzgyOTczOX0.AZ1bjwnH2JJi9dc1-SJPTMn3IdR8I6Ktici6vOG-iVA"

export const supabase = createBrowserClient(SUPABASE_URL, SUPABASE_ANON_KEY)

export function getSupabase() {
  return supabase
}

export interface Product {
  id: string
  name: string
  price: number
  quantity: number
  created_at?: string
  updated_at?: string
}
