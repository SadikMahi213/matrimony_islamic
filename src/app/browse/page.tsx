"use client"

import { useState, useMemo } from "react"
import { motion } from "framer-motion"
import { Search, Users } from "lucide-react"
import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"
import ProfileCard from "@/components/profiles/ProfileCard"
import FilterSidebar from "@/components/profiles/FilterSidebar"
import type { FilterValues } from "@/components/profiles/FilterSidebar"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { mockProfiles } from "@/data/mockProfiles"

export default function BrowsePage() {
  const [filters, setFilters] = useState<FilterValues>({
    gender: "",
    minAge: "",
    maxAge: "",
    location: "",
    education: "",
    religiosity: "",
    search: "",
  })

  const filteredProfiles = useMemo(() => {
    return mockProfiles.filter((profile) => {
      if (filters.search) {
        const q = filters.search.toLowerCase()
        if (
          !profile.name.toLowerCase().includes(q) &&
          !profile.location.toLowerCase().includes(q) &&
          !profile.occupation.toLowerCase().includes(q)
        )
          return false
      }
      if (filters.gender && filters.gender !== "any" && profile.gender !== filters.gender) return false
      if (filters.minAge && profile.age < parseInt(filters.minAge)) return false
      if (filters.maxAge && profile.age > parseInt(filters.maxAge)) return false
      if (filters.location && filters.location !== "any") {
        if (!profile.location.toLowerCase().includes(filters.location.toLowerCase())) return false
      }
      if (filters.religiosity && filters.religiosity !== "any" && profile.religiosity !== filters.religiosity)
        return false
      return true
    })
  }, [filters])

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-neutral-50 pt-24">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="flex items-center gap-3">
              <Users className="h-6 w-6 text-emerald-700" />
              <h1 className="text-2xl font-bold text-neutral-900 sm:text-3xl">Browse Profiles</h1>
              <Badge variant="default" className="ml-2">
                {filteredProfiles.length} matches
              </Badge>
            </div>
            <p className="mt-1 text-sm text-neutral-500">
              Find your compatible match using our detailed filters.
            </p>
          </motion.div>

          <div className="flex flex-col gap-6 lg:flex-row">
            <FilterSidebar filters={filters} onFilterChange={setFilters} />

            <div className="flex-1">
              <div className="mb-6 lg:hidden">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                  <Input
                    placeholder="Search profiles..."
                    value={filters.search}
                    onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                    className="pl-10"
                  />
                </div>
              </div>

              {filteredProfiles.length > 0 ? (
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {filteredProfiles.map((profile, i) => (
                    <ProfileCard key={profile.id} profile={profile} index={i} />
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-neutral-300 bg-white p-16 text-center">
                  <Users className="h-12 w-12 text-neutral-300" />
                  <h3 className="mt-4 text-lg font-semibold text-neutral-700">No profiles match your filters</h3>
                  <p className="mt-1 text-sm text-neutral-500">Try adjusting your search criteria.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
