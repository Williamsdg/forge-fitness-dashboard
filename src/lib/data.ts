// ============================================================
// Forge Fitness — Fake Data for Dashboard Demo
// ============================================================

export type MembershipTier = "Basic" | "Premium" | "Elite" | "Day Pass";
export type MemberStatus = "Active" | "Frozen" | "Past Due" | "Cancelled";
export type TrainerSpecialty = "Strength" | "HIIT" | "Yoga" | "CrossFit" | "Boxing" | "Nutrition" | "Rehab" | "Pilates";
export type SessionStatus = "Scheduled" | "Completed" | "Cancelled" | "No Show";
export type PaymentStatus = "Paid" | "Pending" | "Failed" | "Refunded";
export type ClassType = "HIIT" | "Yoga" | "Spin" | "Boxing" | "CrossFit" | "Pilates" | "Zumba" | "Strength";

export interface Member {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  tier: MembershipTier;
  status: MemberStatus;
  joinDate: string;
  monthlyRate: number;
  lastCheckIn: string;
  checkInsThisMonth: number;
  trainer?: string;
  notes: string;
}

export interface Trainer {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  specialties: TrainerSpecialty[];
  rating: number;
  clients: number;
  hourlyRate: number;
  monthlyEarnings: number;
  availability: string;
  bio: string;
  status: "Available" | "In Session" | "Off Today";
}

export interface Session {
  id: string;
  member: string;
  trainer: string;
  type: string;
  date: string;
  time: string;
  duration: string;
  status: SessionStatus;
  cost: number;
  notes: string;
}

export interface GymClass {
  id: string;
  name: string;
  type: ClassType;
  instructor: string;
  day: string;
  time: string;
  duration: string;
  capacity: number;
  enrolled: number;
  room: string;
}

export interface Payment {
  id: string;
  member: string;
  type: "Membership" | "Personal Training" | "Class Pack" | "Day Pass" | "Merchandise" | "Supplement";
  amount: number;
  date: string;
  method: string;
  status: PaymentStatus;
  description: string;
}

export interface PayrollEntry {
  id: string;
  staff: string;
  role: string;
  period: string;
  basePay: number;
  commissions: number;
  total: number;
  status: "Paid" | "Pending" | "Processing";
}

export interface StaffMember {
  id: string;
  name: string;
  role: string;
  department: string;
  phone: string;
  email: string;
  avatar: string;
  status: "Active" | "Off Today";
  hireDate: string;
}

// ---- Members ----
export const members: Member[] = [
  { id: "M001", name: "Jordan Blake", email: "jordan.b@email.com", phone: "(334) 555-0201", avatar: "JB", tier: "Elite", status: "Active", joinDate: "Jan 2024", monthlyRate: 89, lastCheckIn: "Today 7:15 AM", checkInsThisMonth: 18, trainer: "Marcus Cole", notes: "Training for marathon, prefers morning sessions" },
  { id: "M002", name: "Taylor Chen", email: "taylor.c@email.com", phone: "(334) 555-0202", avatar: "TC", tier: "Premium", status: "Active", joinDate: "Mar 2024", monthlyRate: 59, lastCheckIn: "Today 6:30 AM", checkInsThisMonth: 22, trainer: "Ava Rodriguez", notes: "CrossFit enthusiast, competes locally" },
  { id: "M003", name: "Morgan Davis", email: "morgan.d@email.com", phone: "(334) 555-0203", avatar: "MD", tier: "Elite", status: "Active", joinDate: "Nov 2023", monthlyRate: 89, lastCheckIn: "Yesterday", checkInsThisMonth: 14, trainer: "Marcus Cole", notes: "Recovering from knee surgery, modified exercises" },
  { id: "M004", name: "Riley Foster", email: "riley.f@email.com", phone: "(334) 555-0204", avatar: "RF", tier: "Basic", status: "Active", joinDate: "Jun 2025", monthlyRate: 29, lastCheckIn: "Today 12:00 PM", checkInsThisMonth: 8, notes: "New member, exploring classes" },
  { id: "M005", name: "Casey Garcia", email: "casey.g@email.com", phone: "(334) 555-0205", avatar: "CG", tier: "Premium", status: "Past Due", joinDate: "Aug 2024", monthlyRate: 59, lastCheckIn: "5 days ago", checkInsThisMonth: 3, notes: "Payment failed — card expired" },
  { id: "M006", name: "Alex Harper", email: "alex.h@email.com", phone: "(334) 555-0206", avatar: "AH", tier: "Elite", status: "Active", joinDate: "Feb 2024", monthlyRate: 89, lastCheckIn: "Today 5:45 AM", checkInsThisMonth: 24, trainer: "Ava Rodriguez", notes: "5 AM regular, very dedicated" },
  { id: "M007", name: "Sam Ingram", email: "sam.i@email.com", phone: "(334) 555-0207", avatar: "SI", tier: "Basic", status: "Frozen", joinDate: "Apr 2025", monthlyRate: 0, lastCheckIn: "3 weeks ago", checkInsThisMonth: 0, notes: "Froze membership — traveling until May" },
  { id: "M008", name: "Drew Jackson", email: "drew.j@email.com", phone: "(334) 555-0208", avatar: "DJ", tier: "Premium", status: "Active", joinDate: "Sep 2024", monthlyRate: 59, lastCheckIn: "Today 8:00 AM", checkInsThisMonth: 16, trainer: "Kai Nakamura", notes: "Boxing focus, wants to compete" },
  { id: "M009", name: "Quinn Kelly", email: "quinn.k@email.com", phone: "(334) 555-0209", avatar: "QK", tier: "Elite", status: "Active", joinDate: "Dec 2023", monthlyRate: 89, lastCheckIn: "Today 6:00 AM", checkInsThisMonth: 20, trainer: "Sophie Laurent", notes: "Yoga + strength combo program" },
  { id: "M010", name: "Avery Lewis", email: "avery.l@email.com", phone: "(334) 555-0210", avatar: "AL", tier: "Basic", status: "Active", joinDate: "Jan 2026", monthlyRate: 29, lastCheckIn: "Yesterday", checkInsThisMonth: 10, notes: "Student discount applied" },
  { id: "M011", name: "Jamie Martin", email: "jamie.m@email.com", phone: "(334) 555-0211", avatar: "JM", tier: "Premium", status: "Active", joinDate: "Jul 2024", monthlyRate: 59, lastCheckIn: "2 days ago", checkInsThisMonth: 12, notes: "Interested in adding PT sessions" },
  { id: "M012", name: "Skyler Nash", email: "skyler.n@email.com", phone: "(334) 555-0212", avatar: "SN", tier: "Day Pass", status: "Active", joinDate: "Apr 2026", monthlyRate: 0, lastCheckIn: "Today 10:30 AM", checkInsThisMonth: 1, notes: "Walk-in, considering membership" },
  { id: "M013", name: "Dakota Palmer", email: "dakota.p@email.com", phone: "(334) 555-0213", avatar: "DP", tier: "Elite", status: "Active", joinDate: "May 2024", monthlyRate: 89, lastCheckIn: "Today 7:00 AM", checkInsThisMonth: 19, trainer: "Kai Nakamura", notes: "Powerlifting program" },
  { id: "M014", name: "Reese Quinn", email: "reese.q@email.com", phone: "(334) 555-0214", avatar: "RQ", tier: "Premium", status: "Cancelled", joinDate: "Oct 2024", monthlyRate: 0, lastCheckIn: "Mar 15", checkInsThisMonth: 0, notes: "Cancelled — moved out of area" },
  { id: "M015", name: "Logan Reed", email: "logan.r@email.com", phone: "(334) 555-0215", avatar: "LR", tier: "Basic", status: "Active", joinDate: "Feb 2026", monthlyRate: 29, lastCheckIn: "Today 11:00 AM", checkInsThisMonth: 6, notes: "" },
];

// ---- Trainers ----
export const trainers: Trainer[] = [
  { id: "T001", name: "Marcus Cole", email: "marcus@forgefitness.com", phone: "(334) 555-0301", avatar: "MC", specialties: ["Strength", "HIIT", "Nutrition"], rating: 4.9, clients: 12, hourlyRate: 75, monthlyEarnings: 6800, availability: "Mon-Fri 6AM-2PM", bio: "NASM-CPT, 8 years experience. Former college athlete. Specializes in strength and body transformation.", status: "In Session" },
  { id: "T002", name: "Ava Rodriguez", email: "ava@forgefitness.com", phone: "(334) 555-0302", avatar: "AR", specialties: ["CrossFit", "HIIT", "Strength"], rating: 4.8, clients: 10, hourlyRate: 70, monthlyEarnings: 5900, availability: "Mon-Sat 5AM-1PM", bio: "CrossFit L2 Trainer, competitive athlete. Builds programs for all levels.", status: "Available" },
  { id: "T003", name: "Kai Nakamura", email: "kai@forgefitness.com", phone: "(334) 555-0303", avatar: "KN", specialties: ["Boxing", "HIIT", "Strength"], rating: 4.7, clients: 8, hourlyRate: 65, monthlyEarnings: 4400, availability: "Mon-Fri 10AM-7PM", bio: "Amateur boxing champion. Combines combat training with functional fitness.", status: "Available" },
  { id: "T004", name: "Sophie Laurent", email: "sophie@forgefitness.com", phone: "(334) 555-0304", avatar: "SL", specialties: ["Yoga", "Pilates", "Rehab"], rating: 4.9, clients: 15, hourlyRate: 60, monthlyEarnings: 5200, availability: "Mon-Sat 7AM-3PM", bio: "RYT-500, certified Pilates instructor. Focus on mobility, recovery, and mind-body connection.", status: "In Session" },
  { id: "T005", name: "Derek Stone", email: "derek@forgefitness.com", phone: "(334) 555-0305", avatar: "DS", specialties: ["Strength", "CrossFit", "Nutrition"], rating: 4.6, clients: 6, hourlyRate: 65, monthlyEarnings: 3200, availability: "Tue-Sat 12PM-8PM", bio: "CSCS certified. Powerlifting coach with 5 years experience. Competition prep specialist.", status: "Off Today" },
];

// ---- Sessions ----
export const sessions: Session[] = [
  { id: "S001", member: "Jordan Blake", trainer: "Marcus Cole", type: "Strength Training", date: "Today", time: "7:00 AM", duration: "60 min", status: "Completed", cost: 75, notes: "Deadlift PR — 315lbs" },
  { id: "S002", member: "Morgan Davis", trainer: "Marcus Cole", type: "Rehab + Strength", date: "Today", time: "8:30 AM", duration: "45 min", status: "Completed", cost: 56, notes: "Knee feeling good, increased weight" },
  { id: "S003", member: "Taylor Chen", trainer: "Ava Rodriguez", type: "CrossFit WOD", date: "Today", time: "6:00 AM", duration: "60 min", status: "Completed", cost: 70, notes: "" },
  { id: "S004", member: "Alex Harper", trainer: "Ava Rodriguez", type: "HIIT Circuit", date: "Today", time: "10:00 AM", duration: "45 min", status: "Scheduled", cost: 52, notes: "" },
  { id: "S005", member: "Drew Jackson", trainer: "Kai Nakamura", type: "Boxing Fundamentals", date: "Today", time: "11:00 AM", duration: "60 min", status: "Scheduled", cost: 65, notes: "Working on jab-cross combo" },
  { id: "S006", member: "Quinn Kelly", trainer: "Sophie Laurent", type: "Yoga + Strength", date: "Today", time: "9:00 AM", duration: "60 min", status: "Completed", cost: 60, notes: "" },
  { id: "S007", member: "Dakota Palmer", trainer: "Kai Nakamura", type: "Strength Training", date: "Today", time: "2:00 PM", duration: "60 min", status: "Scheduled", cost: 65, notes: "Squat day — going for 405" },
  { id: "S008", member: "Jordan Blake", trainer: "Marcus Cole", type: "Cardio + Core", date: "Tomorrow", time: "7:00 AM", duration: "45 min", status: "Scheduled", cost: 56, notes: "" },
  { id: "S009", member: "Casey Garcia", trainer: "Ava Rodriguez", type: "HIIT", date: "Tomorrow", time: "8:00 AM", duration: "45 min", status: "Scheduled", cost: 52, notes: "First session back" },
  { id: "S010", member: "Alex Harper", trainer: "Ava Rodriguez", type: "CrossFit", date: "Apr 7", time: "6:00 AM", duration: "60 min", status: "Cancelled", cost: 0, notes: "Member cancelled — sick" },
  { id: "S011", member: "Jamie Martin", trainer: "Marcus Cole", type: "Intro Assessment", date: "Tomorrow", time: "10:00 AM", duration: "30 min", status: "Scheduled", cost: 0, notes: "Free consultation for new PT client" },
];

// ---- Classes ----
export const gymClasses: GymClass[] = [
  { id: "CL01", name: "Morning Burn HIIT", type: "HIIT", instructor: "Ava Rodriguez", day: "Mon/Wed/Fri", time: "6:00 AM", duration: "45 min", capacity: 20, enrolled: 18, room: "Studio A" },
  { id: "CL02", name: "Power Yoga Flow", type: "Yoga", instructor: "Sophie Laurent", day: "Mon/Wed/Fri", time: "7:00 AM", duration: "60 min", capacity: 25, enrolled: 22, room: "Studio B" },
  { id: "CL03", name: "Spin & Shred", type: "Spin", instructor: "Marcus Cole", day: "Tue/Thu", time: "6:00 AM", duration: "45 min", capacity: 30, enrolled: 28, room: "Spin Room" },
  { id: "CL04", name: "Boxing Bootcamp", type: "Boxing", instructor: "Kai Nakamura", day: "Tue/Thu/Sat", time: "10:00 AM", duration: "60 min", capacity: 15, enrolled: 14, room: "Boxing Ring" },
  { id: "CL05", name: "CrossFit WOD", type: "CrossFit", instructor: "Ava Rodriguez", day: "Mon-Fri", time: "5:00 PM", duration: "60 min", capacity: 20, enrolled: 19, room: "CrossFit Zone" },
  { id: "CL06", name: "Pilates Core", type: "Pilates", instructor: "Sophie Laurent", day: "Tue/Thu", time: "9:00 AM", duration: "45 min", capacity: 15, enrolled: 11, room: "Studio B" },
  { id: "CL07", name: "Zumba Party", type: "Zumba", instructor: "Guest DJ", day: "Sat", time: "10:00 AM", duration: "60 min", capacity: 30, enrolled: 24, room: "Studio A" },
  { id: "CL08", name: "Strength Foundations", type: "Strength", instructor: "Derek Stone", day: "Mon/Wed", time: "12:00 PM", duration: "60 min", capacity: 12, enrolled: 8, room: "Weight Floor" },
  { id: "CL09", name: "Evening Yoga Chill", type: "Yoga", instructor: "Sophie Laurent", day: "Mon/Wed", time: "7:00 PM", duration: "60 min", capacity: 25, enrolled: 16, room: "Studio B" },
  { id: "CL10", name: "Saturday Sweat", type: "HIIT", instructor: "Marcus Cole", day: "Sat", time: "8:00 AM", duration: "45 min", capacity: 25, enrolled: 23, room: "Studio A" },
];

// ---- Payments ----
export const payments: Payment[] = [
  { id: "PAY-0501", member: "Jordan Blake", type: "Personal Training", amount: 300, date: "Apr 9", method: "Visa •••• 4242", status: "Paid", description: "4x sessions w/ Marcus Cole" },
  { id: "PAY-0500", member: "Taylor Chen", type: "Membership", amount: 59, date: "Apr 8", method: "Mastercard •••• 8888", status: "Paid", description: "Premium — April" },
  { id: "PAY-0499", member: "Casey Garcia", type: "Membership", amount: 59, date: "Apr 5", method: "Visa •••• 1234", status: "Failed", description: "Premium — April (card declined)" },
  { id: "PAY-0498", member: "Alex Harper", type: "Personal Training", amount: 420, date: "Apr 5", method: "Amex •••• 9999", status: "Paid", description: "6x sessions w/ Ava Rodriguez" },
  { id: "PAY-0497", member: "Skyler Nash", type: "Day Pass", amount: 15, date: "Apr 9", method: "Apple Pay", status: "Paid", description: "Single day access" },
  { id: "PAY-0496", member: "Drew Jackson", type: "Class Pack", amount: 120, date: "Apr 4", method: "Visa •••• 5678", status: "Paid", description: "10-class boxing pack" },
  { id: "PAY-0495", member: "Quinn Kelly", type: "Membership", amount: 89, date: "Apr 1", method: "ACH Transfer", status: "Paid", description: "Elite — April" },
  { id: "PAY-0494", member: "Logan Reed", type: "Merchandise", amount: 45, date: "Apr 3", method: "Debit •••• 3456", status: "Paid", description: "Forge Fitness hoodie" },
  { id: "PAY-0493", member: "Dakota Palmer", type: "Personal Training", amount: 260, date: "Apr 2", method: "Visa •••• 7890", status: "Paid", description: "4x sessions w/ Kai Nakamura" },
  { id: "PAY-0492", member: "Jamie Martin", type: "Supplement", amount: 35, date: "Apr 1", method: "Apple Pay", status: "Paid", description: "Protein powder — Chocolate" },
  { id: "PAY-0491", member: "Reese Quinn", type: "Membership", amount: 59, date: "Mar 28", method: "Visa •••• 2222", status: "Refunded", description: "Premium — April (cancelled)" },
];

// ---- Payroll ----
export const payroll: PayrollEntry[] = [
  { id: "PR-001", staff: "Marcus Cole", role: "Head Trainer", period: "Apr 1-15", basePay: 2800, commissions: 680, total: 3480, status: "Pending" },
  { id: "PR-002", staff: "Ava Rodriguez", role: "Trainer", period: "Apr 1-15", basePay: 2400, commissions: 590, total: 2990, status: "Pending" },
  { id: "PR-003", staff: "Kai Nakamura", role: "Trainer", period: "Apr 1-15", basePay: 2200, commissions: 440, total: 2640, status: "Pending" },
  { id: "PR-004", staff: "Sophie Laurent", role: "Trainer / Yoga Lead", period: "Apr 1-15", basePay: 2400, commissions: 520, total: 2920, status: "Pending" },
  { id: "PR-005", staff: "Derek Stone", role: "Trainer", period: "Apr 1-15", basePay: 2000, commissions: 320, total: 2320, status: "Pending" },
  { id: "PR-006", staff: "Megan Holt", role: "Front Desk Manager", period: "Apr 1-15", basePay: 1800, commissions: 0, total: 1800, status: "Pending" },
  { id: "PR-007", staff: "Jake Torres", role: "Front Desk", period: "Apr 1-15", basePay: 1200, commissions: 0, total: 1200, status: "Pending" },
  { id: "PR-008", staff: "Nina Park", role: "Cleaning Staff", period: "Apr 1-15", basePay: 1000, commissions: 0, total: 1000, status: "Pending" },
  { id: "PR-009", staff: "Marcus Cole", role: "Head Trainer", period: "Mar 16-31", basePay: 2800, commissions: 720, total: 3520, status: "Paid" },
  { id: "PR-010", staff: "Ava Rodriguez", role: "Trainer", period: "Mar 16-31", basePay: 2400, commissions: 610, total: 3010, status: "Paid" },
];

// ---- Staff ----
export const staff: StaffMember[] = [
  { id: "ST01", name: "Danny Forge", role: "Owner / GM", department: "Management", phone: "(334) 555-0100", email: "danny@forgefitness.com", avatar: "DF", status: "Active", hireDate: "Founder" },
  { id: "ST02", name: "Marcus Cole", role: "Head Trainer", department: "Training", phone: "(334) 555-0301", email: "marcus@forgefitness.com", avatar: "MC", status: "Active", hireDate: "Mar 2023" },
  { id: "ST03", name: "Ava Rodriguez", role: "Trainer", department: "Training", phone: "(334) 555-0302", email: "ava@forgefitness.com", avatar: "AR", status: "Active", hireDate: "Jun 2023" },
  { id: "ST04", name: "Kai Nakamura", role: "Trainer", department: "Training", phone: "(334) 555-0303", email: "kai@forgefitness.com", avatar: "KN", status: "Active", hireDate: "Jan 2024" },
  { id: "ST05", name: "Sophie Laurent", role: "Trainer / Yoga Lead", department: "Training", phone: "(334) 555-0304", email: "sophie@forgefitness.com", avatar: "SL", status: "Active", hireDate: "Aug 2023" },
  { id: "ST06", name: "Derek Stone", role: "Trainer", department: "Training", phone: "(334) 555-0305", email: "derek@forgefitness.com", avatar: "DS", status: "Off Today", hireDate: "Apr 2024" },
  { id: "ST07", name: "Megan Holt", role: "Front Desk Manager", department: "Front Desk", phone: "(334) 555-0111", email: "megan@forgefitness.com", avatar: "MH", status: "Active", hireDate: "May 2023" },
  { id: "ST08", name: "Jake Torres", role: "Front Desk", department: "Front Desk", phone: "(334) 555-0112", email: "jake.t@forgefitness.com", avatar: "JT", status: "Active", hireDate: "Sep 2024" },
  { id: "ST09", name: "Nina Park", role: "Cleaning Staff", department: "Facilities", phone: "(334) 555-0113", email: "nina@forgefitness.com", avatar: "NP", status: "Active", hireDate: "Nov 2023" },
];

// ---- KPI Data ----
export const kpiData = {
  activeMembers: members.filter(m => m.status === "Active").length,
  totalMembers: members.length,
  monthlyRevenue: 42800,
  recurringRevenue: 38200,
  ptRevenue: 12400,
  checkInsToday: 47,
  avgDailyCheckIns: 62,
  classesToday: 6,
  avgClassFill: 83,
  newMembersThisMonth: 4,
  churnRate: 3.2,
  trainerUtilization: 78,
  openPastDue: 2,
  pastDueAmount: 118,
};

// ---- Chart Data ----
export const monthlyRevenueData = [
  { month: "Jan", membership: 32400, training: 9800, classes: 3200, other: 1800 },
  { month: "Feb", membership: 33100, training: 10200, classes: 3400, other: 2100 },
  { month: "Mar", membership: 35600, training: 11800, classes: 3800, other: 2400 },
  { month: "Apr", membership: 38200, training: 12400, classes: 4100, other: 2600 },
];

export const checkInData = [
  { day: "Mon", count: 68 },
  { day: "Tue", count: 54 },
  { day: "Wed", count: 72 },
  { day: "Thu", count: 58 },
  { day: "Fri", count: 65 },
  { day: "Sat", count: 78 },
  { day: "Sun", count: 34 },
];

export const membershipBreakdown = [
  { tier: "Elite", count: 5, pct: 33, revenue: 445 },
  { tier: "Premium", count: 5, pct: 33, revenue: 295 },
  { tier: "Basic", count: 4, pct: 27, revenue: 116 },
  { tier: "Day Pass", count: 1, pct: 7, revenue: 15 },
];

export const retentionData = [
  { month: "Jan", rate: 94 },
  { month: "Feb", rate: 93 },
  { month: "Mar", rate: 96 },
  { month: "Apr", rate: 97 },
];
