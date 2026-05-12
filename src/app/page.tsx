"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowRight, Shield, Heart, Users, Search, MessageCircle, Sparkles, Star, CheckCircle, BookOpen } from "lucide-react"
import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { testimonials } from "@/data/mockProfiles"

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6 },
}

const stagger = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.4, staggerChildren: 0.1 },
}

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-b from-emerald-50 via-white to-white pt-20">
          <div className="pattern-overlay absolute inset-0" />
          <div className="absolute top-20 left-10 h-64 w-64 rounded-full bg-emerald-100/40 blur-3xl" />
          <div className="absolute bottom-10 right-10 h-80 w-80 rounded-full bg-amber-100/30 blur-3xl" />

          <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="mx-auto max-w-3xl"
            >
              <Badge variant="gold" className="mb-6 px-4 py-1.5 text-sm">
                <Sparkles className="mr-1.5 h-3.5 w-3.5" /> Trust-Based Islamic Matrimony
              </Badge>

              <h1 className="text-4xl font-bold tracking-tight text-neutral-900 sm:text-5xl md:text-6xl lg:text-7xl">
                Find Your Life Partner with{" "}
                <span className="gradient-text">Trust & Privacy</span>
              </h1>

              <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-neutral-600 sm:text-xl">
                A halal matchmaking platform built on Islamic values. Connect with
                serious, like-minded Muslims seeking marriage with sincerity and barakah.
              </p>

              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Link href="/browse">
                  <Button size="xl" className="w-full sm:w-auto bg-emerald-700 hover:bg-emerald-800 text-base">
                    Browse Profiles
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/auth">
                  <Button size="xl" variant="outline" className="w-full sm:w-auto text-base">
                    Create Free Account
                  </Button>
                </Link>
              </div>

              <div className="mt-12 flex items-center justify-center gap-8 text-sm text-neutral-500">
                <span className="flex items-center gap-1.5">
                  <Shield className="h-4 w-4 text-emerald-600" /> Verified Profiles
                </span>
                <span className="flex items-center gap-1.5">
                  <Heart className="h-4 w-4 text-emerald-600" /> Halal Matching
                </span>
                <span className="flex items-center gap-1.5">
                  <Users className="h-4 w-4 text-emerald-600" /> 15K+ Members
                </span>
              </div>
            </motion.div>

            {/* Preview cards */}
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
            >
              {[
                { name: "Aisha Rahman", age: 24, location: "Dhaka", tag: "Practicing" },
                { name: "Omar Farooq", age: 27, location: "London", tag: "Practicing" },
                { name: "Fatima Akhtar", age: 22, location: "Dubai", tag: "Moderate" },
              ].map((item, i) => (
                <Card key={i} className="border-emerald-100/60 bg-white/80 backdrop-blur-sm text-left">
                  <CardContent className="flex items-center gap-3 p-4">
                    <Avatar>
                      <AvatarFallback className="bg-emerald-100 text-emerald-700 text-sm font-semibold">
                        {item.name.split(" ").map(n => n[0]).join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-semibold text-neutral-900">{item.name}</p>
                      <p className="text-xs text-neutral-500">{item.age} · {item.location}</p>
                      <Badge variant="green" className="mt-1 text-[10px] px-1.5 py-0">{item.tag}</Badge>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div {...fadeUp} className="text-center">
              <h2 className="text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
                Why NoorNikkah?
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-neutral-500">
                We combine modern technology with Islamic values to create a safe,
                dignified matchmaking experience.
              </p>
            </motion.div>

            <motion.div {...stagger} className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  icon: Shield,
                  title: "Privacy First",
                  description: "Your information is protected. Share details only when you're ready. We prioritize your privacy above all.",
                  color: "bg-emerald-100 text-emerald-700",
                },
                {
                  icon: CheckCircle,
                  title: "Verified Profiles",
                  description: "Every profile is manually reviewed. No fake accounts, no catfishing. Serious members only.",
                  color: "bg-emerald-100 text-emerald-700",
                },
                {
                  icon: Heart,
                  title: "Halal Matching",
                  description: "Family involvement encouraged. Match based on deen, character, and compatibility — not just looks.",
                  color: "bg-amber-100 text-amber-700",
                },
                {
                  icon: Search,
                  title: "Smart Filters",
                  description: "Find exactly what you're looking for with detailed filters: age, location, education, and religiosity.",
                  color: "bg-emerald-100 text-emerald-700",
                },
                {
                  icon: MessageCircle,
                  title: "Respectful Communication",
                  description: "Built-in adab (etiquette) guidelines. Wali involvement options for serious discussions.",
                  color: "bg-emerald-100 text-emerald-700",
                },
                {
                  icon: Users,
                  title: "Community Trusted",
                  description: "15,000+ members across 30+ countries. Join a growing community of Muslims seeking halal marriage.",
                  color: "bg-amber-100 text-amber-700",
                },
              ].map((feature, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="group rounded-xl border border-neutral-200 bg-white p-6 transition-all hover:border-emerald-200 hover:shadow-md"
                >
                  <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-lg ${feature.color}`}>
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-neutral-900">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-500">{feature.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="bg-emerald-50/60 py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div {...fadeUp} className="text-center">
              <h2 className="text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
                How It Works
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-neutral-500">
                Finding your naseeb (soulmate) in 4 simple steps, the halal way.
              </p>
            </motion.div>

            <div className="mt-16 grid gap-8 md:grid-cols-4">
              {[
                {
                  step: "01",
                  title: "Create Profile",
                  description: "Sign up and build your profile with your biodata, preferences, and what you're looking for in a spouse.",
                  icon: BookOpen,
                },
                {
                  step: "02",
                  title: "Search & Filter",
                  description: "Browse through verified profiles using detailed filters to find compatible matches.",
                  icon: Search,
                },
                {
                  step: "03",
                  title: "Show Interest",
                  description: "Send a respectful interest signal. If accepted, connect with wali involvement options.",
                  icon: Heart,
                },
                {
                  step: "04",
                  title: "Marriage",
                  description: "Get to know each other in a halal environment with family support. The goal: a blessed nikkah.",
                  icon: Star,
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="relative text-center"
                >
                  <div className="mb-4 flex justify-center">
                    <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-sm">
                      <item.icon className="h-7 w-7 text-emerald-700" />
                      <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-amber-600 text-[10px] font-bold text-white">
                        {item.step}
                      </span>
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-neutral-900">{item.title}</h3>
                  <p className="mt-2 text-sm text-neutral-500">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div {...fadeUp} className="text-center">
              <h2 className="text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
                Success Stories
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-neutral-500">
                Read about couples who found their naseeb through NoorNikkah.
              </p>
            </motion.div>

            <div className="mt-16 grid gap-6 md:grid-cols-3">
              {testimonials.map((testimonial, i) => (
                <motion.div
                  key={testimonial.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                >
                  <Card className="h-full border-neutral-200 transition-all hover:border-emerald-200 hover:shadow-md">
                    <CardContent className="p-6">
                      <div className="mb-4 flex gap-1">
                        {Array.from({ length: testimonial.rating }).map((_, j) => (
                          <Star key={j} className="h-4 w-4 fill-amber-400 text-amber-400" />
                        ))}
                      </div>
                      <p className="text-sm leading-relaxed text-neutral-600">&ldquo;{testimonial.content}&rdquo;</p>
                      <div className="mt-6 flex items-center gap-3 border-t border-neutral-100 pt-4">
                        <Avatar className="h-10 w-10 border border-emerald-100">
                          <AvatarFallback className="bg-emerald-50 text-emerald-700 text-xs font-semibold">
                            {testimonial.name.split(" & ").map(n => n[0]).join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-semibold text-neutral-900">{testimonial.name}</p>
                          <p className="text-xs text-neutral-500">{testimonial.role}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-gradient-to-r from-emerald-800 to-emerald-900 py-24">
          <motion.div {...fadeUp} className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Start Your Journey to a Blessed Marriage
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-emerald-100">
              Join thousands of Muslim singles looking for a serious, halal relationship leading to nikkah.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link href="/auth">
                <Button size="xl" variant="gold" className="w-full sm:w-auto text-base">
                  Create Free Account
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/browse">
                <Button size="xl" variant="outline" className="w-full sm:w-auto border-emerald-400 text-emerald-100 hover:bg-emerald-700 text-base">
                  Browse Profiles
                </Button>
              </Link>
            </div>
          </motion.div>
        </section>
      </main>

      <Footer />
    </>
  )
}
