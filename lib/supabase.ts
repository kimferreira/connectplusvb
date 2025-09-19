import { createClient } from "@supabase/supabase-js"

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Tipos para as tabelas
export interface User {
  id: string
  name: string
  email: string
  phone?: string
  address?: string
  created_at: string
  updated_at: string
  is_active: boolean
}

export interface Merchant {
  id: string
  owner_name: string
  store_name: string
  cnpj: string
  email: string
  phone?: string
  whatsapp?: string
  category?: string
  plan: "basic" | "silver" | "gold"
  status: "active" | "inactive" | "pending"
  payment_status: "paid" | "pending" | "overdue"
  cep?: string
  street?: string
  number?: string
  complement?: string
  neighborhood?: string
  city?: string
  state?: string
  description?: string
  logo_url?: string
  social_instagram?: string
  social_facebook?: string
  business_hours?: any
  created_at: string
  updated_at: string
  last_payment?: string
  monthly_revenue: number
}

export interface Favorite {
  id: string
  user_id: string
  merchant_id: string
  created_at: string
}

export interface MerchantAnalytics {
  id: string
  merchant_id: string
  date: string
  views: number
  clicks: number
  favorites: number
  searches: number
  created_at: string
  updated_at: string
}

export interface MerchantImage {
  id: string
  merchant_id: string
  image_url: string
  image_type: "logo" | "gallery"
  file_name?: string
  file_size?: number
  created_at: string
}

// Funções para favoritos
export const addToFavorites = async (userId: string, merchantId: string) => {
  try {
    const { data, error } = await supabase
      .from("favorites")
      .insert([{ user_id: userId, merchant_id: merchantId }])
      .select()

    if (error) throw error
    return { success: true, data }
  } catch (error: any) {
    return { success: false, error: error.message }
  }
}

export const removeFromFavorites = async (userId: string, merchantId: string) => {
  try {
    const { error } = await supabase.from("favorites").delete().eq("user_id", userId).eq("merchant_id", merchantId)

    if (error) throw error
    return { success: true }
  } catch (error: any) {
    return { success: false, error: error.message }
  }
}

export const getUserFavorites = async (userId: string) => {
  try {
    const { data, error } = await supabase
      .from("favorites")
      .select(`
        *,
        merchants (
          id,
          store_name,
          category,
          street,
          number,
          neighborhood,
          city,
          phone,
          plan,
          logo_url,
          status
        )
      `)
      .eq("user_id", userId)

    if (error) throw error
    return { success: true, data }
  } catch (error: any) {
    return { success: false, error: error.message }
  }
}

export const checkIsFavorite = async (userId: string, merchantId: string) => {
  try {
    const { data, error } = await supabase
      .from("favorites")
      .select("id")
      .eq("user_id", userId)
      .eq("merchant_id", merchantId)
      .single()

    if (error && error.code !== "PGRST116") throw error
    return { success: true, isFavorite: !!data }
  } catch (error: any) {
    return { success: false, error: error.message, isFavorite: false }
  }
}

// Funções para busca
export const searchMerchants = async (query: string, category?: string) => {
  try {
    let queryBuilder = supabase.from("merchants").select("*").eq("status", "active")

    if (query) {
      queryBuilder = queryBuilder.or(`
        store_name.ilike.%${query}%,
        category.ilike.%${query}%,
        description.ilike.%${query}%
      `)
    }

    if (category) {
      queryBuilder = queryBuilder.eq("category", category)
    }

    const { data, error } = await queryBuilder
      .order("plan", { ascending: false }) // Priorizar planos premium
      .order("created_at", { ascending: false })

    if (error) throw error
    return { success: true, data }
  } catch (error: any) {
    return { success: false, error: error.message }
  }
}

// Funções para analytics
export const incrementMerchantView = async (merchantId: string) => {
  try {
    const today = new Date().toISOString().split("T")[0]

    const { data, error } = await supabase.from("merchant_analytics").upsert(
      {
        merchant_id: merchantId,
        date: today,
        views: 1,
      },
      {
        onConflict: "merchant_id,date",
        ignoreDuplicates: false,
      },
    )

    if (error) {
      // Se o registro já existe, incrementar views
      const { error: updateError } = await supabase
        .from("merchant_analytics")
        .update({
          views: supabase.raw("views + 1"),
          updated_at: new Date().toISOString(),
        })
        .eq("merchant_id", merchantId)
        .eq("date", today)

      if (updateError) throw updateError
    }

    return { success: true }
  } catch (error: any) {
    return { success: false, error: error.message }
  }
}

export const incrementMerchantClick = async (merchantId: string) => {
  try {
    const today = new Date().toISOString().split("T")[0]

    const { error } = await supabase.from("merchant_analytics").upsert(
      {
        merchant_id: merchantId,
        date: today,
        clicks: 1,
      },
      {
        onConflict: "merchant_id,date",
        ignoreDuplicates: false,
      },
    )

    if (error) {
      // Se o registro já existe, incrementar clicks
      const { error: updateError } = await supabase
        .from("merchant_analytics")
        .update({
          clicks: supabase.raw("clicks + 1"),
          updated_at: new Date().toISOString(),
        })
        .eq("merchant_id", merchantId)
        .eq("date", today)

      if (updateError) throw updateError
    }

    return { success: true }
  } catch (error: any) {
    return { success: false, error: error.message }
  }
}

export const getMerchantAnalytics = async (merchantId: string, days = 7) => {
  try {
    const startDate = new Date()
    startDate.setDate(startDate.getDate() - days)

    const { data, error } = await supabase
      .from("merchant_analytics")
      .select("*")
      .eq("merchant_id", merchantId)
      .gte("date", startDate.toISOString().split("T")[0])
      .order("date", { ascending: true })

    if (error) throw error
    return { success: true, data }
  } catch (error: any) {
    return { success: false, error: error.message }
  }
}

// Funções para upload de imagens
export const uploadMerchantImage = async (merchantId: string, file: File, imageType: "logo" | "gallery") => {
  try {
    const fileExt = file.name.split(".").pop()
    const fileName = `${merchantId}/${imageType}/${Date.now()}.${fileExt}`

    const { data: uploadData, error: uploadError } = await supabase.storage
      .from("merchant-images")
      .upload(fileName, file)

    if (uploadError) throw uploadError

    const { data: urlData } = supabase.storage.from("merchant-images").getPublicUrl(fileName)

    // Salvar referência no banco
    const { data, error } = await supabase
      .from("merchant_images")
      .insert([
        {
          merchant_id: merchantId,
          image_url: urlData.publicUrl,
          image_type: imageType,
          file_name: file.name,
          file_size: file.size,
        },
      ])
      .select()

    if (error) throw error

    return { success: true, data: data[0] }
  } catch (error: any) {
    return { success: false, error: error.message }
  }
}

export const getMerchantImages = async (merchantId: string, imageType?: "logo" | "gallery") => {
  try {
    let query = supabase.from("merchant_images").select("*").eq("merchant_id", merchantId)

    if (imageType) {
      query = query.eq("image_type", imageType)
    }

    const { data, error } = await query.order("created_at", { ascending: false })

    if (error) throw error
    return { success: true, data }
  } catch (error: any) {
    return { success: false, error: error.message }
  }
}

export const deleteMerchantImage = async (imageId: string) => {
  try {
    // Primeiro, buscar a imagem para obter o caminho do arquivo
    const { data: imageData, error: fetchError } = await supabase
      .from("merchant_images")
      .select("image_url")
      .eq("id", imageId)
      .single()

    if (fetchError) throw fetchError

    // Extrair o caminho do arquivo da URL
    const url = new URL(imageData.image_url)
    const filePath = url.pathname.split("/").slice(-3).join("/")

    // Deletar do storage
    const { error: storageError } = await supabase.storage.from("merchant-images").remove([filePath])

    if (storageError) throw storageError

    // Deletar do banco
    const { error } = await supabase.from("merchant_images").delete().eq("id", imageId)

    if (error) throw error

    return { success: true }
  } catch (error: any) {
    return { success: false, error: error.message }
  }
}
