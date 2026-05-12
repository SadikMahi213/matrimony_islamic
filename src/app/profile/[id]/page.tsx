"use client"

import { use } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import {
  ArrowLeft,
  MapPin,
  BadgeCheck,
  Briefcase,
  GraduationCap,
  Heart,
  Globe,
  Ruler,
  Users,
  DollarSign,
  Shield,
  Send,
  BookOpen,
} from "lucide-react"
import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { mockProfiles } from "@/data/mockProfiles"

export default function ProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const profile = mockProfiles.find((p) => p.id === id)

  if (!profile) {
    return (
      <>
        <Navbar />
        <main className="flex min-h-screen items-center justify-center pt-20">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-neutral-900">Profile not found</h1>
            <Link href="/browse">
              <Button variant="link" className="mt-2">
                Back to Browse
              </Button>
            </Link>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  const initials = profile.name.split(" ").map((n) => n[0]).join("")

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-neutral-50 pt-24">
        <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
          <Link
            href="/browse"
            className="mb-6 inline-flex items-center gap-1 text-sm text-neutral-500 transition-colors hover:text-emerald-700"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Browse
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Profile Header */}
            <Card className="overflow-hidden border-neutral-200">
              <div className="bg-gradient-to-r from-emerald-700 to-emerald-600 p-6 sm:p-8">
                <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-6">
                  <Avatar className="h-24 w-24 border-4 border-white/80 sm:h-28 sm:w-28">
                    <AvatarImage src={profile.photo} alt={profile.name} />
                    <AvatarFallback className="bg-white text-emerald-700 text-2xl font-bold">
                      {initials}
                    </AvatarFallback>
                  </Avatar>
                  <div className="text-center sm:text-left">
                    <div className="flex items-center gap-2">
                      <h1 className="text-2xl font-bold text-white sm:text-3xl">{profile.name}</h1>
                      {profile.isVerified && (
                        <BadgeCheck className="h-5 w-5 text-amber-300" />
                      )}
                    </div>
                    <p className="mt-1 flex items-center justify-center gap-1 text-emerald-100 sm:justify-start">
                      <MapPin className="h-4 w-4" /> {profile.location} · {profile.age} years
                    </p>
                    <div className="mt-3 flex flex-wrap justify-center gap-2 sm:justify-start">
                      <Badge variant="gold">{profile.religiosity}</Badge>
                      <Badge variant="secondary">{profile.maritalStatus}</Badge>
                      {profile.isVerified && (
                        <Badge variant="default">
                          <BadgeCheck className="mr-1 h-3 w-3" /> Verified
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <CardContent className="p-6 sm:p-8">
                {/* Action Buttons */}
                <div className="mb-8 flex flex-wrap gap-3">
                  <Button className="bg-emerald-700 hover:bg-emerald-800">
                    <Heart className="mr-2 h-4 w-4" /> Express Interest
                  </Button>
                  <Button variant="outline">
                    <Send className="mr-2 h-4 w-4" /> Send Message
                  </Button>
                  <Button variant="ghost" className="text-neutral-500">
                    <Shield className="mr-2 h-4 w-4" /> Report
                  </Button>
                </div>

                <Separator className="mb-8" />

                {/* Bio */}
                <div className="mb-8">
                  <h2 className="text-lg font-semibold text-neutral-900">About Me</h2>
                  <p className="mt-2 leading-relaxed text-neutral-600">{profile.bio}</p>
                </div>

                <Separator className="mb-8" />

                {/* Structured Biodata */}
                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="space-y-4">
                    <h3 className="text-sm font-semibold text-neutral-900 uppercase tracking-wider">
                      Personal Details
                    </h3>
                    <InfoRow icon={Ruler} label="Height" value={profile.height} />
                    <InfoRow icon={Globe} label="Language" value={profile.language} />
                    <InfoRow icon={MapPin} label="Location" value={profile.location} />
                    <InfoRow icon={Users} label="Marital Status" value={profile.maritalStatus} />
                  </div>
                  <div className="space-y-4">
                    <h3 className="text-sm font-semibold text-neutral-900 uppercase tracking-wider">
                      Professional & Education
                    </h3>
                    <InfoRow icon={Briefcase} label="Occupation" value={profile.occupation} />
                    <InfoRow icon={GraduationCap} label="Education" value={profile.education} />
                    <InfoRow icon={DollarSign} label="Income" value={profile.income} />
                    <InfoRow icon={BookOpen} label="Religiosity" value={profile.religiosity} />
                  </div>
                </div>

                <Separator className="my-8" />

                {/* Family Info */}
                <div className="mb-8">
                  <h2 className="text-lg font-semibold text-neutral-900">Family Background</h2>
                  <p className="mt-2 leading-relaxed text-neutral-600">{profile.familyInfo}</p>
                </div>

                <Separator className="mb-8" />

                {/* Interests */}
                <div>
                  <h2 className="text-lg font-semibold text-neutral-900">Interests</h2>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {profile.interests.map((interest) => (
                      <Badge key={interest} variant="secondary" className="px-3 py-1.5 text-sm">
                        {interest}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Privacy Badge */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-6 rounded-lg border border-amber-200 bg-amber-50 p-4 text-center"
            >
              <Shield className="mx-auto h-5 w-5 text-amber-600" />
              <p className="mt-1 text-sm text-amber-800">
                Your privacy is protected. Profile details are only shared with mutual interests.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </>
  )
}

function InfoRow({ icon: Icon, label, value }: { icon: React.ComponentType<{ className?: string }>; label: string; value: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50">
        <Icon className="h-4 w-4 text-emerald-700" />
      </div>
      <div>
        <p className="text-xs text-neutral-500">{label}</p>
        <p className="text-sm font-medium text-neutral-900">{value}</p>
      </div>
    </div>
  )
}
