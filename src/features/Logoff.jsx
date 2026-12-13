import { useState } from 'react';
import { useAuth } from '../contexts/useAuth';

function Logoff() {
  const { logout } = useAuth();

  const [isLoggingOff, setIsLoggingOff] = useState(false);
  const [logoutError, setLogoutError] = useState('');

  async function handleLogout() {
    setLogoutError('');
    setIsLoggingOff(true);

    try {
      const result = await logout();

      if (!result.success) {
        setLogoutError(result.error);
      }
    } finally {
      setIsLoggingOff(false);
    }
  }

  return (
    <div>
      {logoutError && <p role="alert">{logoutError}</p>}

      <button
        type="button"
        onClick={handleLogout}
        disabled={isLoggingOff}
      >
        {isLoggingOff ? 'Logging out...' : 'Log out'}
      </button>
    </div>
  );
}

export default Logoff;