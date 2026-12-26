import React, { useState } from 'react';
import dog from './assets/dog.png';

const Contacts: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('sending');
    // Placeholder da integração com EmailJS. Configure service_id, template_id e publicKey.
    setTimeout(() => {
      setStatus('success');
    }, 1200);
  };

  if (status === 'success') {
    return (
      <article id='contato' className='contacts'>
        <div className='ctext'>
          <h2>Mensagem enviada!</h2>
          <p>Obrigado pelo contato, em breve responderei. 💛</p>
        </div>
        <img src={dog} alt='Confirmação' />
        <button className='back-btn' onClick={() => setStatus('idle')}>
          Enviar outra mensagem
        </button>
      </article>
    );
  }

  return (
    <article id='contato' className='contacts'>
      <div className='ctext'>
        <h2>Fale comigo</h2>
        <p>Quer agendar uma aula, conhecer meus projetos ou conversar sobre educação infantil? Mande uma mensagem!</p>
      </div>
      <form onSubmit={sendEmail}>
        <input
          type='text'
          name='name'
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder='Seu nome'
          required
          disabled={status === 'sending'}
        />
        <input
          type='email'
          name='email'
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder='Seu e-mail'
          required
          disabled={status === 'sending'}
        />
        <textarea
          name='message'
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder='Sua mensagem'
          required
          disabled={status === 'sending'}
        />
        <button type='submit' disabled={status === 'sending'}>
          {status === 'sending' ? 'Enviando…' : 'Enviar mensagem'}
        </button>
      </form>
      <img src={dog} alt='Amiguinho' />
    </article>
  );
};

export default Contacts;
