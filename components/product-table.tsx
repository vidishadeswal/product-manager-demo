"use client"

import type { Product } from "@/types/product"
import { Button } from "@/components/ui/button"
import { Edit, Trash2 } from "lucide-react"

interface ProductTableProps {
  products: Product[]
  onEdit: (product: Product) => void
  onDelete: (id: string) => void
}

export default function ProductTable({ products, onEdit, onDelete }: ProductTableProps) {
  return (
    <div className="overflow-x-auto rounded-lg border border-border">
      <table className="w-full text-sm">
        <thead className="bg-muted border-b border-border">
          <tr>
            <th className="px-6 py-3 text-left font-semibold text-foreground">Name</th>
            <th className="px-6 py-3 text-left font-semibold text-foreground">Category</th>
            <th className="px-6 py-3 text-right font-semibold text-foreground">Price</th>
            <th className="px-6 py-3 text-right font-semibold text-foreground">Stock</th>
            <th className="px-6 py-3 text-center font-semibold text-foreground">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {products.map((product) => (
            <tr key={product.id} className="hover:bg-muted/50 transition-colors">
              <td className="px-6 py-4">
                <div>
                  <p className="font-medium text-foreground">{product.name}</p>
                  {product.description && (
                    <p className="text-xs text-muted-foreground line-clamp-1 mt-1">{product.description}</p>
                  )}
                </div>
              </td>
              <td className="px-6 py-4 text-foreground">{product.category}</td>
              <td className="px-6 py-4 text-right font-semibold text-foreground">${product.price.toFixed(2)}</td>
              <td className="px-6 py-4 text-right">
                <span
                  className={`inline-block px-2 py-1 rounded text-xs font-medium ${
                    product.stock > 0
                      ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100"
                      : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100"
                  }`}
                >
                  {product.stock} units
                </span>
              </td>
              <td className="px-6 py-4">
                <div className="flex items-center justify-center gap-2">
                  <Button size="sm" variant="outline" onClick={() => onEdit(product)}>
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => onDelete(product.id)}>
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
