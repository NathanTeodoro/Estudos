import React from 'react';
import urso from './assets/urso.png';

const About: React.FC = () => {
  return (
    <article id='sobre' className='about'>
      <img src={urso} alt='Esther Teodoro' />
      <div>
        <h2>Sobre mim</h2>
        <p>
          Sou professora dedicada e apaixonada por crianças, com formação voltada
          para a Educação Infantil e os anos iniciais do Ensino Fundamental.
          Acredito que cada criança aprende do seu jeito e no seu tempo, e meu
          papel é criar um ambiente acolhedor, lúdico e cheio de estímulos para
          que a aprendizagem aconteça com significado e alegria.
        </p>
        <small>Conheça minha formação e cursos de aperfeiçoamento.</small>
        <ul>
          <h3>Cursos e certificações</h3>
          <li>Mediação Escolar</li>
          <li>Aperfeiçoamento em Matemática</li>
          <li>Gestão Escolar</li>
          <li>Assistente Administrativo</li>
          <li>Práticas de alfabetização</li>
          <li>Alfabetização baseada na ciência</li>
          <li>Formação para Profissionais da Educação Infantil</li>
        </ul>
      </div>
    </article>
  );
};

export default About;
