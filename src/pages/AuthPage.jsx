import { useState } from 'react';
import { useApp } from '../context/AppContext';
import '../styles/pages/AuthPage.css';

function AuthPage() {
  const { login, register, setPage } = useApp();
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [error, setError] = useState('');

  // Login fields
  const [loginUser, setLoginUser] = useState('');
  const [loginPass, setLoginPass] = useState('');

  // Register fields
  const [regUser, setRegUser] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPass, setRegPass] = useState('');
  const [regPass2, setRegPass2] = useState('');

  const handleLogin = () => {
    setError('');
    if (!loginUser.trim() || !loginPass.trim()) {
      setError('Completa todos los campos.');
      return;
    }
    const ok = login(loginUser, loginPass);
    if (ok) setPage('home');
    else setError('Credenciales inválidas.');
  };

  const handleRegister = () => {
    setError('');
    if (!regUser.trim() || !regEmail.trim() || !regPass.trim()) {
      setError('Completa todos los campos.');
      return;
    }
    if (regPass !== regPass2) {
      setError('Las contraseñas no coinciden.');
      return;
    }
    const ok = register(regUser, regEmail, regPass);
    if (ok) setPage('home');
    else setError('Error al registrarse.');
  };

  return (
    <div className="auth-page">
      <div className="auth-overlay">
        <div className="auth-card">
          <div className="auth-logo-wrap">
            <img src="insp/image_19.png" alt="La Casa del Carpintec" className="auth-logo" />
          </div>

          <div className="auth-tabs">
            <button
              className={`auth-tab ${mode === 'login' ? 'active' : ''}`}
              onClick={() => { setMode('login'); setError(''); }}
            >
              Iniciar sesión
            </button>
            <button
              className={`auth-tab ${mode === 'register' ? 'active' : ''}`}
              onClick={() => { setMode('register'); setError(''); }}
            >
              Registrarse
            </button>
          </div>

          {mode === 'login' ? (
            <div className="auth-form">
              <label className="auth-label">Nombre de usuario</label>
              <input
                className="auth-input"
                type="text"
                placeholder="Tu usuario"
                value={loginUser}
                onChange={(e) => setLoginUser(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
              />
              <label className="auth-label">Contraseña</label>
              <input
                className="auth-input"
                type="password"
                placeholder="Tu contraseña"
                value={loginPass}
                onChange={(e) => setLoginPass(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
              />
              {error && <p className="auth-error">{error}</p>}
              <button className="auth-btn" onClick={handleLogin}>
                INICIAR SESIÓN
              </button>
              <p className="auth-switch">
                ¿No tienes cuenta?{' '}
                <span onClick={() => { setMode('register'); setError(''); }}>
                  Regístrate aquí
                </span>
              </p>
            </div>
          ) : (
            <div className="auth-form">
              <label className="auth-label">Nombre de usuario</label>
              <input
                className="auth-input"
                type="text"
                placeholder="Elige un usuario"
                value={regUser}
                onChange={(e) => setRegUser(e.target.value)}
              />
              <label className="auth-label">Correo electrónico</label>
              <input
                className="auth-input"
                type="email"
                placeholder="tu@correo.com"
                value={regEmail}
                onChange={(e) => setRegEmail(e.target.value)}
              />
              <label className="auth-label">Contraseña</label>
              <input
                className="auth-input"
                type="password"
                placeholder="Mínimo 6 caracteres"
                value={regPass}
                onChange={(e) => setRegPass(e.target.value)}
              />
              <label className="auth-label">Confirmar contraseña</label>
              <input
                className="auth-input"
                type="password"
                placeholder="Repite tu contraseña"
                value={regPass2}
                onChange={(e) => setRegPass2(e.target.value)}
              />
              {error && <p className="auth-error">{error}</p>}
              <button className="auth-btn" onClick={handleRegister}>
                CREAR CUENTA
              </button>
              <p className="auth-switch">
                ¿Ya tienes cuenta?{' '}
                <span onClick={() => { setMode('login'); setError(''); }}>
                  Inicia sesión
                </span>
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AuthPage;
