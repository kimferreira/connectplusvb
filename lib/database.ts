import { supabase } from "./supabase/client"
import { createServerClient } from "./supabase/server"

export interface Store {
  id: string
  name: string
  description: string
  category: string
  phone: string
  whatsapp: string
  email: string
  address: string
  image_url: string
  is_featured: boolean
  is_active: boolean
  join_date: string
  created_at: string
  updated_at: string
}

export interface StoreStatistics {
  id: string
  store_id: string
  month_year: string
  views: number
  whatsapp_clicks: number
  phone_clicks: number
  email_clicks: number
  searches: number
  favorites: number
  created_at: string
}

// Client-side functions
export async function getStores() {
  const { data, error } = await supabase
    .from("stores")
    .select("*")
    .eq("is_active", true)
    .order("is_featured", { ascending: false })
    .order("created_at", { ascending: false })

  if (error) {
    console.error("Error fetching stores:", error)
    return []
  }

  return data as Store[]
}

export async function getFeaturedStores() {
  const { data, error } = await supabase
    .from("stores")
    .select("*")
    .eq("is_featured", true)
    .eq("is_active", true)
    .order("created_at", { ascending: false })
    .limit(6)

  if (error) {
    console.error("Error fetching featured stores:", error)
    return []
  }

  return data as Store[]
}

export async function getStoresByCategory(category: string) {
  const { data, error } = await supabase
    .from("stores")
    .select("*")
    .eq("category", category)
    .eq("is_active", true)
    .order("created_at", { ascending: false })

  if (error) {
    console.error("Error fetching stores by category:", error)
    return []
  }

  return data as Store[]
}

export async function searchStores(query: string) {
  const { data, error } = await supabase
    .from("stores")
    .select("*")
    .eq("is_active", true)
    .or(`name.ilike.%${query}%,description.ilike.%${query}%,category.ilike.%${query}%`)
    .order("created_at", { ascending: false })

  if (error) {
    console.error("Error searching stores:", error)
    return []
  }

  return data as Store[]
}

// Server-side functions for admin
export async function getStoresForAdmin() {
  const supabaseServer = createServerClient()

  const { data, error } = await supabaseServer.from("stores").select("*").order("created_at", { ascending: false })

  if (error) {
    console.error("Error fetching stores for admin:", error)
    return []
  }

  return data as Store[]
}

export async function getStoreStatistics(storeId: string) {
  const supabaseServer = createServerClient()

  const { data, error } = await supabaseServer
    .from("store_statistics")
    .select("*")
    .eq("store_id", storeId)
    .order("month_year", { ascending: false })

  if (error) {
    console.error("Error fetching store statistics:", error)
    return []
  }

  return data as StoreStatistics[]
}

// Track interactions
export async function trackStoreView(storeId: string) {
  const currentMonth = new Date().toISOString().slice(0, 7) // YYYY-MM format

  const { error } = await supabase.rpc("increment_store_stat", {
    p_store_id: storeId,
    p_month_year: currentMonth,
    p_stat_name: "views",
  })

  if (error) {
    console.error("Error tracking store view:", error)
  }
}

export async function trackWhatsAppClick(storeId: string) {
  const currentMonth = new Date().toISOString().slice(0, 7)

  const { error } = await supabase.rpc("increment_store_stat", {
    p_store_id: storeId,
    p_month_year: currentMonth,
    p_stat_name: "whatsapp_clicks",
  })

  if (error) {
    console.error("Error tracking WhatsApp click:", error)
  }
}
