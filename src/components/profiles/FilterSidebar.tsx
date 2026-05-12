"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { SlidersHorizontal, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"

export interface FilterValues {
  gender: string
  minAge: string
  maxAge: string
  location: string
  education: string
  religiosity: string
  search: string
}

interface FilterSidebarProps {
  filters: FilterValues
  onFilterChange: (filters: FilterValues) => void
}

export default function FilterSidebar({ filters, onFilterChange }: FilterSidebarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const updateFilter = (key: keyof FilterValues, value: string) => {
    onFilterChange({ ...filters, [key]: value })
  }

  const clearFilters = () => {
    onFilterChange({
      gender: "",
      minAge: "",
      maxAge: "",
      location: "",
      education: "",
      religiosity: "",
      search: "",
    })
  }

  const hasFilters = Object.values(filters).some((v) => v !== "")

  const filterContent = (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h3 className="flex items-center gap-2 text-sm font-semibold text-neutral-900">
          <SlidersHorizontal className="h-4 w-4" /> Filters
        </h3>
        {hasFilters && (
          <button onClick={clearFilters} className="text-xs text-emerald-600 hover:text-emerald-700">
            Clear all
          </button>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="search" className="text-xs text-neutral-500">Search</Label>
        <Input
          id="search"
          placeholder="Name, location..."
          value={filters.search}
          onChange={(e) => updateFilter("search", e.target.value)}
          className="h-9 text-sm"
        />
      </div>

      <Separator />

      <div className="space-y-2">
        <Label className="text-xs text-neutral-500">Gender</Label>
        <Select value={filters.gender} onValueChange={(v) => updateFilter("gender", v)}>
          <SelectTrigger className="h-9 text-sm">
            <SelectValue placeholder="Any" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="any">Any</SelectItem>
            <SelectItem value="male">Male</SelectItem>
            <SelectItem value="female">Female</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label className="text-xs text-neutral-500">Age Range</Label>
        <div className="flex gap-2">
          <Input
            type="number"
            placeholder="Min"
            value={filters.minAge}
            onChange={(e) => updateFilter("minAge", e.target.value)}
            className="h-9 text-sm"
          />
          <Input
            type="number"
            placeholder="Max"
            value={filters.maxAge}
            onChange={(e) => updateFilter("maxAge", e.target.value)}
            className="h-9 text-sm"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label className="text-xs text-neutral-500">Location</Label>
        <Select value={filters.location} onValueChange={(v) => updateFilter("location", v)}>
          <SelectTrigger className="h-9 text-sm">
            <SelectValue placeholder="Any" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="any">Any</SelectItem>
            <SelectItem value="Bangladesh">Bangladesh</SelectItem>
            <SelectItem value="UK">UK</SelectItem>
            <SelectItem value="UAE">UAE</SelectItem>
            <SelectItem value="India">India</SelectItem>
            <SelectItem value="Pakistan">Pakistan</SelectItem>
            <SelectItem value="Egypt">Egypt</SelectItem>
            <SelectItem value="Saudi Arabia">Saudi Arabia</SelectItem>
            <SelectItem value="Canada">Canada</SelectItem>
            <SelectItem value="Malaysia">Malaysia</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label className="text-xs text-neutral-500">Education</Label>
        <Select value={filters.education} onValueChange={(v) => updateFilter("education", v)}>
          <SelectTrigger className="h-9 text-sm">
            <SelectValue placeholder="Any" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="any">Any</SelectItem>
            <SelectItem value="high-school">High School</SelectItem>
<SelectItem value="bachelors">Bachelor&apos;s</SelectItem>
<SelectItem value="masters">Master&apos;s</SelectItem>
            <SelectItem value="phd">PhD</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label className="text-xs text-neutral-500">Deen / Religiosity</Label>
        <Select value={filters.religiosity} onValueChange={(v) => updateFilter("religiosity", v)}>
          <SelectTrigger className="h-9 text-sm">
            <SelectValue placeholder="Any" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="any">Any</SelectItem>
            <SelectItem value="Practicing">Practicing</SelectItem>
            <SelectItem value="Moderate">Moderate</SelectItem>
            <SelectItem value="Conservative">Conservative</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  )

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:block w-64 shrink-0">
        <div className="sticky top-24 rounded-xl border border-neutral-200 bg-white p-5 shadow-sm">
          {filterContent}
        </div>
      </aside>

      {/* Mobile filter button */}
      <div className="lg:hidden">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setMobileOpen(true)}
          className="w-full"
        >
          <SlidersHorizontal className="mr-2 h-4 w-4" /> Filters {hasFilters && "(Active)"}
        </Button>

        <AnimatePresence>
          {mobileOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-40 bg-black/30"
                onClick={() => setMobileOpen(false)}
              />
              <motion.div
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 200 }}
                className="fixed inset-y-0 right-0 z-50 w-80 bg-white p-6 shadow-xl"
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-semibold text-neutral-900">Filters</h2>
                  <button
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg p-1 hover:bg-neutral-100"
                    type="button"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
                {filterContent}
                <div className="mt-6">
                  <Button
                    className="w-full"
                    onClick={() => {
                      setMobileOpen(false)
                    }}
                  >
                    Apply Filters
                  </Button>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </>
  )
}
