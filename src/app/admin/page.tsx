"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  LayoutDashboard,
  Users,
  Flag,
  BarChart3,
  Settings,
  LogOut,
  Shield,
  Search,
  CheckCircle,
  XCircle,
  AlertTriangle,
  MoreHorizontal,
  TrendingUp,
  UserCheck,
  UserPlus,
  DollarSign,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import StatsCard from "@/components/dashboard/StatsCard"
import { mockAdminStats, mockAdminUsers } from "@/data/mockProfiles"

export default function AdminDashboard() {
  const [searchQuery, setSearchQuery] = useState("")

  const filteredUsers = mockAdminUsers.filter((u) =>
    u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.email.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const statusBadge = (status: string) => {
    switch (status) {
      case "active": return <Badge variant="default" className="bg-emerald-100 text-emerald-800 border-0">Active</Badge>
      case "suspended": return <Badge variant="destructive" className="border-0">Suspended</Badge>
      case "pending": return <Badge variant="secondary" className="border-0">Pending</Badge>
      default: return null
    }
  }

  return (
    <div className="flex min-h-screen bg-neutral-50">
      {/* Sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-neutral-200 bg-white lg:block">
        <div className="sticky top-0 p-4">
          <div className="mb-8 flex items-center gap-2 px-3">
            <span className="text-xl">🕌</span>
            <span className="text-base font-bold tracking-tight text-emerald-900">
              Noor<span className="text-amber-600">Nikkah</span>
            </span>
            <Badge variant="gold" className="ml-auto text-[10px]">Admin</Badge>
          </div>

          <nav className="space-y-1">
            {[
              { icon: LayoutDashboard, label: "Dashboard", active: true },
              { icon: Users, label: "Users" },
              { icon: Flag, label: "Reports" },
              { icon: BarChart3, label: "Analytics" },
              { icon: Settings, label: "Settings" },
            ].map((item) => (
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

      {/* Main */}
      <div className="flex-1">
        <header className="sticky top-0 border-b border-neutral-200 bg-white">
          <div className="flex items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
            <div>
              <h1 className="text-xl font-bold text-neutral-900">Admin Dashboard</h1>
              <p className="text-sm text-neutral-500">Monitor and manage your platform</p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm">
                <Shield className="mr-2 h-4 w-4" /> Moderator Tools
              </Button>
              <Avatar className="h-8 w-8 border border-neutral-200">
                <AvatarFallback className="bg-emerald-100 text-emerald-700 text-xs font-semibold">AD</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </header>

        <div className="px-4 py-8 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            {/* Analytics Cards */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <StatsCard title="Total Users" value={mockAdminStats.totalUsers.toLocaleString()} icon={Users} trend="up" trendValue="12%" />
              <StatsCard title="Active Users" value={mockAdminStats.activeUsers.toLocaleString()} icon={UserCheck} trend="up" trendValue="8%" />
              <StatsCard title="Matches Made" value={mockAdminStats.matchesMade.toLocaleString()} icon={TrendingUp} variant="gold" trend="up" trendValue="15%" />
              <StatsCard title="Premium Users" value={mockAdminStats.premiumUsers.toLocaleString()} icon={DollarSign} trend="up" trendValue="5%" />
            </div>

            {/* Secondary Stats */}
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <StatsCard title="New Users This Week" value={mockAdminStats.newUsersThisWeek} icon={UserPlus} className="bg-white" />
              <StatsCard title="Reports This Month" value={mockAdminStats.reportsThisMonth} icon={AlertTriangle} className="border-amber-200 bg-amber-50/30" />
            </div>

            {/* Users Table */}
            <Card className="mt-8 border-neutral-200">
              <CardHeader className="flex flex-row items-center justify-between pb-4">
                <CardTitle className="text-lg">Users Management</CardTitle>
                <div className="relative w-64">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                  <Input
                    placeholder="Search users..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 h-9"
                  />
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-neutral-100 text-left text-xs font-medium uppercase text-neutral-500">
                        <th className="px-6 py-3">User</th>
                        <th className="px-6 py-3">Status</th>
                        <th className="px-6 py-3">Joined</th>
                        <th className="px-6 py-3">Reports</th>
                        <th className="px-6 py-3">Verified</th>
                        <th className="px-6 py-3"></th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-100">
                      {filteredUsers.map((user) => (
                        <tr key={user.id} className="transition-colors hover:bg-neutral-50">
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <Avatar className="h-8 w-8">
                                <AvatarFallback className="bg-neutral-100 text-neutral-600 text-xs font-semibold">
                                  {user.name.split(" ").map(n => n[0]).join("")}
                                </AvatarFallback>
                              </Avatar>
                              <div>
                                <p className="font-medium text-neutral-900">{user.name}</p>
                                <p className="text-xs text-neutral-500">{user.email}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">{statusBadge(user.status)}</td>
                          <td className="px-6 py-4 text-neutral-500">{user.joinedAt}</td>
                          <td className="px-6 py-4">
                            <span className={`text-sm font-medium ${user.reports > 0 ? "text-rose-600" : "text-neutral-500"}`}>
                              {user.reports}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            {user.isVerified ? (
                              <CheckCircle className="h-4 w-4 text-emerald-600" />
                            ) : (
                              <XCircle className="h-4 w-4 text-neutral-300" />
                            )}
                          </td>
                          <td className="px-6 py-4">
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <MoreHorizontal className="h-4 w-4 text-neutral-400" />
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
