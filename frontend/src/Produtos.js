import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function Produtos() {
  const [produtos, setProdutos] = useState([]);

  const getImagemUrl = (imagem) => {
    if (!imagem) return null;
    if (imagem.startsWith('http://') || imagem.startsWith('https://')) {
      return imagem;
    }
    if (imagem.startsWith('/media/')) {
      return `http://127.0.0.1:8000${imagem}`;
    }
    return `http://127.0.0.1:8000/media/${imagem}`;
  };

  useEffect(() => {
    axios.get('http://127.0.0.1:8000/api/produtos/')
      .then((response) => setProdutos(response.data))
      .catch((error) => console.error('Erro ao buscar produtos:', error));
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      <h2>Catálogo de Produtos</h2>
      <p><Link to="/">Voltar para a Home</Link></p>
      {produtos.length === 0 ? (
        <p>Nenhum produto encontrado.</p>
      ) : (
        produtos.map((produto) => (
          <div 
            key={produto.id} 
            style={{ 
              border: '1px solid #ccc', 
              padding: '10px', 
              marginBottom: '10px',
              maxWidth: '250px'
            }}
          >
            <h3>{produto.nome}</h3>
            <p>{produto.descricao}</p>
            <p><strong>Preço:</strong> R$ {produto.preco}</p>
            <p><strong>Estoque:</strong> {produto.estoque}</p>

            {produto.imagem && (
              <img 
                src={getImagemUrl(produto.imagem)}
                alt={produto.nome} 
                style={{ 
                  width: '100%', 
                  height: '200px', 
                  objectFit: 'cover', 
                  marginTop: '10px' 
                }} 
              />
            )}
          </div>
        ))
      )}
      <p><Link to="/login">Ir para Login</Link></p> 
    </div>
  );
}

export default Produtos;
