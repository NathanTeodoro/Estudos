import React from 'react';
import Header from './header';
import Navbar from './navbar';
import About from './about';
import Experience from './exp';
import Works from './works';
import Contacts from './contacts';

const App: React.FC = () => {
  return (
    <>
      <Header title="Esther Teodoro" />
      <Navbar activeLink="home" />
      <main>
        <section id="home" className="hero">
          <About />
          <Experience />
        </section>
        <section id="trabalhos" className="works-section">
          <Works />
        </section>
        <section id="contato" className="contacts-section">
          <Contacts />
        </section>
      </main>
    </>
  );
};

export default App;
