import React from 'react';
import abelha from './assets/bee.png';

const Experience: React.FC = () => {
  return (
    <article id='exp' className='exp'>
      <img src={abelha} alt='Experiência da professora' />
      <div>
        <h2>Minha experiência</h2>
        <p>
          Estou no sistema de ensino desde 2019, passando por escolas
          municipais na educação infantil e no Ensino Fundamental I.
          Ao longo dessa trajetória, atuei com participação,
          coparticipação e regência observada, sempre com foco no
          desenvolvimento integral das crianças.
        </p>
        <small>Conheça os locais onde já estagiei e trabalhei.</small>
        <ul>
          <h3>Estágios e trabalhos</h3>
          <li>Escolas municipais — Educação Infantil e Ensino Fundamental I (270h)</li>
          <li>C. M. Professora América Abdalla</li>
          <li>Professora Particular</li>
          <li>Professora de Reforço Escolar</li>
          <li>Estágio em Assistente Administrativo</li>
          <li>Professora Regente</li>
          <li>Educacional ETP</li>
          <li>Creche Escola Arte de Ensinar</li>
        </ul>
      </div>
    </article>
  );
};

export default Experience;
