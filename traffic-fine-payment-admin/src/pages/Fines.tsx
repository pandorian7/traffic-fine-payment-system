import { useState, useMemo, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Search, Eye, ChevronLeft, ChevronRight, X, Download } from 'lucide-react';
import { fetchAllFines } from '../services/fineApi';
import { fetchAllCategories } from '../services/categoryApi';
import type { Fine, FineCategory } from '../types';
import './Fines.css';

const ITEMS_PER_PAGE = 10;

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-LK', { year: 'numeric', month: 'short', day: 'numeric' });
}

function formatCurrency(value: number): string {
  return `Rs. ${value.toLocaleString()}`;
}

function statusBadgeClass(status: string): string {
  switch (status) {
    case 'PAID': return 'badge badge--success';
    case 'PENDING': return 'badge badge--warning';
    case 'EXPIRED': return 'badge badge--danger';
    default: return 'badge';
  }
}

export default function Fines() {
  const location = useLocation();
  const currentUrlSearch = new URLSearchParams(location.search).get('search');
  const [prevUrlSearch, setPrevUrlSearch] = useState(currentUrlSearch);

  const [fines, setFines] = useState<Fine[]>([]);
  const [categories, setCategories] = useState<FineCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(currentUrlSearch || '');

  if (currentUrlSearch !== prevUrlSearch) {
    setPrevUrlSearch(currentUrlSearch);
    if (currentUrlSearch !== null) {
      setSearch(currentUrlSearch);
    }
  }
  const [statusFilter, setStatusFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedFine, setSelectedFine] = useState<Fine | null>(null);


  useEffect(() => {
    async function load() {
      const [f, c] = await Promise.all([fetchAllFines(), fetchAllCategories()]);
      setFines(f);
      setCategories(c);
      setLoading(false);
    }
    load();
  }, []);

  const filtered = useMemo(() => {
    const s = search.trim().toLowerCase();
    return fines.filter((fine) => {
      const matchesSearch =
        !s ||
        fine.referenceNumber.toLowerCase().includes(s) ||
        fine.driver?.profile?.fullName.toLowerCase().includes(s) ||
        fine.vehicleNumber.toLowerCase().includes(s) ||
        fine.officer?.profile?.fullName.toLowerCase().includes(s) ||
        (fine.category?.description && fine.category.description.toLowerCase().includes(s));
      const matchesStatus = statusFilter === 'All' || fine.status === statusFilter;
      const matchesCategory = categoryFilter === 'All' || fine.category.category === categoryFilter;
      return matchesSearch && matchesStatus && matchesCategory;
    });
  }, [fines, search, statusFilter, categoryFilter]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);



  const handleExportCSV = () => {
    if (!filtered.length) return;

    const headers = ['Reference Number', 'Driver Name', 'Vehicle Number', 'Category', 'Amount (Rs)', 'Status', 'Issued Date', 'Officer Name'];
    const rows = filtered.map((f) => [
      `"${f.referenceNumber}"`,
      `"${(f.driver?.profile?.fullName || '').replace(/"/g, '""')}"`,
      `"${(f.vehicleNumber || '').replace(/"/g, '""')}"`,
      `"${(f.category?.description || f.category?.category || '').replace(/"/g, '""')}"`,
      f.amount,
      f.status,
      `"${formatDate(f.issuedAt)}"`,
      `"${(f.officer?.profile?.fullName || '').replace(/"/g, '""')}"`,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `fines_export_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (loading) {
    return (
      <div className="fines-page">
        {[1, 2, 3].map((i) => <div key={i} className="skeleton" style={{ height: 50, borderRadius: 8, marginBottom: 8 }} />)}
      </div>
    );
  }

  return (
    <div className="fines-page">
      <div className="fines-toolbar">
        <div className="fines-toolbar__left">
          <div className="fines-toolbar__search">
            <Search size={15} className="fines-toolbar__search-icon" />
            <input type="text" className="fines-toolbar__search-input" placeholder="Search by reference, name, or vehicle..."
              value={search} onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }} id="fines-search" />
          </div>
          <select className="filter-select" value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1); }} id="status-filter">
            <option value="All">All Status</option>
            <option value="PAID">Paid</option>
            <option value="PENDING">Pending</option>
            <option value="EXPIRED">Expired</option>
          </select>
          <select className="filter-select" value={categoryFilter} onChange={(e) => { setCategoryFilter(e.target.value); setCurrentPage(1); }} id="category-filter">
            <option value="All">All Categories</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.category}>{cat.description}</option>
            ))}
          </select>
        </div>
        <div className="fines-toolbar__right">
          <span className="fines-toolbar__count">{filtered.length} fines found</span>
          <button className="btn btn--ghost btn--sm" onClick={handleExportCSV}><Download size={14} /> Export</button>
        </div>
      </div>

      <div className="fines-table-card">
        <div className="table-wrapper">
          <table className="data-table" id="fines-table">
            <thead>
              <tr>
                <th>Reference</th><th>Driver</th><th>Category</th><th>Amount</th><th>Status</th><th>Issued Date</th><th>Officer</th><th></th>
              </tr>
            </thead>
            <tbody>
              {paginated.map((fine) => (
                <tr key={fine.id}>
                  <td><span className="fine-ref">{fine.referenceNumber}</span></td>
                  <td>
                    <div className="fine-driver">
                      <span className="fine-driver__name">{fine.driver.profile.fullName}</span>
                      <span className="fine-driver__license">{fine.vehicleNumber}</span>
                    </div>
                  </td>
                  <td>{fine.category.description}</td>
                  <td><span className="fine-amount">{formatCurrency(fine.amount)}</span></td>
                  <td><span className={statusBadgeClass(fine.status)}>{fine.status}</span></td>
                  <td><span className="fine-date">{formatDate(fine.issuedAt)}</span></td>
                  <td><span className="fine-officer">{fine.officer.profile.fullName}</span></td>
                  <td>
                    <div className="fine-actions">
                      <button className="fine-action-btn" onClick={() => setSelectedFine(fine)} aria-label="View details">
                        <Eye size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="pagination">
          <span className="pagination__info">
            Showing {(currentPage - 1) * ITEMS_PER_PAGE + 1}–{Math.min(currentPage * ITEMS_PER_PAGE, filtered.length)} of {filtered.length}
          </span>
          <div className="pagination__controls">
            <button className="pagination__btn" onClick={() => setCurrentPage((p) => p - 1)} disabled={currentPage === 1}><ChevronLeft size={16} /></button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button key={page} className={`pagination__btn ${page === currentPage ? 'pagination__btn--active' : ''}`} onClick={() => setCurrentPage(page)}>{page}</button>
            ))}
            <button className="pagination__btn" onClick={() => setCurrentPage((p) => p + 1)} disabled={currentPage === totalPages}><ChevronRight size={16} /></button>
          </div>
        </div>
      </div>

      {selectedFine && (
        <div className="modal-overlay" onClick={() => setSelectedFine(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal__header">
              <h2 className="modal__title">Fine Details</h2>
              <button className="modal__close" onClick={() => setSelectedFine(null)}><X size={18} /></button>
            </div>
            <div className="modal__body">
              <div className="detail-grid">
                <div className="detail-item">
                  <span className="detail-item__label">Reference Number</span>
                  <span className="detail-item__value"><span className="fine-ref">{selectedFine.referenceNumber}</span></span>
                </div>
                <div className="detail-item">
                  <span className="detail-item__label">Status</span>
                  <span className="detail-item__value"><span className={statusBadgeClass(selectedFine.status)}>{selectedFine.status}</span></span>
                </div>
                <div className="detail-item">
                  <span className="detail-item__label">Driver Name</span>
                  <span className="detail-item__value">{selectedFine.driver.profile.fullName}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-item__label">Vehicle Number</span>
                  <span className="detail-item__value">{selectedFine.vehicleNumber}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-item__label">Category</span>
                  <span className="detail-item__value">{selectedFine.category.description}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-item__label">Amount</span>
                  <span className="detail-item__value fine-amount">{formatCurrency(selectedFine.amount)}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-item__label">Issued Date</span>
                  <span className="detail-item__value">{formatDate(selectedFine.issuedAt)}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-item__label">Due Date</span>
                  <span className="detail-item__value">{formatDate(selectedFine.dueAt)}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-item__label">Issuing Officer</span>
                  <span className="detail-item__value">{selectedFine.officer.profile.fullName}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-item__label">Badge Number</span>
                  <span className="detail-item__value">{selectedFine.officer.profile.badgeNumber || '—'}</span>
                </div>
              </div>

              <div className="modal__section">
                <h3 className="modal__section-title">Status Timeline</h3>
                <div className="timeline">
                  <div className="timeline__item">
                    <div className="timeline__dot timeline__dot--active" />
                    <div className="timeline__label">Fine Issued</div>
                    <div className="timeline__date">{formatDate(selectedFine.issuedAt)}</div>
                  </div>
                  {selectedFine.status === 'PAID' && (
                      <div className="timeline__item">
                        <div className="timeline__dot timeline__dot--active" />
                        <div className="timeline__label">Payment Received</div>
                        <div className="timeline__date">Paid</div>
                      </div>
                  )}
                  {selectedFine.status === 'PENDING' && (
                    <div className="timeline__item">
                      <div className="timeline__dot timeline__dot--pending" />
                      <div className="timeline__label">Awaiting Payment</div>
                      <div className="timeline__date">Due by {formatDate(selectedFine.dueAt)}</div>
                    </div>
                  )}
                  {selectedFine.status === 'EXPIRED' && (
                    <div className="timeline__item">
                      <div className="timeline__dot timeline__dot--active" style={{ background: 'var(--status-danger)', borderColor: 'var(--status-danger)' }} />
                      <div className="timeline__label">Fine Expired</div>
                      <div className="timeline__date">{formatDate(selectedFine.dueAt)}</div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
