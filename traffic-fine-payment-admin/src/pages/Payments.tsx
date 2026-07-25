import { useState, useMemo, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Search, CreditCard, Smartphone, Globe, ChevronLeft, ChevronRight, Download } from 'lucide-react';
import { fetchAllPayments } from '../services/paymentApi';
import type { Payment } from '../types';
import './Payments.css';

const ITEMS_PER_PAGE = 10;

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-LK', { year: 'numeric', month: 'short', day: 'numeric' });
}

function formatCurrency(value: number): string {
  return `Rs. ${value.toLocaleString()}`;
}

export default function Payments() {
  const location = useLocation();
  const currentUrlSearch = new URLSearchParams(location.search).get('search');
  const [prevUrlSearch, setPrevUrlSearch] = useState(currentUrlSearch);

  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(currentUrlSearch || '');

  if (currentUrlSearch !== prevUrlSearch) {
    setPrevUrlSearch(currentUrlSearch);
    if (currentUrlSearch !== null) {
      setSearch(currentUrlSearch);
    }
  }
  const [methodFilter, setMethodFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);


  useEffect(() => {
    async function load() {
      const data = await fetchAllPayments();
      setPayments(data);
      setLoading(false);
    }
    load();
  }, []);

  const filtered = useMemo(() => {
    const s = search.trim().toLowerCase();
    return payments.filter((p) => {
      const matchesSearch =
        !s ||
        p.transactionReference.toLowerCase().includes(s) ||
        p.fineReferenceNumber.toLowerCase().includes(s) ||
        p.driverName.toLowerCase().includes(s) ||
        (p.vehicleNumber && p.vehicleNumber.toLowerCase().includes(s)) ||
        (p.categoryDescription && p.categoryDescription.toLowerCase().includes(s)) ||
        p.amountPaid.toString().includes(s);
      const matchesMethod = methodFilter === 'All' || p.paymentMethod === methodFilter;
      return matchesSearch && matchesMethod;
    });
  }, [payments, search, methodFilter]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  const totalAmount = payments.reduce((sum, p) => sum + p.amountPaid, 0);
  const webCount = payments.filter((p) => p.paymentMethod === 'WEB').length;
  const mobileCount = payments.filter((p) => p.paymentMethod === 'MOBILE').length;

  const handleExportCSV = () => {
    if (!filtered.length) return;

    const headers = ['Transaction Ref', 'Fine Ref', 'Driver Name', 'Vehicle Number', 'Category', 'Amount (Rs)', 'Method', 'Paid Date'];
    const rows = filtered.map((p) => [
      `"${p.transactionReference}"`,
      `"${p.fineReferenceNumber}"`,
      `"${p.driverName.replace(/"/g, '""')}"`,
      `"${(p.vehicleNumber || '').replace(/"/g, '""')}"`,
      `"${(p.categoryDescription || '').replace(/"/g, '""')}"`,
      p.amountPaid,
      p.paymentMethod,
      `"${formatDate(p.paidAt)}"`,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `payments_export_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (loading) {
    return (
      <div className="payments-page">
        <div className="payment-summary">
          {[1, 2, 3].map((i) => <div key={i} className="skeleton" style={{ height: 80, borderRadius: 12 }} />)}
        </div>
      </div>
    );
  }

  return (
    <div className="payments-page">
      <div className="payment-summary">
        <div className="payment-summary-card">
          <div className="payment-summary-card__icon payment-summary-card__icon--purple"><CreditCard size={22} /></div>
          <div className="payment-summary-card__info">
            <span className="payment-summary-card__label">Total Payments</span>
            <span className="payment-summary-card__value">{payments.length}</span>
          </div>
        </div>
        <div className="payment-summary-card">
          <div className="payment-summary-card__icon payment-summary-card__icon--green"><Globe size={22} /></div>
          <div className="payment-summary-card__info">
            <span className="payment-summary-card__label">Total Collected</span>
            <span className="payment-summary-card__value">{formatCurrency(totalAmount)}</span>
          </div>
        </div>
        <div className="payment-summary-card">
          <div className="payment-summary-card__icon payment-summary-card__icon--blue"><Smartphone size={22} /></div>
          <div className="payment-summary-card__info">
            <span className="payment-summary-card__label">Web / Mobile Split</span>
            <span className="payment-summary-card__value">{webCount} / {mobileCount}</span>
          </div>
        </div>
      </div>

      <div className="fines-toolbar">
        <div className="fines-toolbar__left">
          <div className="fines-toolbar__search">
            <Search size={15} className="fines-toolbar__search-icon" />
            <input type="text" className="fines-toolbar__search-input" placeholder="Search by transaction or fine reference..."
              value={search} onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }} id="payments-search" />
          </div>
          <select className="filter-select" value={methodFilter} onChange={(e) => { setMethodFilter(e.target.value); setCurrentPage(1); }} id="method-filter">
            <option value="All">All Methods</option>
            <option value="WEB">Web Portal</option>
            <option value="MOBILE">Mobile App</option>
          </select>
        </div>
        <div className="fines-toolbar__right">
          <span className="fines-toolbar__count">{filtered.length} payments</span>
          <button className="btn btn--ghost btn--sm" onClick={handleExportCSV}><Download size={14} /> Export</button>
        </div>
      </div>

      <div className="fines-table-card">
        <div className="table-wrapper">
          <table className="data-table" id="payments-table">
            <thead>
              <tr>
                <th>Transaction Ref</th><th>Fine Ref</th><th>Driver</th><th>Category</th><th>Amount</th><th>Method</th><th>Paid Date</th>
              </tr>
            </thead>
            <tbody>
              {paginated.map((payment) => (
                <tr key={payment.id}>
                  <td><span className="fine-ref">{payment.transactionReference}</span></td>
                  <td><span className="fine-ref" style={{ background: 'var(--status-success-muted)', color: 'var(--status-success)' }}>{payment.fineReferenceNumber}</span></td>
                  <td>
                    <div className="fine-driver">
                      <span className="fine-driver__name">{payment.driverName}</span>
                      <span className="fine-driver__license">{payment.vehicleNumber || '—'}</span>
                    </div>
                  </td>
                  <td>{payment.categoryDescription}</td>
                  <td><span className="fine-amount">{formatCurrency(payment.amountPaid)}</span></td>
                  <td>
                    <span className={`method-badge method-badge--${payment.paymentMethod.toLowerCase()}`}>
                      {payment.paymentMethod === 'WEB' ? <Globe size={12} /> : <Smartphone size={12} />}
                      {payment.paymentMethod}
                    </span>
                  </td>
                  <td><span className="fine-date">{formatDate(payment.paidAt)}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="pagination">
          <span className="pagination__info">
            Showing {Math.min((currentPage - 1) * ITEMS_PER_PAGE + 1, filtered.length)}–{Math.min(currentPage * ITEMS_PER_PAGE, filtered.length)} of {filtered.length}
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
    </div>
  );
}
