import TodoItem from '../TodoItem/TodoItem.jsx';
import styles from './TodoList.module.css';

const FILTERS = [
  { label: 'Semua', value: 'semua' },
  { label: 'Aktif', value: 'aktif' },
  { label: 'Selesai', value: 'selesai' },
];

export default function TodoList({ todos, activeFilter, onToggle, onDelete, onFilterChange }) {
  return (
    <div className={styles.container}>
      <div className={styles.filterTabs}>
        {FILTERS.map(({ label, value }) => {
          const isActive = activeFilter === value;
          return (
            <button
              key={value}
              className={`${styles.tab} ${isActive ? styles.tabActive : styles.tabInactive}`}
              onClick={() => onFilterChange(value)}
              data-active={isActive}
            >
              {label}
            </button>
          );
        })}
      </div>

      {todos.length === 0 ? (
        <p className={styles.emptyMessage}>Belum ada tugas! Yuk tambahkan 🎉</p>
      ) : (
        <div className={styles.list}>
          {todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={onToggle}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}
