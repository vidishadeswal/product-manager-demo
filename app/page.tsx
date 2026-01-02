"use client"

import { useState, useEffect, useCallback } from "react"
import ProductManager from "@/components/product-manager"
import type { Product } from "@/types/product"

// Sample data with products
const SAMPLE_PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Wireless Headphones",
    price: 89.99,
    category: "Electronics",
    stock: 45,
    description: "High-quality noise-cancelling wireless headphones with 30-hour battery life",
  },
  {
    id: "2",
    name: "USB-C Cable",
    price: 12.99,
    category: "Accessories",
    stock: 120,
    description: "Durable 2-meter USB-C charging and data cable",
  },
  {
    id: "3",
    name: "Mechanical Keyboard",
    price: 129.99,
    category: "Electronics",
    stock: 32,
    description: "RGB mechanical keyboard with custom switches and programmable keys",
  },
  {
    id: "4",
    name: "Phone Case",
    price: 24.99,
    category: "Accessories",
    stock: 75,
    description: "Protective phone case with shock absorption and premium materials",
  },
  {
    id: "5",
    name: "Webcam HD",
    price: 79.99,
    category: "Electronics",
    stock: 28,
    description: "1080p HD webcam with auto-focus and built-in microphone",
  },
  {
    id: "6",
    name: "Screen Protector",
    price: 9.99,
    category: "Accessories",
    stock: 200,
    description: "Tempered glass screen protector for smartphones",
  },
  {
    id: "7",
    name: "Laptop Stand",
    price: 39.99,
    category: "Accessories",
    stock: 55,
    description: "Adjustable aluminum laptop stand for better ergonomics",
  },
  {
    id: "8",
    name: "Portable SSD",
    price: 149.99,
    category: "Electronics",
    stock: 18,
    description: "1TB portable SSD with fast USB 3.1 transfer speeds",
  },
]

export default function Home() {
  const [products, setProducts] = useState<Product[]>([])

  // Initialize with sample products on mount
  useEffect(() => {
    setProducts(SAMPLE_PRODUCTS)
  }, [])

  const addProduct = useCallback((newProduct: Omit<Product, "id">) => {
    const id = Math.random().toString(36).substr(2, 9)
    const product: Product = { ...newProduct, id }
    setProducts((prev) => [product, ...prev])
  }, [])

  const updateProduct = useCallback((id: string, updatedProduct: Omit<Product, "id">) => {
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...updatedProduct, id } : p)))
  }, [])

  const deleteProduct = useCallback((id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id))
  }, [])

  return (
    <main className="min-h-screen bg-background">
      <ProductManager
        products={products}
        onAddProduct={addProduct}
        onUpdateProduct={updateProduct}
        onDeleteProduct={deleteProduct}
      />
    </main>
  )
}
