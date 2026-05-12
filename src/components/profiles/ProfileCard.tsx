"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { MapPin, GraduationCap, Briefcase, BadgeCheck, Heart } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import type { MockProfile } from "@/data/mockProfiles"

const religiosityColor = {
  Practicing: "green" as const,
  Moderate: "default" as const,
  Conservative: "gold" as const,
}

interface ProfileCardProps {
  profile: MockProfile
  index?: number
}

export default function ProfileCard({ profile, index = 0 }: ProfileCardProps) {
  const initials = profile.name.split(" ").map((n) => n[0]).join("")

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
    >
      <div className="group rounded-xl border border-neutral-200 bg-white p-5 shadow-sm transition-all duration-300 hover:shadow-md hover:border-emerald-200">
        <div className="flex items-start gap-4">
          <Link href={`/profile/${profile.id}`} className="shrink-0">
            <Avatar className="h-16 w-16 border-2 border-emerald-100">
              <AvatarImage src={profile.photo} alt={profile.name} />
              <AvatarFallback className="bg-emerald-50 text-emerald-700 text-sm font-semibold">
                {initials}
              </AvatarFallback>
            </Avatar>
          </Link>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <Link href={`/profile/${profile.id}`}>
                <h3 className="text-base font-semibold text-neutral-900 transition-colors hover:text-emerald-700">
                  {profile.name}
                </h3>
              </Link>
              {profile.isVerified && (
                <BadgeCheck className="h-4 w-4 text-emerald-600 shrink-0" aria-label="Verified" />
              )}
              <Badge variant={religiosityColor[profile.religiosity]} className="ml-auto shrink-0">
                {profile.religiosity}
              </Badge>
            </div>

            <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-neutral-500">
              <span className="flex items-center gap-1">
                <MapPin className="h-3 w-3" /> {profile.location}
              </span>
              <span>{profile.age} years</span>
            </div>

            <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-neutral-500">
              <span className="flex items-center gap-1">
                <GraduationCap className="h-3 w-3" /> {profile.education}
              </span>
              <span className="flex items-center gap-1">
                <Briefcase className="h-3 w-3" /> {profile.occupation}
              </span>
            </div>

            <p className="mt-2 line-clamp-2 text-sm text-neutral-600">{profile.bio}</p>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {profile.interests.slice(0, 3).map((interest) => (
                <span
                  key={interest}
                  className="inline-flex items-center rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-medium text-emerald-700"
                >
                  {interest}
                </span>
              ))}
              {profile.interests.length > 3 && (
                <span className="inline-flex items-center rounded-full bg-neutral-50 px-2 py-0.5 text-[10px] font-medium text-neutral-400">
                  +{profile.interests.length - 3}
                </span>
              )}
            </div>

            <div className="mt-4 flex items-center gap-2">
              <Link href={`/profile/${profile.id}`}>
                <Button variant="outline" size="sm" className="text-xs">
                  View Profile
                </Button>
              </Link>
              <Button variant="ghost" size="icon" className="h-8 w-8 text-neutral-400 hover:text-rose-500">
                <Heart className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
