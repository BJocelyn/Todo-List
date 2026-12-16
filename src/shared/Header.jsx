import { useAuth } from '../contexts/useAuth';
import Logoff from '../features/Logoff';
import Navigation from '../components/Navigation';

function Header() {
  const { isAuthenticated, email } = useAuth();

  return (
    <header>
      <h1>Todo List</h1>

      <Navigation />

      {isAuthenticated && (
        <>
          <p>Welcome, {email}</p>
          <Logoff />
        </>
      )}
    </header>
  );
}

export default Header;