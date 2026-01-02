"use client"

import { useState, useMemo, useCallback } from "react"
import type { Product } from "@/types/product"
import SearchBar from "./search-bar"
import ViewToggle from "./view-toggle"
import ProductTable from "./product-table"
import ProductGrid from "./product-grid"
import ProductForm from "./product-form"
import Pagination from "./pagination"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"

interface ProductManagerProps {
  products: Product[]
  onAddProduct: (product: Omit<Product, "id">) => void
  onUpdateProduct: (id: string, product: Omit<Product, "id">) => void
  onDeleteProduct: (id: string) => void
}

const ITEMS_PER_PAGE = 6

export default function ProductManager({
  products,
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct,
}: ProductManagerProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [viewMode, setViewMode] = useState<"list" | "grid">("list")
  const [currentPage, setCurrentPage] = useState(1)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)

  // Filter products based on search query
  const filteredProducts = useMemo(() => {
    return products.filter((product) => product.name.toLowerCase().includes(searchQuery.toLowerCase()))
  }, [products, searchQuery])

  // Calculate pagination
  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE)
  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
    return filteredProducts.slice(startIndex, startIndex + ITEMS_PER_PAGE)
  }, [filteredProducts, currentPage])

  // Reset to first page when search changes
  const handleSearchChange = useCallback((query: string) => {
    setSearchQuery(query)
    setCurrentPage(1)
  }, [])

  const handleAddProduct = (product: Omit<Product, "id">) => {
    onAddProduct(product)
    setIsFormOpen(false)
  }

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product)
    setIsFormOpen(true)
  }

  const handleUpdateProduct = (product: Omit<Product, "id">) => {
    if (editingProduct) {
      onUpdateProduct(editingProduct.id, product)
      setIsFormOpen(false)
      setEditingProduct(null)
    }
  }

  const handleDeleteProduct = (id: string) => {
    onDeleteProduct(id)
  }

  const handleCloseForm = () => {
    setIsFormOpen(false)
    setEditingProduct(null)
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Product Manager</h1>
              <p className="text-muted-foreground mt-1">Manage your product inventory</p>
            </div>
            <Button
              onClick={() => {
                setEditingProduct(null)
                setIsFormOpen(true)
              }}
              size="lg"
            >
              + Add Product
            </Button>
          </div>

          {/* Controls */}
          <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center justify-between">
            <SearchBar value={searchQuery} onChange={handleSearchChange} />
            <ViewToggle viewMode={viewMode} onViewModeChange={setViewMode} />
          </div>

          {/* Results info */}
          <p className="text-sm text-muted-foreground mt-4">
            Showing {paginatedProducts.length} of {filteredProducts.length} products
          </p>
        </div>

        {/* Product Display */}
        <div className="mb-8">
          {paginatedProducts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground mb-4">No products found</p>
              <Button variant="outline" onClick={() => setIsFormOpen(true)}>
                Create your first product
              </Button>
            </div>
          ) : viewMode === "list" ? (
            <ProductTable products={paginatedProducts} onEdit={handleEditProduct} onDelete={handleDeleteProduct} />
          ) : (
            <ProductGrid products={paginatedProducts} onEdit={handleEditProduct} onDelete={handleDeleteProduct} />
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
        )}
      </div>

      {/* Product Form Dialog */}
      <Dialog open={isFormOpen} onOpenChange={handleCloseForm}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingProduct ? "Edit Product" : "Add New Product"}</DialogTitle>
          </DialogHeader>
          <ProductForm
            product={editingProduct}
            onSubmit={editingProduct ? handleUpdateProduct : handleAddProduct}
            onCancel={handleCloseForm}
          />
        </DialogContent>
      </Dialog>
    </div>
  )
}
