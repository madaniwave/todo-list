import styles from './Header.module.css';

export default function Header({ completedCount, totalCount }) {
  const progressWidth = totalCount === 0 ? 0 : (completedCount / totalCount) * 100;

  return (
    <header className={styles.header}>
      <h1 className={styles.title}>📝 To-Do List Daffa</h1>
      <p className={styles.summary}>
        {completedCount} tugas selesai dari {totalCount} total tugas
      </p>
      <div className={styles.progressContainer}>
        <div
          className={styles.progressBar}
          style={{ width: `${progressWidth}%` }}
          role="progressbar"
          aria-valuenow={progressWidth}
          aria-valuemin={0}
          aria-valuemax={100}
        />
      </div>
    </header>
  );
}
