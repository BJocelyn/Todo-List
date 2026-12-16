import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/useAuth';
import styles from './ProfilePage.module.css';

function ProfilePage() {
  const { email, token } = useAuth();

  const [stats, setStats] = useState({
    total: 0,
    completed: 0,
    active: 0,
    percentage: 0,
  });

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchTasks() {
      try {
        setIsLoading(true);
        setError('');

        const response = await fetch('/api/tasks', {
          headers: {
            'X-CSRF-TOKEN': token,
          },
          credentials: 'include',
        });

        if (!response.ok) {
          throw new Error('Failed to fetch tasks.');
        }

        const data = await response.json();
        const tasks = data.tasks;

        const total = tasks.length;
        const completed = tasks.filter(
          (task) => task.isCompleted
        ).length;
        const active = total - completed;

        const percentage =
          total > 0
            ? Math.round((completed / total) * 100)
            : 0;

        setStats({
          total,
          completed,
          active,
          percentage,
        });
      } catch (error) {
        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    }

    if (token) {
      fetchTasks();
    }
  }, [token]);

  const initial = email ? email.charAt(0).toUpperCase() : '?';

  return (
    <main className={styles.profilePage}>
      <h2 className={styles.title}>My Profile</h2>

      <div className={styles.emblem}>
        <span>{initial}</span>
      </div>

      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>
          User Information
        </h3>

        <p className={styles.infoLabel}>Email</p>
        <p className={styles.email}>{email}</p>
      </section>

      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>
          Task Summary
        </h3>

        {isLoading && (
          <p className={styles.message}>Loading profile...</p>
        )}

        {error && (
          <p className={styles.error} role="alert">
            {error}
          </p>
        )}

        {!isLoading && !error && (
          <div className={styles.stats}>
            <p>Total tasks: <strong>{stats.total}</strong></p>
            <p>Completed tasks: <strong>{stats.completed}</strong></p>
            <p>Active tasks: <strong>{stats.active}</strong></p>
            <p>
              Completion percentage:{' '}
              <strong>{stats.percentage}%</strong>
            </p>
          </div>
        )}
      </section>
    </main>
  );
}

export default ProfilePage;