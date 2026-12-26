import React from 'react';

const Project: React.FC<{
  tag: string;
  tagClass: string;
  title: string;
  text: string;
  icon: string;
}> = ({ tag, tagClass, title, text, icon }) => {
  return (
    <article className='project-card'>
      <span className={`project-tag ${tagClass}`}>{tag}</span>
      <span className='icon' aria-hidden='true'>
        {icon}
      </span>
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  );
};

const Works: React.FC = () => {
  return (
    <article id='trabalhos' className='works'>
      <h2 className='section-title'>Meus projetos educativos</h2>
      <p className='section-subtitle'>
        Atividades e materiais desenvolvidos para apoiar a alfabetização, a
        coordenação motora, a leitura e o desenvolvimento infantil de forma
        lúdica e eficaz.
      </p>
      <div className='works-grid'>
        <Project
          tag='Alfabetização'
          tagClass='tag-alfabetizacao'
          title='Jogo das Letras Mágicas'
          icon='🔤'
          text='Atividade interativa que associa cada letra do alfabeto a uma imagem e a seu som, ajudando as crianças a reconhecer as letras e dar os primeiros passos na leitura e escrita.'
        />
        <Project
          tag='Coordenação Motora'
          tagClass='tag-motora'
          title='Desenho e Traçado Criativo'
          icon='✏️'
          text='Fichas de traçado, recorte e colagem que desenvolvem a coordenação motora fina, a força da mão e o controle do lápis, preparando a criança para escrever com confiança.'
        />
        <Project
          tag='Leitura'
          tagClass='tag-leitura'
          title='Cantinho da Leitura'
          icon='📖'
          text='Sequência de histórias curtas com ilustrações coloridas e perguntas de compreensão, incentivando o gosto pelos livros, o vocabulário e a interpretação de texto desde cedo.'
        />
        <Project
          tag='Educação'
          tagClass='tag-educacao'
          title='Rotina e Brincadeiras de Aprendizagem'
          icon='🏫'
          text='Plano de atividades diárias que une brincadeira e conteúdo educativo, trabalhando noções de número, cores, formas, socialização e autonomia dos estudantes.'
        />
      </div>
    </article>
  );
};

export default Works;
