import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();
    setError('');

    axios.post('http://127.0.0.1:8000/api/token/', {
      username,
      password,
    })
      .then((response) => {
        localStorage.setItem('token', response.data.access);
        navigate('/produtos');
      })
      .catch((err) => {
        console.error('Erro no login:', err);
        setError('Erro de usuário ou senha.');
      });
  };

  return (
    <div style={{ padding: '20px', maxWidth: '400px', margin: '0 auto' }}>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '10px' }}>
          <label>Usuário</label>
          <input
            type="text"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            style={{ display: 'block', width: '100%', padding: '8px', marginTop: '5px' }}
          />
        </div>

        <div style={{ marginBottom: '10px' }}>
          <label>Senha</label>
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            style={{ display: 'block', width: '100%', padding: '8px', marginTop: '5px' }}
          />
        </div>

        <button type="submit" style={{ padding: '8px 12px' }}>Entrar</button>
      </form>

      {error && <p style={{ color: 'crimson', marginTop: '10px' }}>{error}</p>}

      <p style={{ marginTop: '15px' }}>
        <Link to="/">Voltar para a Home</Link>
      </p>
    </div>
  );
}

export default Login;
