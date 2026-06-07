import { useState, useEffect } from 'react';
import './App.css';
import AuthForm from './components/AuthForm';
import Dashboard from './components/Dashboard';

function App() {
  const [mode, setMode] = useState('login');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState('');

  useEffect(() => {
    document.body.classList.toggle('no-scroll', !isLoggedIn);
    return () => document.body.classList.remove('no-scroll');
  }, [isLoggedIn]);

  const handleLoginSuccess = (email) => {
    setUserName(email);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserName('');
    setMode('login');
  };

  return (
    <div className="App">
      {isLoggedIn ? (
        <Dashboard userName={userName} onLogout={handleLogout} />
      ) : (
        <AuthForm mode={mode} onSwitchMode={setMode} onLoginSuccess={handleLoginSuccess} />
      )}
    </div>
  );
}

export default App;
