import './Header.css';

export default function Header() {
  return (
    <header className="header">
      <div className="header__logo">
        <div className="header__logo-icon">
          <span role="img" aria-label="Police Car">
            🚓
          </span>
        </div>
        <div className="header__logo-text">
          <span className="header__logo-title">TrafficSL</span>
          <span className="header__logo-subtitle">Fine Payment Portal</span>
        </div>
      </div>
    </header>
  );
}
