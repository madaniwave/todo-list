import styles from './TodoItem.module.css';

export default function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <div className={styles.item}>
      <input
        type="checkbox"
        className={styles.checkbox}
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
      />
      <div className={styles.content}>
        <span
          className={`${styles.text} ${todo.completed ? styles.completed : ''}`}
          data-completed={todo.completed}
        >
          {todo.text}
        </span>
        <span className={styles.date}>{todo.createdAt}</span>
      </div>
      <button
        className={styles.deleteBtn}
        onClick={() => onDelete(todo.id)}
        aria-label="Hapus tugas"
      >
        🗑️
      </button>
    </div>
  );
}
