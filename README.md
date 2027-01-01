# SynthHive — Landing Page

Studio de Audiovisual & Jogos. Stack: **React + Vite**.

## Instalação e execução

```bash
npm install
npm run dev
```

Acesse em http://localhost:5173

## Build para produção

```bash
npm run build
npm run preview
```

## Estrutura do projeto

```
synthhive/
├── index.html
├── vite.config.js
├── package.json
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css          ← todo o visual (cores, tipografia, responsivo)
    ├── data/
    │   └── site.js        ← textos, projetos, serviços, e-mail e redes
    ├── assets/projetos/   ← imagens dos projetos
    └── components/
        ├── Nav.jsx
        ├── Hero.jsx       ← carrossel com os projetos marcados como featured
        ├── Works.jsx
        ├── About.jsx
        ├── Services.jsx
        ├── Contact.jsx
        └── Footer.jsx
```

Para trocar textos, adicionar projetos ou ligar as redes sociais, edite só `src/data/site.js`.
