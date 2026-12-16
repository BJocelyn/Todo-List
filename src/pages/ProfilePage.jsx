import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/useAuth';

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
          total > 0 ? Math.round((completed / total) * 100) : 0;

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

  return (
    <main>
      <h2>My Profile</h2>

      <section>
        <h3>User Information</h3>
        <p>Email: {email}</p>
      </section>

      <section>
        <h3>Task Summary</h3>

        {isLoading && <p>Loading profile...</p>}

        {error && <p role="alert">{error}</p>}

        {!isLoading && !error && (
          <>
            <p>Total tasks: {stats.total}</p>
            <p>Completed tasks: {stats.completed}</p>
            <p>Active tasks: {stats.active}</p>
            <p>Completion percentage: {stats.percentage}%</p>
          </>
        )}
      </section>
    </main>
  );
}

export default ProfilePage;