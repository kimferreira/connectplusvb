import { supabase } from "./supabase"
import bcrypt from "bcryptjs"

// Função para hash da senha
export const hashPassword = async (password: string): Promise<string> => {
  const saltRounds = 12
  return await bcrypt.hash(password, saltRounds)
}

// Função para verificar senha
export const verifyPassword = async (password: string, hash: string): Promise<boolean> => {
  return await bcrypt.compare(password, hash)
}

// Cadastro de usuário (cliente)
export const registerUser = async (userData: {
  name: string
  email: string
  phone: string
  password: string
}) => {
  try {
    // Verificar se email já existe
    const { data: existingUser } = await supabase.from("users").select("email").eq("email", userData.email).single()

    if (existingUser) {
      throw new Error("Este email já está cadastrado")
    }

    // Hash da senha
    const passwordHash = await hashPassword(userData.password)

    // Inserir usuário
    const { data, error } = await supabase
      .from("users")
      .insert([
        {
          name: userData.name,
          email: userData.email,
          phone: userData.phone,
          password_hash: passwordHash,
        },
      ])
      .select()
      .single()

    if (error) {
      throw error
    }

    return { success: true, user: data }
  } catch (error: any) {
    return { success: false, error: error.message }
  }
}

// Login de usuário (cliente)
export const loginUser = async (email: string, password: string) => {
  try {
    // Buscar usuário
    const { data: user, error } = await supabase
      .from("users")
      .select("*")
      .eq("email", email)
      .eq("is_active", true)
      .single()

    if (error || !user) {
      throw new Error("Email ou senha incorretos")
    }

    // Verificar senha
    const isValidPassword = await verifyPassword(password, user.password_hash)

    if (!isValidPassword) {
      throw new Error("Email ou senha incorretos")
    }

    // Remover hash da senha do retorno
    const { password_hash, ...userWithoutPassword } = user

    return { success: true, user: userWithoutPassword }
  } catch (error: any) {
    return { success: false, error: error.message }
  }
}

// Cadastro de lojista
export const registerMerchant = async (merchantData: {
  ownerName: string
  storeName: string
  cnpj: string
  email: string
  phone: string
  password: string
  category: string
  plan: "basic" | "silver" | "gold"
  cep: string
  street: string
  number: string
  complement?: string
  neighborhood: string
  city: string
  state: string
}) => {
  try {
    // Verificar se email já existe
    const { data: existingMerchant } = await supabase
      .from("merchants")
      .select("email")
      .eq("email", merchantData.email)
      .single()

    if (existingMerchant) {
      throw new Error("Este email já está cadastrado")
    }

    // Verificar se CNPJ já existe
    const { data: existingCNPJ } = await supabase
      .from("merchants")
      .select("cnpj")
      .eq("cnpj", merchantData.cnpj)
      .single()

    if (existingCNPJ) {
      throw new Error("Este CNPJ já está cadastrado")
    }

    // Hash da senha
    const passwordHash = await hashPassword(merchantData.password)

    // Horários padrão
    const defaultBusinessHours = {
      "Segunda a Sexta": "08:00 - 18:00",
      Sábado: "08:00 - 12:00",
      Domingo: "Fechado",
    }

    // Inserir lojista
    const { data, error } = await supabase
      .from("merchants")
      .insert([
        {
          owner_name: merchantData.ownerName,
          store_name: merchantData.storeName,
          cnpj: merchantData.cnpj,
          email: merchantData.email,
          phone: merchantData.phone,
          password_hash: passwordHash,
          category: merchantData.category,
          plan: merchantData.plan,
          cep: merchantData.cep,
          street: merchantData.street,
          number: merchantData.number,
          complement: merchantData.complement,
          neighborhood: merchantData.neighborhood,
          city: merchantData.city,
          state: merchantData.state,
          business_hours: defaultBusinessHours,
          status: "pending", // Aguardando aprovação
          payment_status: merchantData.plan === "basic" ? "paid" : "pending",
        },
      ])
      .select()
      .single()

    if (error) {
      throw error
    }

    return { success: true, merchant: data }
  } catch (error: any) {
    return { success: false, error: error.message }
  }
}

// Login de lojista
export const loginMerchant = async (email: string, password: string) => {
  try {
    // Buscar lojista
    const { data: merchant, error } = await supabase.from("merchants").select("*").eq("email", email).single()

    if (error || !merchant) {
      throw new Error("Email ou senha incorretos")
    }

    // Verificar senha
    const isValidPassword = await verifyPassword(password, merchant.password_hash)

    if (!isValidPassword) {
      throw new Error("Email ou senha incorretos")
    }

    // Remover hash da senha do retorno
    const { password_hash, ...merchantWithoutPassword } = merchant

    return { success: true, merchant: merchantWithoutPassword }
  } catch (error: any) {
    return { success: false, error: error.message }
  }
}
