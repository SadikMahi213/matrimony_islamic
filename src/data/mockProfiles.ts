export interface MockProfile {
  id: string
  name: string
  age: number
  gender: "male" | "female"
  location: string
  occupation: string
  education: string
  bio: string
  religiosity: "Practicing" | "Moderate" | "Conservative"
  photo: string
  isVerified: boolean
  familyInfo: string
  interests: string[]
  height: string
  maritalStatus: "Never Married" | "Divorced" | "Widowed"
  language: string
  income: string
  createdAt: string
}

export const mockProfiles: MockProfile[] = [
  {
    id: "p1",
    name: "Aisha Rahman",
    age: 24,
    gender: "female",
    location: "Dhaka, Bangladesh",
    occupation: "Software Engineer",
    education: "BSc in Computer Science, BUET",
    bio: "A practicing Muslimah looking for a pious spouse who will be my partner in deen and dunya. I value honesty, kindness, and religious commitment above all.",
    religiosity: "Practicing",
    photo: "/placeholder.svg",
    isVerified: true,
    familyInfo: "Middle-class family, father is a businessman, mother is a homemaker. I have two younger siblings.",
    interests: ["Quran Study", "Reading", "Cooking", "Volunteering"],
    height: "5'4\"",
    maritalStatus: "Never Married",
    language: "Bengali, English, Arabic",
    income: "$30k - $45k",
    createdAt: "2026-01-15",
  },
  {
    id: "p2",
    name: "Omar Farooq",
    age: 27,
    gender: "male",
    location: "London, UK",
    occupation: "Doctor (GP)",
    education: "MBBS, University of London",
    bio: "Seeking a righteous spouse to complete half my deen. I am a practicing Muslim who prays 5 times a day and tries to follow the Sunnah.",
    religiosity: "Practicing",
    photo: "/placeholder.svg",
    isVerified: true,
    familyInfo: "Family of 5, father is a professor, mother is a teacher. Eldest of three children.",
    interests: ["Football", "Islamic Lectures", "Travel", "Photography"],
    height: "5'10\"",
    maritalStatus: "Never Married",
    language: "English, Urdu, Arabic",
    income: "$80k - $100k",
    createdAt: "2026-02-20",
  },
  {
    id: "p3",
    name: "Fatima Akhtar",
    age: 22,
    gender: "female",
    location: "Dubai, UAE",
    occupation: "Graphic Designer",
    education: "BFA in Design, Zayed University",
    bio: "Creative soul with a deep love for Islam. I'm looking for someone who balances deen and dunya well. Modesty and good character are what I value most.",
    religiosity: "Moderate",
    photo: "/placeholder.svg",
    isVerified: false,
    familyInfo: "Family of 4, father works in finance, mother is a dentist. I have one brother.",
    interests: ["Art", "Calligraphy", "Hiking", "Baking"],
    height: "5'6\"",
    maritalStatus: "Never Married",
    language: "Urdu, English, Arabic",
    income: "$35k - $50k",
    createdAt: "2026-03-05",
  },
  {
    id: "p4",
    name: "Ibrahim Malik",
    age: 29,
    gender: "male",
    location: "Mumbai, India",
    occupation: "Business Analyst",
    education: "MBA, IIM Ahmedabad",
    bio: "Professional brother seeking a compatible spouse. I am moderate in my practice and looking for someone with similar values and understanding.",
    religiosity: "Moderate",
    photo: "/placeholder.svg",
    isVerified: true,
    familyInfo: "Joint family, father is a retired judge, mother is a professor. I have two sisters, both married.",
    interests: ["Chess", "Reading", "Fitness", "Islamic History"],
    height: "5'9\"",
    maritalStatus: "Never Married",
    language: "Hindi, English, Urdu",
    income: "$50k - $70k",
    createdAt: "2026-01-28",
  },
  {
    id: "p5",
    name: "Zainab Syed",
    age: 26,
    gender: "female",
    location: "Manchester, UK",
    occupation: "Primary School Teacher",
    education: "BA in Education, University of Manchester",
    bio: "Dedicated teacher and a proud Muslimah. I believe marriage is about companionship, understanding, and growing together in faith.",
    religiosity: "Practicing",
    photo: "/placeholder.svg",
    isVerified: true,
    familyInfo: "Family of 5, father is an engineer, mother is a homemaker. Youngest of three.",
    interests: ["Teaching", "Gardening", "Quran Memorization", "Yoga"],
    height: "5'5\"",
    maritalStatus: "Never Married",
    language: "English, Gujarati, Arabic",
    income: "$35k - $45k",
    createdAt: "2026-04-12",
  },
  {
    id: "p6",
    name: "Yusuf Khan",
    age: 31,
    gender: "male",
    location: "Karachi, Pakistan",
    occupation: "Architect",
    education: "BArch, NED University",
    bio: "An architect by profession, passionate about Islamic art and design. Looking for a spouse who appreciates beauty and has a strong connection with Allah.",
    religiosity: "Conservative",
    photo: "/placeholder.svg",
    isVerified: true,
    familyInfo: "Family of 6, father is a businessman, mother is a homemaker. I have three sisters.",
    interests: ["Architecture", "Calligraphy", "Travel", "Islamic Art"],
    height: "5'11\"",
    maritalStatus: "Never Married",
    language: "Urdu, English, Sindhi",
    income: "$40k - $60k",
    createdAt: "2026-03-18",
  },
  {
    id: "p7",
    name: "Mariam Hassan",
    age: 23,
    gender: "female",
    location: "Cairo, Egypt",
    occupation: "Medical Student",
    education: "MBBS Candidate, Cairo University",
    bio: "Future doctor, current hafidha of the Quran. Seeking a spouse who will support my career and deen journey. I value ambition paired with taqwa.",
    religiosity: "Practicing",
    photo: "/placeholder.svg",
    isVerified: true,
    familyInfo: "Academic family, father is a professor of Islamic Studies, mother is a pharmacist.",
    interests: ["Quran", "Medicine", "Reading", "Calligraphy"],
    height: "5'3\"",
    maritalStatus: "Never Married",
    language: "Arabic, English, French",
    income: "Student",
    createdAt: "2026-02-14",
  },
  {
    id: "p8",
    name: "Abdullah Sheikh",
    age: 26,
    gender: "male",
    location: "Riyadh, Saudi Arabia",
    occupation: "Civil Engineer",
    education: "BSc in Civil Engineering, KFUPM",
    bio: "Engineer by profession, da'ee at heart. I'm looking for a pious wife who will help me in establishing a Muslim household based on Quran and Sunnah.",
    religiosity: "Conservative",
    photo: "/placeholder.svg",
    isVerified: true,
    familyInfo: "Saudi family of 7, father is a pilot, mother is a teacher. I have four brothers.",
    interests: ["Fitness", "Islamic Studies", "Travel", "Cricket"],
    height: "6'0\"",
    maritalStatus: "Never Married",
    language: "Arabic, English",
    income: "$55k - $75k",
    createdAt: "2026-04-01",
  },
  {
    id: "p9",
    name: "Layla Ahmed",
    age: 28,
    gender: "female",
    location: "Toronto, Canada",
    occupation: "Pharmacist",
    education: "PharmD, University of Toronto",
    bio: "Professional Muslimah seeking a partner who is ambitious, kind, and has a strong moral compass. Deen is my priority, career is a bonus.",
    religiosity: "Moderate",
    photo: "/placeholder.svg",
    isVerified: false,
    familyInfo: "Family of 4, father is a doctor, mother is a pharmacist. Only child.",
    interests: ["Fitness", "Cooking", "Travel", "Volunteering"],
    height: "5'7\"",
    maritalStatus: "Never Married",
    language: "English, Urdu, Arabic",
    income: "$70k - $90k",
    createdAt: "2026-05-01",
  },
  {
    id: "p10",
    name: "Hassan Ali",
    age: 25,
    gender: "male",
    location: "Kuala Lumpur, Malaysia",
    occupation: "UX Designer",
    education: "BSc in Computer Science, Universiti Malaya",
    bio: "Creative problem-solver looking for a life partner. I practice my deen consistently and hope to find someone who shares similar aspirations.",
    religiosity: "Moderate",
    photo: "/placeholder.svg",
    isVerified: false,
    familyInfo: "Family of 5, father is a diplomat, mother runs an NGO.",
    interests: ["Design", "Photography", "Gaming", "Martial Arts"],
    height: "5'8\"",
    maritalStatus: "Never Married",
    language: "Malay, English, Arabic",
    income: "$30k - $45k",
    createdAt: "2026-03-25",
  },
]

export interface Testimonial {
  id: string
  name: string
  role: string
  content: string
  avatar: string
  rating: number
}

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Amina & Karim",
    role: "Married June 2025",
    content: "NoorNikkah brought us together in the most beautiful way. The emphasis on privacy and family involvement made the process halal and comfortable for both our families. Jazakallahukhair!",
    avatar: "/placeholder.svg",
    rating: 5,
  },
  {
    id: "t2",
    name: "Safiya Begum",
    role: "Parent of a matched couple",
    content: "As a mother, I was very particular about finding the right match for my daughter. The verification process and detailed profiles gave us confidence. My daughter found her naseeb here.",
    avatar: "/placeholder.svg",
    rating: 5,
  },
  {
    id: "t3",
    name: "Usman & Fatima",
    role: "Engaged December 2025",
    content: "After trying several platforms, NoorNikkah felt different. The profiles are detailed, the community is serious about marriage, and the Islamic ethos is present in every feature.",
    avatar: "/placeholder.svg",
    rating: 5,
  },
]

export interface DashboardData {
  profileCompletion: number
  matchesCount: number
  requestsSent: number
  requestsReceived: number
}

export const mockDashboard: DashboardData = {
  profileCompletion: 75,
  matchesCount: 12,
  requestsSent: 5,
  requestsReceived: 8,
}

export interface AdminStats {
  totalUsers: number
  activeUsers: number
  matchesMade: number
  reportsThisMonth: number
  newUsersThisWeek: number
  premiumUsers: number
}

export const mockAdminStats: AdminStats = {
  totalUsers: 15420,
  activeUsers: 8920,
  matchesMade: 2340,
  reportsThisMonth: 45,
  newUsersThisWeek: 320,
  premiumUsers: 2890,
}

export interface AdminUser {
  id: string
  name: string
  email: string
  status: "active" | "suspended" | "pending"
  joinedAt: string
  reports: number
  isVerified: boolean
}

export const mockAdminUsers: AdminUser[] = [
  { id: "u1", name: "Aisha Rahman", email: "aisha.r@email.com", status: "active", joinedAt: "2026-01-15", reports: 0, isVerified: true },
  { id: "u2", name: "Omar Farooq", email: "omar.f@email.com", status: "active", joinedAt: "2026-02-20", reports: 1, isVerified: true },
  { id: "u3", name: "Fatima Akhtar", email: "fatima.a@email.com", status: "pending", joinedAt: "2026-03-05", reports: 0, isVerified: false },
  { id: "u4", name: "Ibrahim Malik", email: "ibrahim.m@email.com", status: "active", joinedAt: "2026-01-28", reports: 2, isVerified: true },
  { id: "u5", name: "Zainab Syed", email: "zainab.s@email.com", status: "suspended", joinedAt: "2026-04-12", reports: 5, isVerified: true },
  { id: "u6", name: "Yusuf Khan", email: "yusuf.k@email.com", status: "active", joinedAt: "2026-03-18", reports: 0, isVerified: true },
  { id: "u7", name: "Mariam Hassan", email: "mariam.h@email.com", status: "active", joinedAt: "2026-02-14", reports: 0, isVerified: true },
  { id: "u8", name: "Abdullah Sheikh", email: "abdullah.s@email.com", status: "pending", joinedAt: "2026-04-01", reports: 0, isVerified: false },
]

export interface MatchRequest {
  id: string
  fromName: string
  fromPhoto: string
  fromId: string
  status: "pending" | "accepted" | "declined"
  date: string
}

export const mockRequests: MatchRequest[] = [
  { id: "r1", fromName: "Omar Farooq", fromPhoto: "/placeholder.svg", fromId: "p2", status: "pending", date: "2026-05-10" },
  { id: "r2", fromName: "Ibrahim Malik", fromPhoto: "/placeholder.svg", fromId: "p4", status: "accepted", date: "2026-05-08" },
  { id: "r3", fromName: "Hassan Ali", fromPhoto: "/placeholder.svg", fromId: "p10", status: "pending", date: "2026-05-06" },
  { id: "r4", fromName: "Abdullah Sheikh", fromPhoto: "/placeholder.svg", fromId: "p8", status: "accepted", date: "2026-05-03" },
]
