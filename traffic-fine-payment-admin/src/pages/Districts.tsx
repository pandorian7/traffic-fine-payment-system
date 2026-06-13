import { useState, useMemo } from 'react';
import { Download } from 'lucide-react';
import { mockDistrictCollections } from '../services/mockData';
import './Districts.css';

function formatCurrency(value: number): string {
  if (value >= 1_000_000) return `Rs. ${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000) return `Rs. ${(value / 1_000).toFixed(0)}K`;
  return `Rs. ${value.toLocaleString()}`;
}

function getRankBadge(rank: number): string {
  if (rank === 1) return 'rank-badge rank-badge--gold';
  if (rank === 2) return 'rank-badge rank-badge--silver';
  if (rank === 3) return 'rank-badge rank-badge--bronze';
  return 'rank-badge rank-badge--default';
}

export default function Districts() {
  const [selectedProvince, setSelectedProvince] = useState<string | null>(null);

  // Group by province
  const provinceStats = useMemo(() => {
    const grouped = new Map<string, { totalFines: number; totalCollected: number; districts: number }>();
    mockDistrictCollections.forEach((d) => {
      const existing = grouped.get(d.province) || { totalFines: 0, totalCollected: 0, districts: 0 };
      existing.totalFines += d.totalFines;
      existing.totalCollected += d.totalCollected;
      existing.districts += 1;
      grouped.set(d.province, existing);
    });
    return Array.from(grouped.entries())
      .map(([name, stats]) => ({ name, ...stats }))
      .sort((a, b) => b.totalCollected - a.totalCollected);
  }, []);

  // Filter districts
  const filteredDistricts = useMemo(() => {
    const districts = selectedProvince
      ? mockDistrictCollections.filter((d) => d.province === selectedProvince)
      : mockDistrictCollections;
    return [...districts].sort((a, b) => b.totalCollected - a.totalCollected);
  }, [selectedProvince]);

  return (
    <div className="districts-page">
      {/* ── Province Summary Cards ── */}
      <div className="province-summary">
        <div
          className={`province-card ${!selectedProvince ? 'province-card--active' : ''}`}
          onClick={() => setSelectedProvince(null)}
        >
          <div className="province-card__name">All Provinces</div>
          <div className="province-card__stat">
            <span className="province-card__value">{mockDistrictCollections.length}</span>
            <span className="province-card__label">districts</span>
          </div>
        </div>
        {provinceStats.map((prov) => (
          <div
            key={prov.name}
            className={`province-card ${selectedProvince === prov.name ? 'province-card--active' : ''}`}
            onClick={() => setSelectedProvince(prov.name === selectedProvince ? null : prov.name)}
          >
            <div className="province-card__name">{prov.name}</div>
            <div className="province-card__stat">
              <span className="province-card__value">{formatCurrency(prov.totalCollected)}</span>
              <span className="province-card__label">{prov.districts} dist.</span>
            </div>
          </div>
        ))}
      </div>

      {/* ── Districts Table ── */}
      <div className="districts-table-card">
        <div className="districts-table-card__header">
          <div className="districts-table-card__title">
            {selectedProvince
              ? `${selectedProvince} Province — District Breakdown`
              : 'All Districts — Ranked by Collection'}
          </div>
          <button className="btn btn--ghost btn--sm">
            <Download size={14} /> Export
          </button>
        </div>
        <div className="table-wrapper">
          <table className="data-table" id="districts-detail-table">
            <thead>
              <tr>
                <th style={{ width: 50 }}>#</th>
                <th>District</th>
                <th>Province</th>
                <th>Total Fines</th>
                <th>Collected</th>
                <th>Pending</th>
                <th>Collection Rate</th>
              </tr>
            </thead>
            <tbody>
              {filteredDistricts.map((district, idx) => {
                const rateColor = district.collectionRate >= 82
                  ? 'var(--status-success)'
                  : district.collectionRate >= 80
                    ? 'var(--status-warning)'
                    : 'var(--status-danger)';
                return (
                  <tr key={district.district}>
                    <td>
                      <span className={getRankBadge(idx + 1)}>{idx + 1}</span>
                    </td>
                    <td style={{ color: 'var(--text-primary)', fontWeight: 500 }}>
                      {district.district}
                    </td>
                    <td>{district.province}</td>
                    <td>{district.totalFines.toLocaleString()}</td>
                    <td style={{ color: 'var(--status-success)', fontWeight: 500 }}>
                      {formatCurrency(district.totalCollected)}
                    </td>
                    <td style={{ color: 'var(--status-warning)' }}>
                      {formatCurrency(district.pendingAmount)}
                    </td>
                    <td>
                      <div className="collection-bar">
                        <div className="collection-bar__track">
                          <div
                            className="collection-bar__fill"
                            style={{
                              width: `${district.collectionRate}%`,
                              background: rateColor,
                            }}
                          />
                        </div>
                        <span className="collection-bar__label" style={{ color: rateColor }}>
                          {district.collectionRate}%
                        </span>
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
