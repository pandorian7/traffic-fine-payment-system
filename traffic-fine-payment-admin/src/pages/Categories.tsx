import { mockFineCategories, mockFines, mockCategoryBreakdown } from '../services/mockData';
import './Categories.css';

function formatCurrency(value: number): string {
  return `Rs. ${value.toLocaleString()}`;
}

export default function Categories() {
  // Calculate stats per category
  const categoryStats = mockFineCategories.map((cat) => {
    const finesForCat = mockFines.filter((f) => f.category.id === cat.id);
    const paidCount = finesForCat.filter((f) => f.status === 'PAID').length;
    const breakdown = mockCategoryBreakdown.find(
      (b) => b.category.toLowerCase().includes(cat.description.split(' ')[0].toLowerCase())
    );

    return {
      ...cat,
      totalFines: finesForCat.length,
      paidFines: paidCount,
      totalCollected: breakdown?.amount || paidCount * cat.standardAmount,
    };
  });

  return (
    <div className="categories-page">
      <div className="page-intro">
        <p className="page-intro__text">
          Fine categories define the violation types and their standard amounts as mandated by the Sri Lanka Motor Traffic Act.
        </p>
        <span className="fines-toolbar__count">{mockFineCategories.length} categories</span>
      </div>

      <div className="categories-grid">
        {categoryStats.map((cat) => (
          <div key={cat.id} className="category-card">
            <div className="category-card__header">
              <span className="category-card__code">{cat.category}</span>
              <div className="category-card__amount">
                {formatCurrency(cat.standardAmount)}
                <br />
                <span>standard fine</span>
              </div>
            </div>
            <div className="category-card__description">{cat.description}</div>
            <div className="category-card__stats">
              <div className="category-card__stat">
                <span className="category-card__stat-label">Total Fines</span>
                <span className="category-card__stat-value">{cat.totalFines}</span>
              </div>
              <div className="category-card__stat">
                <span className="category-card__stat-label">Paid</span>
                <span className="category-card__stat-value" style={{ color: 'var(--status-success)' }}>
                  {cat.paidFines}
                </span>
              </div>
              <div className="category-card__stat">
                <span className="category-card__stat-label">Collected</span>
                <span className="category-card__stat-value">
                  {formatCurrency(cat.totalCollected)}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
