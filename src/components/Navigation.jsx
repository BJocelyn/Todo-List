import { NavLink } from 'react-router';
import { useAuth } from '../contexts/useAuth';
import styles from './Navigation.module.css';

function Navigation() {
  const { isAuthenticated } = useAuth();

  const getNavLinkClass = ({ isActive }) =>
    isActive ? `${styles.navLink} ${styles.activeLink}` : styles.navLink;

  return (
    <nav className={styles.navigation} aria-label="Main navigation">
      <NavLink to="/" className={getNavLinkClass}>
        Home
      </NavLink>

      <NavLink to="/about" className={getNavLinkClass}>
        About
      </NavLink>

      {isAuthenticated ? (
        <>
          <NavLink to="/todos" className={getNavLinkClass}>
            Todos
          </NavLink>

          <NavLink to="/profile" className={getNavLinkClass}>
            Profile
          </NavLink>
        </>
      ) : (
        <NavLink to="/login" className={getNavLinkClass}>
          Login
        </NavLink>
      )}
    </nav>
  );
}

export default Navigation;