import { useState, useEffect } from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell,
} from 'recharts';
import {
  FileText, DollarSign, Clock, TrendingUp,
  ArrowUpRight, ArrowDownRight,
} from 'lucide-react';
import { fetchDashboardStats, fetchDistrictCollections } from '../services/adminApi';
import { mockMonthlyCollections, mockCategoryBreakdown } from '../services/mockData';
import type { DashboardStats, DistrictCollection } from '../types';
import './Dashboard.css';

function formatCurrency(value: number): string {
  if (value >= 1_000_000) return `Rs. ${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000) return `Rs. ${(value / 1_000).toFixed(0)}K`;
  return `Rs. ${value.toLocaleString()}`;
}

function formatNumber(value: number): string {
  return value.toLocaleString();
}

function ChartTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number; dataKey: string }>; label?: string }) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: 'var(--bg-elevated)', border: '1px solid var(--border-secondary)',
      borderRadius: 'var(--radius-md)', padding: '12px 16px', fontSize: 'var(--font-sm)',
    }}>
      <p style={{ color: 'var(--text-muted)', marginBottom: 6, fontWeight: 500 }}>{label}</p>
      {payload.map((entry, idx) => (
        <p key={idx} style={{ color: 'var(--text-primary)' }}>
          {entry.dataKey === 'collected' ? 'Collected' : 'Issued'}:{' '}
          <strong>{entry.dataKey === 'collected' ? formatCurrency(entry.value) : formatNumber(entry.value)}</strong>
        </p>
      ))}
    </div>
  );
}

export default function Dashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [districts, setDistricts] = useState<DistrictCollection[]>([]);
  const [provinceFilter, setProvinceFilter] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const [s, d] = await Promise.all([fetchDashboardStats(), fetchDistrictCollections()]);
      setStats(s);
      setDistricts(d);
      setLoading(false);
    }
    load();
  }, []);

  if (loading || !stats) {
    return (
      <div className="dashboard">
        <div className="stats-grid">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="skeleton" style={{ height: 140, borderRadius: 12 }} />
          ))}
        </div>
      </div>
    );
  }

  const provinces = ['All', ...new Set(districts.map((d) => d.province))];
  const filteredDistricts = provinceFilter === 'All'
    ? districts
    : districts.filter((d) => d.province === provinceFilter);

  return (
    <div className="dashboard">
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-card__header">
            <span className="stat-card__label">Total Fines Issued</span>
            <div className="stat-card__icon stat-card__icon--indigo"><FileText size={18} /></div>
          </div>
          <div className="stat-card__value">{formatNumber(stats.totalFinesIssued)}</div>
          <div className="stat-card__trend stat-card__trend--up">
            <ArrowUpRight size={14} /> 12.5% <span>vs last month</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-card__header">
            <span className="stat-card__label">Total Collected</span>
            <div className="stat-card__icon stat-card__icon--green"><DollarSign size={18} /></div>
          </div>
          <div className="stat-card__value">{formatCurrency(stats.totalCollected)}</div>
          <div className="stat-card__trend stat-card__trend--up">
            <ArrowUpRight size={14} /> 8.3% <span>vs last month</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-card__header">
            <span className="stat-card__label">Pending Fines</span>
            <div className="stat-card__icon stat-card__icon--amber"><Clock size={18} /></div>
          </div>
          <div className="stat-card__value">{formatNumber(stats.pendingFines)}</div>
          <div className="stat-card__trend stat-card__trend--down">
            <ArrowDownRight size={14} /> 5.2% <span>vs last month</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-card__header">
            <span className="stat-card__label">Collection Rate</span>
            <div className="stat-card__icon stat-card__icon--blue"><TrendingUp size={18} /></div>
          </div>
          <div className="stat-card__value">{stats.collectionRate}%</div>
          <div className="stat-card__trend stat-card__trend--up">
            <ArrowUpRight size={14} /> 3.1% <span>vs last month</span>
          </div>
        </div>
      </div>

      <div className="charts-grid">
        <div className="chart-card">
          <div className="chart-card__header">
            <div>
              <div className="chart-card__title">Collection Trends</div>
              <div className="chart-card__subtitle">Monthly fine collections over the past 12 months</div>
            </div>
            <div className="chart-card__filter">
              <button className="chart-card__filter-btn chart-card__filter-btn--active">12M</button>
              <button className="chart-card__filter-btn">6M</button>
              <button className="chart-card__filter-btn">3M</button>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={mockMonthlyCollections}>
              <defs>
                <linearGradient id="colorCollected" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="month" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v: number) => `${(v / 1_000_000).toFixed(1)}M`} />
              <Tooltip content={<ChartTooltip />} />
              <Area type="monotone" dataKey="collected" stroke="#6366f1" strokeWidth={2} fill="url(#colorCollected)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <div className="chart-card__header">
            <div>
              <div className="chart-card__title">By Category</div>
              <div className="chart-card__subtitle">Fine distribution by violation type</div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={mockCategoryBreakdown.slice(0, 6)} innerRadius={55} outerRadius={80} paddingAngle={3} dataKey="count" stroke="none">
                {mockCategoryBreakdown.slice(0, 6).map((entry, idx) => (
                  <Cell key={idx} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="category-legend">
            {mockCategoryBreakdown.slice(0, 6).map((cat) => (
              <div key={cat.category} className="category-legend__item">
                <div className="category-legend__left">
                  <div className="category-legend__dot" style={{ background: cat.color }} />
                  <span>{cat.category}</span>
                </div>
                <span className="category-legend__value">{formatNumber(cat.count)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="district-card">
        <div className="district-card__header">
          <div>
            <div className="chart-card__title">District-wise Collections</div>
            <div className="chart-card__subtitle">Fine collection performance across all districts</div>
          </div>
          <select className="province-filter" value={provinceFilter} onChange={(e) => setProvinceFilter(e.target.value)} id="province-filter">
            {provinces.map((p) => (
              <option key={p} value={p}>{p === 'All' ? 'All Provinces' : p}</option>
            ))}
          </select>
        </div>
        <div className="table-wrapper">
          <table className="data-table" id="district-table">
            <thead>
              <tr>
                <th>District</th><th>Province</th><th>Total Fines</th><th>Collected</th><th>Pending</th><th>Collection Rate</th>
              </tr>
            </thead>
            <tbody>
              {filteredDistricts.map((district) => {
                const rateColor = district.collectionRate >= 82 ? 'var(--status-success)' : district.collectionRate >= 80 ? 'var(--status-warning)' : 'var(--status-danger)';
                return (
                  <tr key={district.district}>
                    <td style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{district.district}</td>
                    <td>{district.province}</td>
                    <td>{formatNumber(district.totalFines)}</td>
                    <td style={{ color: 'var(--status-success)' }}>{formatCurrency(district.totalCollected)}</td>
                    <td style={{ color: 'var(--status-warning)' }}>{formatCurrency(district.pendingAmount)}</td>
                    <td>
                      <div className="collection-bar">
                        <div className="collection-bar__track">
                          <div className="collection-bar__fill" style={{ width: `${district.collectionRate}%`, background: rateColor }} />
                        </div>
                        <span className="collection-bar__label" style={{ color: rateColor }}>{district.collectionRate}%</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
