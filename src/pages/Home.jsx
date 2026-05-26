import { useState, useEffect } from 'react';
import Header from '../components/Header/Header.jsx';
import TodoInput from '../components/TodoInput/TodoInput.jsx';
import TodoList from '../components/TodoList/TodoList.jsx';
import styles from './Home.module.css';

export default function Home() {
  // Ambil data todos dari localStorage saat pertama kali dibuka
  const [todos, setTodos] = useState(() => {
    const data = localStorage.getItem('todos');
    if (data) {
      return JSON.parse(data);
    }
    return [];
  });

  // State untuk filter aktif: 'semua', 'aktif', atau 'selesai'
  const [activeFilter, setActiveFilter] = useState('semua');

  // Simpan todos ke localStorage setiap kali todos berubah
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  // Tambah tugas baru
  function handleAdd(text) {
    if (text.trim() === '') return;
    const newTodo = {
      id: Date.now(),
      text: text.trim(),
      completed: false,
      createdAt: new Date().toLocaleDateString('id-ID'),
    };
    setTodos([...todos, newTodo]);
  }

  // Toggle selesai / belum selesai
  function handleToggle(id) {
    const updated = todos.map(function (todo) {
      if (todo.id === id) {
        return { ...todo, completed: !todo.completed };
      }
      return todo;
    });
    setTodos(updated);
  }

  // Hapus satu tugas
  function handleDelete(id) {
    const updated = todos.filter(function (todo) {
      return todo.id !== id;
    });
    setTodos(updated);
  }

  // Hapus semua tugas yang sudah selesai
  function handleDeleteCompleted() {
    const updated = todos.filter(function (todo) {
      return todo.completed === false;
    });
    setTodos(updated);
  }

  // Ganti filter
  function handleFilterChange(filter) {
    setActiveFilter(filter);
  }

  // Hitung jumlah tugas selesai dan total
  const completedCount = todos.filter(function (t) {
    return t.completed === true;
  }).length;
  const totalCount = todos.length;

  // Filter todos sesuai tab yang aktif
  let filteredTodos = todos;
  if (activeFilter === 'aktif') {
    filteredTodos = todos.filter(function (todo) {
      return todo.completed === false;
    });
  } else if (activeFilter === 'selesai') {
    filteredTodos = todos.filter(function (todo) {
      return todo.completed === true;
    });
  }

  return (
    <div className={styles.container}>
      <Header completedCount={completedCount} totalCount={totalCount} />
      <TodoInput onAdd={handleAdd} />
      <button
        className={styles.deleteCompletedBtn}
        onClick={handleDeleteCompleted}
        disabled={completedCount === 0}
      >
        🗑️ Hapus Semua Selesai
      </button>
      <TodoList
        todos={filteredTodos}
        activeFilter={activeFilter}
        onToggle={handleToggle}
        onDelete={handleDelete}
        onFilterChange={handleFilterChange}
      />
    </div>
  );
}
