# Esther Teodoro — Professora da Educação Infantil

Site institucional da professora Esther Teodoro, dedicado à educação infantil, alfabetização, coordenação motora, leitura e desenvolvimento infantil de forma lúdica e acolhedora.

O projeto é uma página única (single-page application) construída com **React**, **TypeScript** e **Vite**, com navegação suave entre as seções: Sobre mim, Experiência, Meus projetos educativos e Fale comigo.

---

## Sobre o projeto

Este site foi desenvolvido para apresentar o trabalho da professora Esther, formada e atuante na Educação Infantil e nos anos iniciais do Ensino Fundamental. A proposta é transmitir acolhimento, seriedade e alegria — exatamente o ambiente que ela busca criar com as crianças.

As cores escolhidas (amarelo, laranja e roxo) remetem à infância, à criatividade e ao aprendizado, e o layout é totalmente responsivo, funcionando bem em celulares, tablets e computadores.

---

## O que você encontra no site

### 1. Cabeçalho (Home)
Foto da professora, nome, identificação como "Professora da Educação Infantil" e uma frase resumindo as áreas de atuação: alfabetização, leitura, coordenação motora e educação.

### 2. Sobre mim
Texto de apresentação da filosofia de ensino e lista de cursos e certificações, como Mediação Escolar, Aperfeiçoamento em Matemática, Gestão Escolar, Assistente Administrativo, Práticas de alfabetização, Alfabetização baseada na ciência e Formação para Profissionais da Educação Infantil.

### 3. Experiência
Trajetória profissional desde 2019, passando por escolas municipais na educação infantil e no Ensino Fundamental I, estágios, atuação como professora regente, reforço escolar, assistente administrativo e creche.

### 4. Meus projetos educativos
Quatro cards destacando materiais e atividades desenvolvidos:

| Projeto | Área | O que trabalha |
|---------|------|----------------|
| Jogo das Letras Mágicas | Alfabetização | Reconhecimento de letras, sons, primeiros passos na leitura e escrita |
| Desenho e Traçado Criativo | Coordenação Motora | Motora fina, força da mão, controle do lápis, recorte e colagem |
| Cantinho da Leitura | Leitura | Histórias curtas, vocabulário, interpretação de texto, gosto pelos livros |
| Rotina e Brincadeiras de Aprendizagem | Educação | Números, cores, formas, socialização e autonomia dos estudantes |

### 5. Fale comigo
Formulário de contato com nome, e-mail e mensagem, pronto para ser integrado a um serviço de envio de e-mails (EmailJS). Após o envio, o usuário recebe uma confirmação na tela.

---

## Tecnologias utilizadas

- [React](https://reactjs.org/) — interface de usuário
- [TypeScript](https://www.typescriptlang.org/) — tipagem estática
- [Vite](https://vitejs.dev/) — build tool e servidor de desenvolvimento
- [React Router DOM](https://reactrouter.com/) — roteamento
- [React Icons](https://react-icons.github.io/react-icons/) — ícones (FaHome, FaInfo, FaChalkboardTeacher, GrWorkshop, MdContactMail)
- [EmailJS](https://www.emailjs.com/) — envio de formulário por e-mail (integração preparada)
- CSS puro com variáveis CSS (suporte a tema claro/escuro)

---

## Estrutura de pastas

```
esther/
├── public/
│   ├── images/
│   │   └── lapis.png
│   └── vite.svg
├── src/
│   ├── assets/
│   │   ├── bee.png
│   │   ├── dog.png
│   │   ├── lapis.png
│   │   ├── urso.png
│   │   └── pencil-svgrepo-com.svg
│   ├── about.tsx
│   ├── App.css
│   ├── App.tsx
│   ├── contacts.tsx
│   ├── exp.tsx
│   ├── header.tsx
│   ├── index.css
│   ├── main.tsx
│   ├── navbar.tsx
│   ├── vite-env.d.ts
│   └── works.tsx
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── vite.config.ts
├── .eslintrc.cjs
└── README.md
```

---

## Como rodar localmente

### Pré-requisitos
- [Node.js](https://nodejs.org/) instalado (versão 18 ou superior recomendada)
- [npm](https://www.npmjs.com/) (vem com o Node.js)

### Passos

1. Clone o repositório:

```bash
git clone https://github.com/seu-usuario/esther.git
cd esther
```

2. Instale as dependências:

```bash
npm install
```

3. Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

O site estará disponível em `http://localhost:5173` (ou outra porta indicada no terminal).

### Outros scripts úteis

| Comando | O que faz |
|---------|-----------|
| `npm run dev` | Inicia o servidor de desenvolvimento com recarregamento rápido |
| `npm run build` | Gera a versão de produção otimizada na pasta `dist/` |
| `npm run lint` | Executa o ESLint para verificar problemas de código |
| `npm run preview` | Abre uma pré-visualização local do build de produção |

---

## Personalização

### Imagens
As imagens ficam em `src/assets/`. Para trocar a foto da professora no cabeçalho, edite `src/header.tsx` e aponte para a sua imagem. Para as seções Sobre e Experiência, edite respectivamente `src/about.tsx` e `src/exp.tsx`.

### Cores
As cores estão definidas em variáveis CSS no arquivo `src/index.css`, dentro de `:root`. Você pode alterar `--primary`, `--secondary`, `--accent`, `--text` e `--background` para combinar com a identidade visual desejada.

### Formulário de contato
O envio de e-mail usa o EmailJS. Em `src/contacts.tsx`, substitua os placeholders `'service_id'`, `'template_id'` e `'user_id'` pelos valores reais da sua conta EmailJS:

```tsx
emailjs.sendForm('SEU_SERVICE_ID', 'SEU_TEMPLATE_ID', e.target, 'SEU_PUBLIC_KEY')
```

---

## Licença

Este projeto está sob a licença MIT. Sinta-se livre para usar, adaptar e compartilhar.

---

Desenvolvido com carinho para a profissão mais importante do mundo: ensinar crianças. 💛📚✏️
