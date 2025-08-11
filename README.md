
# SITE - SACRO SANTO ATELIE

Este é um projeto de um site para o Sacro Santo Ateliê, desenvolvido com tecnologias modernas para oferecer uma experiência de usuário fluida e responsiva. O site inclui funcionalidades de e-commerce, blog e páginas informativas.

## Funcionalidades

*   **Páginas Essenciais:** Home, Sobre, Contato, Loja, Carrinho, Detalhes do Produto, Blog e Post Individual do Blog.
*   **Navegação:** Implementação de `react-router-dom` para uma navegação eficiente entre as páginas.
*   **Componentes Reutilizáveis:** Estrutura de componentes bem definida para facilitar a manutenção e escalabilidade.
*   **Estilização Moderna:** Utilização de Tailwind CSS para um desenvolvimento rápido e responsivo, com animações fluidas via Framer Motion.
*   **Contexto de Carrinho:** Gerenciamento de estado do carrinho de compras com `CartContext`.
*   **Notificações:** Sistema de toasts para feedback ao usuário.
*   **Integração WhatsApp:** Botões de WhatsApp para contato direto.

## Tecnologias Utilizadas

*   **Frontend:** React.js
*   **Build Tool:** Vite
*   **Estilização:** Tailwind CSS, `tailwind-merge`, `tailwindcss-animate`
*   **Animações:** Framer Motion
*   **Componentes UI:** Radix UI (`@radix-ui/react-slot`, `@radix-ui/react-toast`)
*   **Roteamento:** React Router DOM
*   **Ícones:** Lucide React
*   **Gerenciamento de Pacotes:** npm (ou yarn)

## Estrutura do Projeto

SITE - SACRO SANTO ATELIE/
├── public/                 # Arquivos estáticos
├── src/                    # Código fonte da aplicação
│   ├── components/         # Componentes reutilizáveis
│   │   ├── ui/             # Componentes de UI (botões, cards, etc.)
│   │   └── ...
│   ├── context/            # Contextos da aplicação (ex: CartContext)
│   ├── data/               # Dados mockados (blog, produtos)
│   ├── pages/              # Páginas da aplicação (Home, Shop, Blog, etc.)
│   ├── App.jsx             # Componente principal da aplicação
│   ├── index.css           # Estilos globais
│   └── main.jsx            # Ponto de entrada da aplicação
├── index.html              # Arquivo HTML principal
├── package.json            # Dependências e scripts do projeto
├── postcss.config.js       # Configuração do PostCSS
├── tailwind.config.js     # Configuração do Tailwind CSS
└── vite.config.js          # Configuração do Vite


## Instalação

Para configurar e rodar o projeto localmente, siga os passos abaixo:

1.  **Clone o repositório:**
    ```bash
    git clone <URL_DO_REPOSITORIO>
    cd SITE-SACRO-SANTO-ATELIE
    ```

2.  **Instale as dependências:**
    ```bash
    npm install
    # ou
    yarn install
    ```

## Como Rodar o Projeto

Para iniciar o servidor de desenvolvimento:

```bash
npm run dev
# ou
yarn dev


Este `README.md` detalha as funcionalidades, tecnologias utilizadas, estrutura do projeto, instruções de instalação e como rodar/compilar o projeto. Ele fornece uma visão geral completa para qualquer pessoa que queira entender ou contribuir com o projeto.
