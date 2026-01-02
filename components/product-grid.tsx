"use client"

import type { Product } from "@/types/product"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Edit, Trash2 } from "lucide-react"

interface ProductGridProps {
  products: Product[]
  onEdit: (product: Product) => void
  onDelete: (id: string) => void
}

export default function ProductGrid({ products, onEdit, onDelete }: ProductGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((product) => (
        <Card key={product.id} className="flex flex-col overflow-hidden hover:shadow-lg transition-shadow">
          <div className="bg-muted h-32 flex items-center justify-center">
            <div className="text-muted-foreground text-4xl">📦</div>
          </div>
          <div className="flex-1 p-4">
            <h3 className="font-semibold text-foreground text-lg mb-1 line-clamp-2">{product.name}</h3>
            <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{product.description || "No description"}</p>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded">
                {product.category}
              </span>
              <span
                className={`text-xs font-medium px-2 py-1 rounded ${
                  product.stock > 0
                    ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100"
                    : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100"
                }`}
              >
                {product.stock} in stock
              </span>
            </div>
            <p className="text-lg font-bold text-primary mb-4">${product.price.toFixed(2)}</p>
          </div>
          <div className="border-t border-border p-4 flex gap-2">
            <Button size="sm" variant="outline" className="flex-1 bg-transparent" onClick={() => onEdit(product)}>
              <Edit className="w-4 h-4 mr-2" />
              Edit
            </Button>
            <Button size="sm" variant="outline" className="flex-1 bg-transparent" onClick={() => onDelete(product.id)}>
              <Trash2 className="w-4 h-4 mr-2" />
              Delete
            </Button>
          </div>
        </Card>
      ))}
    </div>
  )
}
