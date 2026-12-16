import { useAuth } from '../contexts/useAuth';
import Logoff from '../features/Logoff';
import Navigation from '../components/Navigation';
import styles from './Header.module.css';

function Header() {
  const { isAuthenticated, email } = useAuth();

  return (
    <>
      <div className={styles.titleBar}>
        <h1 className={styles.title}>TODO-LIST</h1>
      </div>

      <header className={styles.header}>
        <Navigation />

        {isAuthenticated && (
          <div className={styles.userSection}>
            <p className={styles.welcome}>
              Welcome, <span>{email}</span>
            </p>
            <Logoff />
          </div>
        )}
      </header>
    </>
  );
}

export default Header;