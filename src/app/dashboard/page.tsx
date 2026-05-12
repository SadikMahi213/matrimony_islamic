"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import {
  LayoutDashboard,
  User,
  Heart,
  Send,
  Inbox,
  Settings,
  LogOut,
  Bell,
  CheckCircle,
  Clock,
  XCircle,
  RefreshCw,
} from "lucide-react"
import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import StatsCard from "@/components/dashboard/StatsCard"
import { mockDashboard, mockRequests, mockProfiles } from "@/data/mockProfiles"

export default function DashboardPage() {
  const sidebarSections = [
    { icon: LayoutDashboard, label: "Dashboard", active: true },
    { icon: User, label: "My Profile" },
    { icon: Heart, label: "My Matches" },
    { icon: Send, label: "Sent Interests" },
    { icon: Inbox, label: "Received Interests" },
    { icon: Settings, label: "Settings" },
  ]

  const statusIcon = (status: string) => {
    switch (status) {
      case "pending": return <Clock className="h-4 w-4 text-amber-500" />
      case "accepted": return <CheckCircle className="h-4 w-4 text-emerald-500" />
      case "declined": return <XCircle className="h-4 w-4 text-red-500" />
      default: return null
    }
  }

  const matchedProfiles = mockProfiles.slice(0, 3)

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-neutral-50 pt-20">
        <div className="mx-auto flex max-w-7xl">
          {/* Sidebar */}
          <aside className="hidden w-64 shrink-0 border-r border-neutral-200 bg-white lg:block">
            <div className="sticky top-20 p-4">
              <div className="mb-6 flex items-center gap-3 rounded-xl bg-emerald-50 p-3">
                <Avatar className="h-10 w-10 border border-emerald-200">
                  <AvatarFallback className="bg-emerald-100 text-emerald-700 text-sm font-semibold">
                    AR
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-semibold text-neutral-900">Aisha Rahman</p>
                  <p className="text-xs text-neutral-500">aisha.r@email.com</p>
                </div>
              </div>
              <nav className="space-y-1">
                {sidebarSections.map((item) => (
                  <button
                    key={item.label}
                    className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                      item.active
                        ? "bg-emerald-50 text-emerald-700"
                        : "text-neutral-500 hover:bg-neutral-100 hover:text-neutral-700"
                    }`}
                  >
                    <item.icon className="h-4 w-4" />
                    {item.label}
                  </button>
                ))}
              </nav>
              <div className="mt-6 border-t border-neutral-200 pt-4">
                <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-neutral-500 transition-colors hover:bg-red-50 hover:text-red-600">
                  <LogOut className="h-4 w-4" /> Sign Out
                </button>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1 px-4 py-8 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl font-bold text-neutral-900">Dashboard</h1>
                  <p className="text-sm text-neutral-500">Welcome back, Aisha</p>
                </div>
                <div className="flex items-center gap-3">
                  <Button variant="ghost" size="icon" className="relative">
                    <Bell className="h-5 w-5 text-neutral-500" />
                    <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-rose-500" />
                  </Button>
                  <Link href="/profile/p1">
                    <Button variant="outline" size="sm">
                      <User className="mr-2 h-4 w-4" /> View My Profile
                    </Button>
                  </Link>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <StatsCard
                  title="Profile Completion"
                  value={`${mockDashboard.profileCompletion}%`}
                  icon={User}
                />
                <StatsCard
                  title="Matches"
                  value={mockDashboard.matchesCount}
                  icon={Heart}
                  variant="gold"
                />
                <StatsCard
                  title="Sent Interests"
                  value={mockDashboard.requestsSent}
                  icon={Send}
                />
                <StatsCard
                  title="Received"
                  value={mockDashboard.requestsReceived}
                  icon={Inbox}
                />
              </div>

              {/* Profile Completion */}
              <Card className="mt-6 border-neutral-200">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-neutral-900">Complete Your Profile</h3>
                      <p className="text-sm text-neutral-500">
                        {mockDashboard.profileCompletion}% complete — add more details to get better matches.
                      </p>
                    </div>
                    <Button variant="outline" size="sm">
                      <RefreshCw className="mr-2 h-4 w-4" /> Improve
                    </Button>
                  </div>
                  <Progress value={mockDashboard.profileCompletion} className="mt-4 h-2" />
                </CardContent>
              </Card>

              {/* Main Content Tabs */}
              <Tabs defaultValue="matches" className="mt-8">
                <TabsList>
                  <TabsTrigger value="matches" className="flex items-center gap-2">
                    <Heart className="h-4 w-4" /> Your Matches
                  </TabsTrigger>
                  <TabsTrigger value="interests" className="flex items-center gap-2">
                    <Inbox className="h-4 w-4" /> Interests
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="matches" className="mt-4">
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {matchedProfiles.map((profile, i) => (
                      <motion.div
                        key={profile.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.05 }}
                      >
                        <Card className="border-neutral-200 transition-all hover:border-emerald-200 hover:shadow-sm">
                          <CardContent className="p-5">
                            <div className="flex items-center gap-3">
                              <Avatar className="h-12 w-12 border border-emerald-100">
                                <AvatarFallback className="bg-emerald-50 text-emerald-700 text-sm font-semibold">
                                  {profile.name.split(" ").map(n => n[0]).join("")}
                                </AvatarFallback>
                              </Avatar>
                              <div>
                                <p className="font-semibold text-neutral-900">{profile.name}</p>
                                <p className="text-xs text-neutral-500">{profile.age} · {profile.location.split(",")[0]}</p>
                              </div>
                            </div>
                            <p className="mt-3 line-clamp-2 text-sm text-neutral-600">{profile.bio}</p>
                            <div className="mt-4 flex items-center gap-2">
                              <Link href={`/profile/${profile.id}`}>
                                <Button variant="outline" size="sm" className="text-xs">
                                  View Profile
                                </Button>
                              </Link>
                              <Button size="sm" className="bg-emerald-700 hover:bg-emerald-800 text-xs">
                                <Heart className="mr-1 h-3 w-3" /> Express Interest
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="interests" className="mt-4">
                  <Card className="border-neutral-200">
                    <CardContent className="p-0">
                      <div className="divide-y divide-neutral-100">
                        {mockRequests.map((req) => {
                          const profile = mockProfiles.find((p) => p.id === req.fromId)
                          return (
                            <div key={req.id} className="flex items-center justify-between p-4">
                              <div className="flex items-center gap-3">
                                <Avatar className="h-10 w-10">
                                  <AvatarFallback className="bg-neutral-100 text-neutral-600 text-xs font-semibold">
                                    {req.fromName.split(" ").map(n => n[0]).join("")}
                                  </AvatarFallback>
                                </Avatar>
                                <div>
                                  <p className="text-sm font-medium text-neutral-900">{req.fromName}</p>
                                  <p className="text-xs text-neutral-500">{req.date}</p>
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="flex items-center gap-1 text-xs text-neutral-500">
                                  {statusIcon(req.status)}
                                  {req.status.charAt(0).toUpperCase() + req.status.slice(1)}
                                </span>
                                {req.status === "pending" && profile && (
                                  <Link href={`/profile/${profile.id}`}>
                                    <Button variant="outline" size="sm" className="text-xs">
                                      View
                                    </Button>
                                  </Link>
                                )}
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </motion.div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
