import { useState } from 'react';
import styles from './TodoInput.module.css';

// Props:
//   onAdd: (text: string) => void
//
// Local State:
//   inputValue: string
export default function TodoInput({ onAdd }) {
  const [inputValue, setInputValue] = useState('');

  function handleAdd() {
    if (inputValue.trim() !== '') {
      onAdd(inputValue.trim());
      setInputValue('');
    }
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') {
      handleAdd();
    }
  }

  return (
    <div className={styles.container}>
      <input
        type="text"
        className={styles.input}
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Tambahkan tugas baru..."
      />
      <button className={styles.button} onClick={handleAdd}>
        ➕ Tambah
      </button>
    </div>
  );
}
