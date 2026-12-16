import { useSearchParams } from 'react-router';
import styles from './StatusFilter.module.css';

function StatusFilter() {
  const [searchParams, setSearchParams] = useSearchParams();

  const statusFilter = searchParams.get('status') || 'all';

  function handleStatusChange(event) {
    const newStatus = event.target.value;
    const newSearchParams = new URLSearchParams(searchParams);

    if (newStatus === 'all') {
      newSearchParams.delete('status');
    } else {
      newSearchParams.set('status', newStatus);
    }

    newSearchParams.set('page', '0');

    if (!newSearchParams.has('limit')) {
      newSearchParams.set('limit', '99');
    }

    setSearchParams(newSearchParams);
  }

  return (
    <div className={styles.filterContainer}>
      <label htmlFor="status-filter">Status</label>

      <select
        id="status-filter"
        value={statusFilter}
        onChange={handleStatusChange}
      >
        <option value="all">All</option>
        <option value="active">Active</option>
        <option value="completed">Completed</option>
      </select>
    </div>
  );
}

export default StatusFilter;