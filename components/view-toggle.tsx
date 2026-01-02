"use client"

import { Button } from "@/components/ui/button"
import { List, Grid3x3 } from "lucide-react"

interface ViewToggleProps {
  viewMode: "list" | "grid"
  onViewModeChange: (mode: "list" | "grid") => void
}

export default function ViewToggle({ viewMode, onViewModeChange }: ViewToggleProps) {
  return (
    <div className="flex gap-2 bg-muted p-1 rounded-lg w-fit">
      <Button
        size="sm"
        variant={viewMode === "list" ? "default" : "ghost"}
        onClick={() => onViewModeChange("list")}
        className="flex items-center gap-2"
      >
        <List className="w-4 h-4" />
        <span className="hidden sm:inline">List</span>
      </Button>
      <Button
        size="sm"
        variant={viewMode === "grid" ? "default" : "ghost"}
        onClick={() => onViewModeChange("grid")}
        className="flex items-center gap-2"
      >
        <Grid3x3 className="w-4 h-4" />
        <span className="hidden sm:inline">Grid</span>
      </Button>
    </div>
  )
}
