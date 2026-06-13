// ============================================
// Mock Data — Realistic Sri Lankan traffic data
// ============================================

import type {
  DashboardStats,
  MonthlyCollection,
  CategoryBreakdown,
  DistrictCollection,
  Fine,
  Payment,
  FineCategory,
} from '../types';

// ── Fine Categories ──
export const mockFineCategories: FineCategory[] = [
  { id: 1, category: 'SPD', description: 'Exceeding speed limit', standardAmount: 3000 },
  { id: 2, category: 'SIG', description: 'Traffic signal violation', standardAmount: 2000 },
  { id: 3, category: 'PRK', description: 'Illegal parking', standardAmount: 1500 },
  { id: 4, category: 'DUI', description: 'Driving under influence', standardAmount: 25000 },
  { id: 5, category: 'LIC', description: 'Driving without valid license', standardAmount: 5000 },
  { id: 6, category: 'INS', description: 'No valid insurance', standardAmount: 10000 },
  { id: 7, category: 'HLM', description: 'Riding without helmet', standardAmount: 2000 },
  { id: 8, category: 'SBT', description: 'Seat belt violation', standardAmount: 2000 },
  { id: 9, category: 'MOB', description: 'Mobile phone usage while driving', standardAmount: 3000 },
  { id: 10, category: 'OVT', description: 'Dangerous overtaking', standardAmount: 5000 },
];

// ── Dashboard Stats ──
export const mockDashboardStats: DashboardStats = {
  totalFinesIssued: 24583,
  totalCollected: 48720500,
  pendingFines: 3891,
  collectionRate: 84.2,
  totalFinesIssuedChange: 12.5,
  totalCollectedChange: 8.3,
  pendingFinesChange: -5.2,
  collectionRateChange: 3.1,
};

// ── Monthly Collections (last 12 months) ──
export const mockMonthlyCollections: MonthlyCollection[] = [
  { month: 'Jul', collected: 3250000, issued: 1890 },
  { month: 'Aug', collected: 3480000, issued: 2010 },
  { month: 'Sep', collected: 3120000, issued: 1780 },
  { month: 'Oct', collected: 3890000, issued: 2210 },
  { month: 'Nov', collected: 4150000, issued: 2350 },
  { month: 'Dec', collected: 4520000, issued: 2580 },
  { month: 'Jan', collected: 3980000, issued: 2290 },
  { month: 'Feb', collected: 3650000, issued: 2070 },
  { month: 'Mar', collected: 4280000, issued: 2430 },
  { month: 'Apr', collected: 3750000, issued: 2130 },
  { month: 'May', collected: 4650000, issued: 2640 },
  { month: 'Jun', collected: 4920000, issued: 2203 },
];

// ── Category Breakdown ──
export const mockCategoryBreakdown: CategoryBreakdown[] = [
  { category: 'Speeding', count: 5820, amount: 17460000, color: '#6366f1' },
  { category: 'Signal Violation', count: 4210, amount: 8420000, color: '#8b5cf6' },
  { category: 'Illegal Parking', count: 3950, amount: 5925000, color: '#a78bfa' },
  { category: 'DUI', count: 890, amount: 22250000, color: '#ef4444' },
  { category: 'No License', count: 2340, amount: 11700000, color: '#f59e0b' },
  { category: 'No Insurance', count: 1850, amount: 18500000, color: '#10b981' },
  { category: 'No Helmet', count: 2890, amount: 5780000, color: '#3b82f6' },
  { category: 'Seat Belt', count: 1420, amount: 2840000, color: '#ec4899' },
  { category: 'Mobile Phone', count: 980, amount: 2940000, color: '#14b8a6' },
  { category: 'Overtaking', count: 233, amount: 1165000, color: '#f97316' },
];

// ── District Collections ──
export const mockDistrictCollections: DistrictCollection[] = [
  { district: 'Colombo', province: 'Western', totalFines: 4850, totalCollected: 12540000, pendingAmount: 2890000, collectionRate: 81.3 },
  { district: 'Gampaha', province: 'Western', totalFines: 3210, totalCollected: 7850000, pendingAmount: 1520000, collectionRate: 83.8 },
  { district: 'Kalutara', province: 'Western', totalFines: 1520, totalCollected: 3640000, pendingAmount: 890000, collectionRate: 80.4 },
  { district: 'Kandy', province: 'Central', totalFines: 2890, totalCollected: 6980000, pendingAmount: 1340000, collectionRate: 83.9 },
  { district: 'Matale', province: 'Central', totalFines: 890, totalCollected: 2120000, pendingAmount: 560000, collectionRate: 79.1 },
  { district: 'Nuwara Eliya', province: 'Central', totalFines: 650, totalCollected: 1540000, pendingAmount: 420000, collectionRate: 78.6 },
  { district: 'Galle', province: 'Southern', totalFines: 1780, totalCollected: 4250000, pendingAmount: 890000, collectionRate: 82.7 },
  { district: 'Matara', province: 'Southern', totalFines: 1120, totalCollected: 2680000, pendingAmount: 620000, collectionRate: 81.2 },
  { district: 'Hambantota', province: 'Southern', totalFines: 780, totalCollected: 1870000, pendingAmount: 430000, collectionRate: 81.3 },
  { district: 'Jaffna', province: 'Northern', totalFines: 920, totalCollected: 2190000, pendingAmount: 510000, collectionRate: 81.1 },
  { district: 'Kilinochchi', province: 'Northern', totalFines: 340, totalCollected: 780000, pendingAmount: 210000, collectionRate: 78.8 },
  { district: 'Mannar', province: 'Northern', totalFines: 280, totalCollected: 640000, pendingAmount: 180000, collectionRate: 78.0 },
  { district: 'Kurunegala', province: 'North Western', totalFines: 1950, totalCollected: 4680000, pendingAmount: 950000, collectionRate: 83.1 },
  { district: 'Puttalam', province: 'North Western', totalFines: 870, totalCollected: 2050000, pendingAmount: 480000, collectionRate: 81.0 },
  { district: 'Anuradhapura', province: 'North Central', totalFines: 1120, totalCollected: 2680000, pendingAmount: 580000, collectionRate: 82.2 },
  { district: 'Polonnaruwa', province: 'North Central', totalFines: 580, totalCollected: 1380000, pendingAmount: 320000, collectionRate: 81.2 },
  { district: 'Badulla', province: 'Uva', totalFines: 720, totalCollected: 1720000, pendingAmount: 390000, collectionRate: 81.5 },
  { district: 'Monaragala', province: 'Uva', totalFines: 420, totalCollected: 980000, pendingAmount: 250000, collectionRate: 79.7 },
  { district: 'Ratnapura', province: 'Sabaragamuwa', totalFines: 890, totalCollected: 2130000, pendingAmount: 480000, collectionRate: 81.6 },
  { district: 'Kegalle', province: 'Sabaragamuwa', totalFines: 650, totalCollected: 1540000, pendingAmount: 360000, collectionRate: 81.1 },
  { district: 'Batticaloa', province: 'Eastern', totalFines: 580, totalCollected: 1380000, pendingAmount: 320000, collectionRate: 81.2 },
  { district: 'Ampara', province: 'Eastern', totalFines: 490, totalCollected: 1150000, pendingAmount: 280000, collectionRate: 80.4 },
  { district: 'Trincomalee', province: 'Eastern', totalFines: 420, totalCollected: 990000, pendingAmount: 240000, collectionRate: 80.5 },
];

// ── Helper to generate fines ──
const statuses: ('PENDING' | 'PAID' | 'EXPIRED')[] = ['PENDING', 'PAID', 'PAID', 'PAID', 'EXPIRED'];
const firstNames = ['Kamal', 'Nimal', 'Sunil', 'Pradeep', 'Chaminda', 'Ruwan', 'Lasith', 'Dinesh', 'Mahela', 'Thisara', 'Ashan', 'Roshan', 'Nuwan', 'Dasun', 'Charith'];
const lastNames = ['Perera', 'Fernando', 'Silva', 'Jayawardena', 'Bandara', 'Dissanayake', 'Wickramasinghe', 'Ratnayake', 'Gunasekara', 'Samaraweera', 'Mendis', 'Herath', 'Kumara', 'Rajapaksa', 'Senaratne'];
const officerNames = ['Sgt. Wijesinghe', 'Insp. Amarasinghe', 'Sgt. Gunawardena', 'Insp. Thilakarathne', 'Sgt. Jayathilaka', 'Insp. Karunaratne', 'Sgt. Weerasinghe', 'Insp. Ranasinghe'];

function randomItem<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateFines(count: number): Fine[] {
  const fines: Fine[] = [];
  for (let i = 1; i <= count; i++) {
    const category = randomItem(mockFineCategories);
    const status = randomItem(statuses);
    const driverFirst = randomItem(firstNames);
    const driverLast = randomItem(lastNames);
    const officerName = randomItem(officerNames);
    const issuedDate = new Date(2025, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1);
    const dueDate = new Date(issuedDate);
    dueDate.setDate(dueDate.getDate() + 14);

    fines.push({
      id: i,
      referenceNumber: `TF-${String(i).padStart(6, '0')}`,
      licenseNumber: `${String.fromCharCode(65 + Math.floor(Math.random() * 4))}${String.fromCharCode(65 + Math.floor(Math.random() * 26))}-${Math.floor(1000 + Math.random() * 9000)}`,
      driver: {
        id: `driver-${i}`,
        email: `${driverFirst.toLowerCase()}.${driverLast.toLowerCase()}@email.com`,
        role: 'USER',
        profile: {
          id: i,
          fullName: `${driverFirst} ${driverLast}`,
          phoneNumber: `+947${Math.floor(10000000 + Math.random() * 90000000)}`,
        },
      },
      category,
      officer: {
        id: `officer-${Math.floor(Math.random() * 8) + 1}`,
        email: `${officerName.split('. ')[1].toLowerCase()}@police.lk`,
        role: 'OFFICER',
        profile: {
          id: 100 + i,
          fullName: officerName,
          phoneNumber: `+947${Math.floor(10000000 + Math.random() * 90000000)}`,
          badgeNumber: `BD-${String(Math.floor(1000 + Math.random() * 9000))}`,
        },
      },
      amount: category.standardAmount,
      status,
      issuedAt: issuedDate.toISOString(),
      dueAt: dueDate.toISOString(),
    });
  }
  return fines;
}

export const mockFines: Fine[] = generateFines(50);

// ── Generate payments from paid fines ──
export const mockPayments: Payment[] = mockFines
  .filter((f) => f.status === 'PAID')
  .map((fine, idx) => {
    const paidDate = new Date(fine.issuedAt);
    paidDate.setDate(paidDate.getDate() + Math.floor(Math.random() * 10) + 1);
    return {
      id: idx + 1,
      fine,
      transactionReference: `PAY-${String(idx + 1).padStart(8, '0')}`,
      paymentMethod: Math.random() > 0.4 ? 'WEB' as const : 'MOBILE' as const,
      amountPaid: fine.amount,
      paidAt: paidDate.toISOString(),
    };
  });
