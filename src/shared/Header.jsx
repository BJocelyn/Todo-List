import { useAuth } from '../contexts/useAuth';
import Logoff from '../features/Logoff';

function Header() {
  const { isAuthenticated, email } = useAuth();

  return (
    <header>
      <h1>Todo List</h1>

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