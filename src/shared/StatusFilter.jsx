import { useSearchParams } from 'react-router';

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

    // Reset pagination when the filter changes
    newSearchParams.set('page', '0');

    // Use 99 as the default limit
    if (!newSearchParams.has('limit')) {
      newSearchParams.set('limit', '99');
    }

    setSearchParams(newSearchParams);
  }

  return (
    <div>
      <label htmlFor="status-filter">Filter by status:</label>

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