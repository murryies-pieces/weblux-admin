import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Supabase credentials not found. Please check your .env.local file.')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type Product = {
  id: string
  name: string
  price: number
  category: 'rings' | 'necklaces' | 'bracelets' | 'earrings'
  image_url: string
  description?: string
  created_at: string
  updated_at: string
  visible: boolean
}

// Database table creation SQL - run this in your Supabase SQL editor
export const createProductsTableSQL = `
-- Create products table
CREATE TABLE IF NOT EXISTS products (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  price INTEGER NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('rings', 'necklaces', 'bracelets', 'earrings')),
  image_url TEXT NOT NULL,
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  visible BOOLEAN DEFAULT true
);

-- Create updated_at trigger
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_products_updated_at 
    BEFORE UPDATE ON products 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

-- Enable Row Level Security (RLS)
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

-- Create policies for public read access
CREATE POLICY "Allow public read access" ON products
    FOR SELECT USING (visible = true);

-- Create policies for authenticated admin access (you can customize this)
CREATE POLICY "Allow admin full access" ON products
    FOR ALL USING (true);

-- Create storage bucket for product images
INSERT INTO storage.buckets (id, name, public) 
VALUES ('product-images', 'product-images', true)
ON CONFLICT (id) DO NOTHING;

-- Create storage policy for public access
CREATE POLICY "Allow public read access on product images" ON storage.objects
    FOR SELECT USING (bucket_id = 'product-images');

CREATE POLICY "Allow authenticated upload on product images" ON storage.objects
    FOR INSERT WITH CHECK (bucket_id = 'product-images');

CREATE POLICY "Allow authenticated update on product images" ON storage.objects
    FOR UPDATE USING (bucket_id = 'product-images');

CREATE POLICY "Allow authenticated delete on product images" ON storage.objects
    FOR DELETE USING (bucket_id = 'product-images');
`;

// Database initialization - run this once to set up tables
export const initializeDatabase = async () => {
  try {
    console.log('Initializing database...')
    
    // Check if products table exists by trying to select from it
    const { data: existingProducts, error: selectError } = await supabase
      .from('products')
      .select('id')
      .limit(1)

    if (selectError && selectError.code === '42P01') {
      // Table doesn't exist
      console.log('Products table not found. Please run the SQL script in your Supabase dashboard.')
      console.log('Go to: Supabase Dashboard > SQL Editor > New Query')
      console.log('Copy and paste the SQL from createProductsTableSQL in lib/supabase.ts')
      return false
    }

    // If table exists but is empty, insert initial products
    if (!existingProducts || existingProducts.length === 0) {
      console.log('Inserting initial products...')
      await insertInitialProducts()
    }

    console.log('Database initialization complete!')
    return true
  } catch (error) {
    console.error('Database initialization error:', error)
    return false
  }
}

// Initial products data
const initialProducts = [
  // Necklaces
  { id: '2', name: 'White Clover Necklace', price: 120, category: 'necklaces', image_url: '/images/necklace-2.jpg', description: 'Elegant gold necklace with white clover pendant', visible: true },
  { id: '3', name: 'Star & Crystal Drop Necklace', price: 130, category: 'necklaces', image_url: '/images/necklace-3.jpg', description: 'Gold necklace featuring alternating stars and crystal drops', visible: true },
  { id: '4', name: 'Triple Black Stone Necklace', price: 120, category: 'necklaces', image_url: '/images/necklace-4.jpg', description: 'Gold necklace with three black stone pendants', visible: true },
  { id: '6', name: 'Layered Turquoise Necklace', price: 160, category: 'necklaces', image_url: '/images/necklace-6.jpg', description: 'Multi-layered gold chains with turquoise circle pendants', visible: true },
  { id: '7', name: 'Pearl Lariat Necklace', price: 140, category: 'necklaces', image_url: '/images/necklace-7.jpg', description: 'Adjustable gold lariat with pearl circle details', visible: true },
  { id: '8', name: 'Black Clover Chain Necklace', price: 130, category: 'necklaces', image_url: '/images/necklace-8.jpg', description: 'Gold chain necklace with black clover charms', visible: true },
  { id: '10', name: 'Satellite Chain Necklace', price: 90, category: 'necklaces', image_url: '/images/necklace-10.jpg', description: 'Gold satellite chain with beaded details', visible: true },
  { id: '11', name: 'Heart & Butterfly Necklace', price: 130, category: 'necklaces', image_url: '/images/necklace-11.jpg', description: 'Gold necklace with heart and white butterfly charms', visible: true },
  { id: '12', name: 'Multi-Chain Statement Set', price: 170, category: 'necklaces', image_url: '/images/necklace-12.jpg', description: 'Luxury collection of layered gold chains with various charms', visible: true },
  { id: '13', name: 'Delicate Star Chain Collection', price: 170, category: 'necklaces', image_url: '/images/necklace-13.jpg', description: 'Set of delicate gold chains with star and crystal details', visible: true },
  { id: '14', name: 'Four-Leaf Clover Station Necklace', price: 170, category: 'necklaces', image_url: '/images/necklace-14.jpg', description: 'Long gold chain with spaced four-leaf clover stations', visible: true },
  { id: '15', name: 'Rainbow Gemstone Necklace', price: 170, category: 'necklaces', image_url: '/images/necklace-15.jpg', description: 'Gold necklace with colorful gemstone charms in sequence', visible: true },
  
  // Bracelets
  { id: 'bracelet-1', name: 'Elegant Gold Bracelet', price: 120, category: 'bracelets', image_url: '/images/bracelet-1.jpg', description: 'Sophisticated gold bracelet with luxury finish', visible: true },
  { id: 'bracelet-2', name: 'Charm Gold Bracelet', price: 125, category: 'bracelets', image_url: '/images/bracelet-2.jpg', description: 'Gold bracelet with delicate charm details', visible: true },
  { id: 'bracelet-3', name: 'Classic Chain Bracelet', price: 110, category: 'bracelets', image_url: '/images/bracelet-3.jpg', description: 'Timeless gold chain bracelet design', visible: true },
  { id: 'bracelet-4', name: 'Minimalist Gold Bracelet', price: 110, category: 'bracelets', image_url: '/images/bracelet-4.jpg', description: 'Simple and elegant gold bracelet', visible: true },
  { id: 'bracelet-5', name: 'Statement Gold Bracelet', price: 125, category: 'bracelets', image_url: '/images/bracelet-5.jpg', description: 'Bold gold bracelet for special occasions', visible: true },
  { id: 'bracelet-6', name: 'Delicate Link Bracelet', price: 110, category: 'bracelets', image_url: '/images/bracelet-6.jpg', description: 'Fine gold link bracelet with subtle elegance', visible: true },
  { id: 'bracelet-7', name: 'Luxury Gold Bracelet', price: 120, category: 'bracelets', image_url: '/images/bracelet-7.jpg', description: 'Premium gold bracelet with sophisticated design', visible: true },

  // Earrings
  { id: 'earring-1', name: 'Classic Gold Earrings', price: 65, category: 'earrings', image_url: '/images/earring-1.jpg', description: 'Timeless gold earrings for everyday elegance', visible: true },
  { id: 'earring-2', name: 'Delicate Gold Studs', price: 65, category: 'earrings', image_url: '/images/earring-2.jpg', description: 'Simple and elegant gold stud earrings', visible: true },
  { id: 'earring-3', name: 'Statement Gold Earrings', price: 180, category: 'earrings', image_url: '/images/earring-3.jpg', description: 'Bold and luxurious gold statement earrings', visible: true },
  { id: 'earring-4', name: 'Luxury Drop Earrings', price: 180, category: 'earrings', image_url: '/images/earring-4.jpg', description: 'Elegant gold drop earrings with premium finish', visible: true },
  { id: 'earring-5', name: 'Designer Gold Earrings', price: 180, category: 'earrings', image_url: '/images/earring-5.jpg', description: 'Sophisticated designer gold earrings', visible: true },
  { id: 'earring-6', name: 'Minimalist Gold Earrings', price: 65, category: 'earrings', image_url: '/images/earring-6.jpg', description: 'Clean and modern gold earring design', visible: true },

  // Rings
  { id: 'ring-1', name: 'Classic Gold Ring', price: 110, category: 'rings', image_url: '/images/ring-1.jpg', description: 'Timeless gold ring with elegant design', visible: true },
  { id: 'ring-2', name: 'Elegant Gold Band', price: 110, category: 'rings', image_url: '/images/ring-2.jpg', description: 'Sophisticated gold band ring', visible: true },
  { id: 'ring-3', name: 'Luxury Gold Ring', price: 110, category: 'rings', image_url: '/images/ring-3.jpg', description: 'Premium gold ring with refined finish', visible: true }
]

const insertInitialProducts = async () => {
  const { error } = await supabase
    .from('products')
    .insert(initialProducts.map(product => ({
      ...product,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    })))

  if (error) {
    console.error('Error inserting initial products:', error)
  } else {
    console.log('Initial products inserted successfully')
  }
}