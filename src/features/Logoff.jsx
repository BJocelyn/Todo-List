
import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '../contexts/useAuth';
import styles from './Logoff.module.css';

function Logoff() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const [isLoggingOff, setIsLoggingOff] = useState(false);
  const [logoutError, setLogoutError] = useState('');

  async function handleLogout() {
    setLogoutError('');
    setIsLoggingOff(true);

    try {
      const result = await logout();

      if (!result.success) {
        setLogoutError(result.error);
      } else {
        navigate('/login', { replace: true });
      }
    } finally {
      setIsLoggingOff(false);
    }
  }

  return (
    <div className={styles.container}>
      {logoutError && <p className={styles.error} role="alert">{logoutError}</p>}

      <button
        className={styles.logoutButton}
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