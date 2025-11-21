<h1>🚀 Micro Frontends - Sistema de Restaurante</h1>
<p>Este projeto é uma aplicação de micro frontends que simula um sistema de restaurante, composto por três módulos independentes: Container, Pedido e Cardápio.</p>

<h2>📋 Módulos do Projeto</h2>
<h3>🌐 Container (Branch: main)</h3>
<p></p>Módulo principal que orchesta a aplicação

Layout base e shell da aplicação

Gerencia a comunicação entre os micro frontends

Responsável pelo roteamento e carregamento dos módulos</p>

<h3>📝 Cardápio (Branch: cardapio)</h3>
<p>Exibe o catálogo de produtos disponíveis
Interface para seleção de itens</p>

<h3>🛒 Pedido (Branch: pedido)</h3>
<p>Histórico de pedidos do usuário</p>

<h1>🛠 Especificações Técnicas</h1>
<h2>Tecnologias Utilizadas</h2>
<p>-Framework: Next/React 18<br>
-Build Tool: Webpack 5 com Module Federation<br>
-Estilização: CSS Modules / Tailwind</p>

<h1>🚀 Como Executar o Projeto -  Executar Módulos Individualmente</h1>


<h2>Terminal 1 - Cardapio:</h2>
<p>git checkout cardapio<br>
cd cardapio-micro<br>
npm install<br>
npm run dev<br>
# Acesse: http://localhost:3001</p>

<h2>Terminal 2 - Pedido:</h2>
<p>git checkout pedido<br>
cd pedido-micro<br>
npm install<br>
npm run dev<br>
# Acesse: http://localhost:3002</p>

<h2>Terminal 3 - Container:</h2>
<p>git checkout main<br>
cd container<br>
npm install<br>
npm run dev<br>
# Acesse: http://localhost:3000</p>

<h1>🔧 Configuração do Module Federation</h1>
<div><img width="732" height="479" alt="webpack1" src="https://github.com/user-attachments/assets/26192c68-e025-4838-a3ea-047186311933" />
</div>
