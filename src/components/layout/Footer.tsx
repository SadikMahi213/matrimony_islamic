import Link from "next/link"
import { Shield, Heart, Mail } from "lucide-react"

export default function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-neutral-50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-2xl">🕌</span>
              <span className="text-lg font-bold tracking-tight text-emerald-900">
                Noor<span className="text-amber-600">Nikkah</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-neutral-500">
              A trust-based Islamic matrimony platform committed to preserving modesty,
              privacy, and the sanctity of marriage in accordance with Islamic values.
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-neutral-900">Quick Links</h4>
            <div className="flex flex-col gap-2">
              <Link href="/browse" className="text-sm text-neutral-500 transition-colors hover:text-emerald-700">
                Browse Profiles
              </Link>
              <Link href="/auth" className="text-sm text-neutral-500 transition-colors hover:text-emerald-700">
                Register
              </Link>
              <Link href="/dashboard" className="text-sm text-neutral-500 transition-colors hover:text-emerald-700">
                Dashboard
              </Link>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-neutral-900">Trust & Safety</h4>
            <div className="flex flex-col gap-2">
              <span className="flex items-center gap-2 text-sm text-neutral-500">
                <Shield className="h-4 w-4 text-emerald-600" /> Verified Profiles
              </span>
              <span className="flex items-center gap-2 text-sm text-neutral-500">
                <Heart className="h-4 w-4 text-emerald-600" /> Halal Matching
              </span>
              <span className="flex items-center gap-2 text-sm text-neutral-500">
                <Mail className="h-4 w-4 text-emerald-600" /> Privacy Protected
              </span>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-neutral-900">Contact</h4>
            <div className="flex flex-col gap-2 text-sm text-neutral-500">
              <span>support@noornikkah.com</span>
              <span>London, United Kingdom</span>
              <span className="mt-2 rounded-lg bg-emerald-50 px-3 py-1.5 text-xs text-emerald-700">
                In the name of Allah, the Most Gracious, the Most Merciful
              </span>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-neutral-200 pt-6 text-center">
          <p className="text-xs text-neutral-400">
            &copy; {new Date().getFullYear()} NoorNikkah. All rights reserved. Built with barakah.
          </p>
        </div>
      </div>
    </footer>
  )
}
