import { supabase } from './supabase'
import type { Product } from './supabase'

// Get all visible products for customers
export const getProducts = async (): Promise<Product[]> => {
  try {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('visible', true)
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Error fetching products:', error)
      return []
    }

    return data || []
  } catch (error) {
    console.error('Error in getProducts:', error)
    return []
  }
}

// Get all products for admin (including hidden ones)
export const getAllProducts = async (): Promise<Product[]> => {
  try {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Error fetching all products:', error)
      return []
    }

    return data || []
  } catch (error) {
    console.error('Error in getAllProducts:', error)
    return []
  }
}

// Get products by category for customers
export const getProductsByCategory = async (category: string): Promise<Product[]> => {
  try {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('category', category)
      .eq('visible', true)
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Error fetching products by category:', error)
      return []
    }

    return data || []
  } catch (error) {
    console.error('Error in getProductsByCategory:', error)
    return []
  }
}

// Add new product (admin only)
export const addProduct = async (product: Omit<Product, 'id' | 'created_at' | 'updated_at'>): Promise<Product | null> => {
  try {
    const newProduct = {
      ...product,
      id: `${product.category}-${Date.now()}`,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    }

    const { data, error } = await supabase
      .from('products')
      .insert([newProduct])
      .select()
      .single()

    if (error) {
      console.error('Error adding product:', error)
      return null
    }

    return data
  } catch (error) {
    console.error('Error in addProduct:', error)
    return null
  }
}

// Update product (admin only)
export const updateProduct = async (id: string, updates: Partial<Product>): Promise<Product | null> => {
  try {
    const { data, error } = await supabase
      .from('products')
      .update({
        ...updates,
        updated_at: new Date().toISOString()
      })
      .eq('id', id)
      .select()
      .single()

    if (error) {
      console.error('Error updating product:', error)
      return null
    }

    return data
  } catch (error) {
    console.error('Error in updateProduct:', error)
    return null
  }
}

// Delete product (admin only)
export const deleteProduct = async (id: string): Promise<boolean> => {
  try {
    const { error } = await supabase
      .from('products')
      .delete()
      .eq('id', id)

    if (error) {
      console.error('Error deleting product:', error)
      return false
    }

    return true
  } catch (error) {
    console.error('Error in deleteProduct:', error)
    return false
  }
}

// Real-time subscription for products (for live updates)
export const subscribeToProducts = (callback: (products: Product[]) => void) => {
  const subscription = supabase
    .channel('products-changes')
    .on('postgres_changes', 
      { 
        event: '*', 
        schema: 'public', 
        table: 'products' 
      }, 
      async () => {
        // Fetch updated products when any change occurs
        const products = await getProducts()
        callback(products)
      }
    )
    .subscribe()

  return subscription
}

// Upload image to Supabase Storage
export const uploadImage = async (file: File, path: string): Promise<string | null> => {
  try {
    const fileExt = file.name.split('.').pop()
    const fileName = `${Date.now()}.${fileExt}`
    const filePath = `${path}/${fileName}`

    const { error: uploadError } = await supabase.storage
      .from('product-images')
      .upload(filePath, file)

    if (uploadError) {
      console.error('Error uploading image:', uploadError)
      return null
    }

    const { data } = supabase.storage
      .from('product-images')
      .getPublicUrl(filePath)

    return data.publicUrl
  } catch (error) {
    console.error('Error in uploadImage:', error)
    return null
  }
}