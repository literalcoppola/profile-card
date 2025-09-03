import React, { useState } from 'react';
import './App.css';

function App() {
  // Estados para os campos do formulário
  const [name, setName] = useState('');
  const [title, setTitle] = useState('');
  const [bio, setBio] = useState('');

  return (
    <div className="container">
      {/* Seção do Formulário */}
      <div className="form-section">
        <h2>Cartão de Visita</h2>
        <label>Nome:</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Digite seu nome"
        />
        <label>Cargo ou Título:</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Digite seu cargo"
        />
        <label>Breve biografia:</label>
        <textarea
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          placeholder="Digite uma breve biografia (2-3 linhas)"
        />
        <button
          onClick={() => {
            setName('');
            setTitle('');
            setBio('');
          }}
        >
          Limpar Formulário
        </button>
      </div>s

      {/* Seção do Cartão de Perfil */}
      <div className="card-section">
        <div className="profile-card">
          <div className="banner"></div>
          <h3>{name || 'Nome do Usuário'}</h3>
          <p className="title">{title || 'Cargo ou Título'}</p>
          <p className="bio">{bio || 'Escreva uma breve biografia aqui.'}</p>
        </div>
      </div>
    </div>
  );
}

export default App;