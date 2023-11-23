# API Base para Pagamentos com Mercado Pago

![Node.js](https://img.shields.io/badge/Node.js-18.x-green?logo=nodedotjs)
![Express.js](https://img.shields.io/badge/Express.js-4.18-lightgrey?logo=express)
![Mercado Pago](https://img.shields.io/badge/Mercado%20Pago-API-009EE3?logo=mercadopago)
![License](https://img.shields.io/badge/license-MIT-blue.svg)

Uma aplicação base que demonstra a integração de um fluxo de pagamento utilizando o **Checkout Bricks** do Mercado Pago. O projeto consiste em um front-end (HTML estático) que renderiza o botão de pagamento e um back-end (Node.js/Express) que cria a preferência de pagamento via API.

## ✨ Features

-   **Checkout Bricks:** Utiliza a solução moderna do Mercado Pago para renderizar componentes de pagamento seguros e customizáveis no front-end.
-   **Preferência de Pagamento:** O back-end cria uma preferência que define os itens, preços e URLs de retorno.
-   **Gerenciamento de Credenciais:** Utiliza um arquivo `.env` para armazenar o Access Token (chave secreta) de forma segura.
-   **Página de Feedback:** Uma única página de retorno que exibe o status da transação (aprovado, pendente, falhou).

## 📦 Instalação e Configuração

1.  **Crie uma conta no Mercado Pago:**
    -   Vá para [mercadopago.com.br](https://mercadopago.com.br) e crie uma conta.
    -   No painel, vá para **Seu negócio > Configurações > Credenciais** e pegue suas credenciais de **teste**.

2.  **Clone o repositório e instale as dependências:**
    ```bash
    git clone <URL_DO_SEU_REPOSITORIO>
    cd api-pagamento-mercadopago-base-nodejs
    npm install
    ```

3.  **Configure suas credenciais:**
    -   Crie um arquivo `.env` na raiz e adicione seu **Access Token**:
      `MERCADOPAGO_ACCESS_TOKEN=TEST-xxxxxxxxxx`
    -   Abra `public/index.html` e insira sua **Public Key** na linha `const mp = new MercadoPago('TEST-xxxxxxxxxx');`.

## ▶️ Como Executar

```bash
npm run dev