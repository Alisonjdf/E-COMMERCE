import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  const style = {
    height: '100vh',
    backgroundImage: "url('/dre.jpg')", // imagem na pasta public
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    position: 'relative',
    color: 'white',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'column'
  };

  const overlayStyle = {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(218, 214, 9, 0.5)',
    zIndex: 1
  };

  const contentStyle = {
  position: 'relative',
  zIndex: 2,
  textAlign: 'center',
  color: 'white',
  textShadow: '2px 2px 4px black'
  };


  return (
    <div style={style}>
      <div style={overlayStyle}></div>
      <div style={contentStyle}>
        <h1 style={{color:'#f8b4b4'}}>E-commerce DRE</h1>
      
        <Link to="/login" style={{ textDecoration: 'none', marginTop: '20px' }}>
          <button
            type="button"
            style={{
              marginTop: '20px',
              padding: '10px 20px',
              fontSize: '16px',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Login
          </button>
        </Link>
      </div>
    </div>
  );
}

export default Home;
