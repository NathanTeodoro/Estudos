import React from 'react';
import lapis from './assets/lapis.png';

interface HeaderProps {
  title: string;
}

const Header: React.FC<HeaderProps> = ({ title }) => {
  return (
    <header id='home' className='header'>
      <div className='header-container'>
        <img src={lapis} alt='Esther Teodoro - Professora' />
        <h1>{title}</h1>
        <div className='badge'>Professora da Educação Infantil</div>
        <p>Alfabetização • Leitura • Coordenação Motora • Educação</p>
      </div>
    </header>
  );
};

export default Header;
