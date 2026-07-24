import { useAuth } from '../../hooks/useAuth';
import './Header.css';

interface Props {
  onGoLogin:    () => void;
  onGoRegister: () => void;
  onGoHome:     () => void;
}

export default function Header({ onGoLogin, onGoRegister, onGoHome }: Props) {
  const { user, isLoggedIn, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    onGoHome();
  };

  return (
    <header className="header">
      {/* Brand — clickable, goes back to home */}
      <button className="header__logo header__logo--btn" onClick={onGoHome} aria-label="Go to home">
        <div className="header__logo-icon">
          <span role="img" aria-label="Police Car">🚔</span>
        </div>
        <div className="header__logo-text">
          <span className="header__logo-title">TrafficSL</span>
          <span className="header__logo-subtitle">Fine Payment Portal</span>
        </div>
      </button>

      <div className="header__spacer" />

      {/* Right side */}
      <div className="header__actions">
        {isLoggedIn && user ? (
          <>
            <div className="header__user">
              <div className="header__avatar">
                {user.fullName.charAt(0).toUpperCase()}
              </div>
              <span className="header__user-name">{user.fullName}</span>
            </div>
            <button
              id="logout-btn"
              type="button"
              className="header__btn header__btn--ghost"
              onClick={handleLogout}
            >
              Sign Out
            </button>
          </>
        ) : (
          <>
            <button
              id="header-login-btn"
              type="button"
              className="header__btn header__btn--ghost"
              onClick={onGoLogin}
            >
              Sign In
            </button>
            <button
              id="header-register-btn"
              type="button"
              className="header__btn header__btn--primary"
              onClick={onGoRegister}
            >
              Register
            </button>
          </>
        )}
      </div>
    </header>
  );
}
