import { NavLink } from 'react-router';
import { useAuth } from '../contexts/useAuth';

function Navigation() {
  const { isAuthenticated } = useAuth();

  const getNavLinkClass = ({ isActive }) =>
    isActive ? 'active-link' : '';

  return (
    <nav>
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