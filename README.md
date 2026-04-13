# PI 5º DSM

Este projeto consiste em uma aplicação móvel educativa focada no ensino de matemática através de gamificação. O sistema permite que os alunos assistam a aulas, realizem exercícios, acumulem pontos e participem de um ranking competitivo divididos por equipes.

O projeto é composto por um aplicativo mobile desenvolvido em React Native e uma API REST local que gerencia a autenticação, progresso dos alunos e banco de dados.

## Tecnologias Utilizadas

O desenvolvimento foi realizado utilizando a IDE Visual Studio Code (VSCode) e o terminal de comando do Windows (CMD).

### Frontend (Mobile)
- React Native (Framework principal)
- Expo (Plataforma de desenvolvimento)
- Axios (Cliente HTTP para comunicação com a API)
- React Navigation (Navegação entre telas)
- Async Storage (Armazenamento local de dados)

### Backend (API)
- Node.js (Ambiente de execução)
- Express (Framework para servidor web)
- SQLite3 (Banco de dados relacional)
- BCrypt (Criptografia de senhas)
- JWT (JsonWebToken para autenticação segura)
- CORS (Controle de acesso HTTP)

## Pré-requisitos

Para executar este projeto, você precisará ter instalado em sua máquina:
- Node.js (Versão LTS recomendada)
- Gerenciador de pacotes NPM (instalado junto com o Node)
- Dispositivo físico com o app "Expo Go" instalado ou um emulador Android configurado.

## Instalação e Execução

Siga os passos abaixo utilizando o terminal do Windows (CMD) para configurar e rodar o projeto.

### 1. Configuração do Backend

O backend é responsável por gerenciar o banco de dados e as regras de negócio.

1. Abra o terminal (CMD).
2. Navegue até a pasta onde está o código do servidor (exemplo: `cd backend`).
3. Instale as dependências do projeto executando o comando:
   
   npm install

4. Inicie o servidor:

   node server.js

5. O terminal exibirá a mensagem indicando que o servidor está rodando na porta 3000 e conectado ao banco de dados SQLite. Mantenha esta janela do terminal aberta.

### 2. Configuração do Frontend

1. Abra uma nova janela do terminal (CMD).
2. Navegue até a pasta raiz do projeto mobile.
3. Instale as dependências executando:

   npm install

4. Configuração de IP:
   - Abra o arquivo `src/services/api.js` no VSCode.
   - Localize a linha que define a `baseURL`.
   - Substitua o endereço IP pelo endereço IPv4 da sua máquina local (você pode descobrir digitando `ipconfig` no terminal).
   - Exemplo: `http://192.168.1.15:3000`.

5. Inicie a aplicação com o Expo:

   npx expo start

6. Um QR Code será exibido. Leia-o com o aplicativo Expo Go no seu celular ou pressione "a" para abrir no emulador Android.

## Estrutura do Projeto

- /src: Contém todo o código fonte do aplicativo.
  - /screens: Telas da aplicação (Login, Home, Aulas, Ranking, etc).
  - /services: Configuração da API e chamadas HTTP.
  - /assets: Imagens e recursos visuais.
- /backend: Contém o código do servidor.
  - server.js: Arquivo principal da API e rotas.
  - database.js: Configuração e inicialização do banco de dados SQLite.

## Integrantes do Projeto

- Amanda Fonseca
- Ayrton Pereira
- Bianca Bomfim
- Danilo Paulino
- Paulo Perez
