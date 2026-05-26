import Home from './pages/Home.jsx';
import styles from './App.module.css';

function App() {
  return (
    <div className={styles.appWrapper}>
      <div className={styles.todoContainer}>
        <Home />
      </div>
    </div>
  );
}

export default App;
