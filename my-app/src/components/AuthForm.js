import { useState } from 'react';

export default function AuthForm({ mode, onSwitchMode, onLoginSuccess }) {
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [signupConfirmPassword, setSignupConfirmPassword] = useState('');
  const [profilePicPreview, setProfilePicPreview] = useState(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleProfilePicChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfilePicPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleLoginSubmit = (event) => {
    event.preventDefault();
    setError('');
    setMessage('');

    if (!loginEmail || !loginPassword) {
      setError('Please enter both email and password.');
      return;
    }

    setMessage('Login successful! Redirecting to dashboard...');
    if (onLoginSuccess) {
      onLoginSuccess(loginEmail);
    }
  };

  const handleSignupSubmit = (event) => {
    event.preventDefault();
    setError('');
    setMessage('');

    if (!signupName || !signupEmail || !signupPassword || !signupConfirmPassword) {
      setError('Please fill in all fields.');
      return;
    }

    if (signupPassword !== signupConfirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setMessage('Signup submitted! You can now login.');
    onSwitchMode('login');
  };

  return (
    <div className="auth-container">
      <div className="auth-image-section">
        {profilePicPreview ? (
          <img src={profilePicPreview} alt="Profile" className="auth-profile-pic" />
        ) : (
          <div className="auth-profile-pic">👤</div>
        )}
        <h2>{mode === 'login' ? 'Welcome Back!' : 'Join the IT Career Center'}</h2>
        <p>{mode === 'login' ? 'Sign in to continue to your dashboard.' : 'Create your account to start training.'}</p>
      </div>

      <div className="auth-card">
        <div className="auth-header">
          <h1>{mode === 'login' ? 'Login' : 'Sign Up'}</h1>
          <p>{mode === 'login' ? 'Enter your credentials' : 'Register for your trainee portal'}</p>
        </div>

        <div className="auth-toggle">
          <button type="button" className={mode === 'login' ? 'active' : ''} onClick={() => onSwitchMode('login')}>
            Login
          </button>
          <button type="button" className={mode === 'signup' ? 'active' : ''} onClick={() => onSwitchMode('signup')}>
            Sign Up
          </button>
        </div>

        {mode === 'login' ? (
          <form className="auth-form" onSubmit={handleLoginSubmit}>
            <label>
              Email
              <input
                type="email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="you@example.com"
              />
            </label>
            <label>
              Password
              <input
                type="password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="Enter your password"
              />
            </label>
            <button className="auth-button" type="submit">
              Login
            </button>
          </form>
        ) : (
          <form className="auth-form" onSubmit={handleSignupSubmit}>
            <div className="profile-upload">
              <label htmlFor="profile-pic-input">
                {profilePicPreview ? (
                  <img src={profilePicPreview} alt="Profile Preview" className="profile-pic-preview" />
                ) : (
                  <div className="profile-pic-preview empty">📷</div>
                )}
              </label>
              <input id="profile-pic-input" type="file" accept="image/*" onChange={handleProfilePicChange} />
              <button type="button" className="upload-btn" onClick={() => document.getElementById('profile-pic-input').click()}>
                Upload Photo
              </button>
            </div>
            <label>
              Full Name
              <input
                type="text"
                value={signupName}
                onChange={(e) => setSignupName(e.target.value)}
                placeholder="Your full name"
              />
            </label>
            <label>
              Email
              <input
                type="email"
                value={signupEmail}
                onChange={(e) => setSignupEmail(e.target.value)}
                placeholder="you@example.com"
              />
            </label>
            <label>
              Password
              <input
                type="password"
                value={signupPassword}
                onChange={(e) => setSignupPassword(e.target.value)}
                placeholder="Create a password"
              />
            </label>
            <label>
              Confirm Password
              <input
                type="password"
                value={signupConfirmPassword}
                onChange={(e) => setSignupConfirmPassword(e.target.value)}
                placeholder="Confirm password"
              />
            </label>
            <button className="auth-button" type="submit">
              Sign Up
            </button>
          </form>
        )}

        {error && <div className="auth-message auth-error">{error}</div>}
        {message && <div className="auth-message auth-success">{message}</div>}
      </div>
    </div>
  );
}
