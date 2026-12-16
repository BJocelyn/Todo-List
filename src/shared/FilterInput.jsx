import styles from './FilterInput.module.css';

function FilterInput({ filterTerm, onFilterChange }) {
  return (
    <div className={styles.searchContainer}>
      <label className={styles.searchLabel} htmlFor="filterInput">
        Search todos
      </label>

      <input
        className={styles.searchInput}
        id="filterInput"
        type="search"
        value={filterTerm}
        onChange={(event) => onFilterChange(event.target.value)}
        placeholder="Search by title..."
      />
    </div>
  );
}

export default FilterInput;