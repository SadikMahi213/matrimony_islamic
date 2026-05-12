"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import { ArrowLeft, Mail, Lock, Smartphone, KeyRound, Eye, EyeOff } from "lucide-react"
import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"

export default function AuthPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [phone, setPhone] = useState("")
  const [otp, setOtp] = useState(["", "", "", ""])
  const [otpSent, setOtpSent] = useState(false)

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return
    const newOtp = [...otp]
    newOtp[index] = value
    setOtp(newOtp)
    if (value && index < 3) {
      const next = document.getElementById(`otp-${index + 1}`)
      next?.focus()
    }
  }

  return (
    <>
      <Navbar />
      <main className="flex min-h-screen items-center justify-center bg-neutral-50 pt-24">
        <div className="w-full max-w-md px-4 py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Link
              href="/"
              className="mb-6 inline-flex items-center gap-1 text-sm text-neutral-500 transition-colors hover:text-emerald-700"
            >
              <ArrowLeft className="h-4 w-4" /> Back to Home
            </Link>

            <Card className="border-neutral-200 shadow-sm">
              <CardHeader className="text-center">
                <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100">
                  <KeyRound className="h-6 w-6 text-emerald-700" />
                </div>
                <CardTitle className="text-xl">Welcome to NoorNikkah</CardTitle>
                <CardDescription>Sign in or create your account</CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="email" className="w-full">
                  <TabsList className="w-full">
                    <TabsTrigger value="email" className="flex-1">
                      <Mail className="mr-2 h-4 w-4" /> Email
                    </TabsTrigger>
                    <TabsTrigger value="phone" className="flex-1">
                      <Smartphone className="mr-2 h-4 w-4" /> Phone OTP
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="email" className="mt-6 space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="your@email.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="password">Password</Label>
                      <div className="relative">
                        <Input
                          id="password"
                          type={showPassword ? "text" : "password"}
                          placeholder="••••••••"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="pr-10"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600"
                        >
                          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                    </div>
                    <Button className="w-full bg-emerald-700 hover:bg-emerald-800">
                      <Lock className="mr-2 h-4 w-4" /> Sign In
                    </Button>

                    <div className="relative my-4">
                      <Separator />
                      <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-2 text-xs text-neutral-400">
                        or
                      </span>
                    </div>

                    <Button variant="outline" className="w-full">
                      Create New Account
                    </Button>

                    <p className="text-center text-xs text-neutral-400">
                      By continuing, you agree to our Terms of Service and Privacy Policy.
                    </p>
                  </TabsContent>

                  <TabsContent value="phone" className="mt-6 space-y-4">
                    <AnimatePresence mode="wait">
                      {!otpSent ? (
                        <motion.div
                          key="phone-input"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="space-y-4"
                        >
                          <div className="space-y-2">
                            <Label htmlFor="phone">Phone Number</Label>
                            <Input
                              id="phone"
                              type="tel"
                              placeholder="+1 (555) 000-0000"
                              value={phone}
                              onChange={(e) => setPhone(e.target.value)}
                            />
                            <p className="text-xs text-neutral-400">
                              We&apos;ll send a one-time verification code.
                            </p>
                          </div>
                          <Button
                            className="w-full"
                            onClick={() => setOtpSent(true)}
                            disabled={!phone}
                          >
                            Send OTP
                          </Button>
                        </motion.div>
                      ) : (
                        <motion.div
                          key="otp-input"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="space-y-4"
                        >
                          <div className="text-center">
                            <p className="text-sm text-neutral-600">
                              Enter the code sent to
                            </p>
                            <p className="font-medium text-neutral-900">{phone}</p>
                          </div>
                          <div className="flex justify-center gap-2">
                            {otp.map((digit, i) => (
                              <Input
                                key={i}
                                id={`otp-${i}`}
                                type="text"
                                inputMode="numeric"
                                maxLength={1}
                                value={digit}
                                onChange={(e) => handleOtpChange(i, e.target.value)}
                                className="h-14 w-14 text-center text-lg font-semibold"
                              />
                            ))}
                          </div>
                          <Button
                            className="w-full bg-emerald-700 hover:bg-emerald-800"
                            disabled={otp.some((d) => !d)}
                          >
                            Verify & Sign In
                          </Button>
                          <button
                            onClick={() => {
                              setOtpSent(false)
                              setOtp(["", "", "", ""])
                            }}
                            className="w-full text-center text-sm text-emerald-600 hover:text-emerald-700"
                          >
                            Change phone number
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <p className="text-center text-xs text-neutral-400">
                      By continuing, you agree to our Terms of Service and Privacy Policy.
                    </p>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </main>
      <Footer />
    </>
  )
}
