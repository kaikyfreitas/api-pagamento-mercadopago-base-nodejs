require('dotenv').config();
const express = require('express');
const mercadopago = require('mercadopago');
const path = require('path');

const app = express();
// Usaremos uma porta diferente para evitar conflitos com o projeto anterior
const PORT = 4000; 

// Configura o SDK do Mercado Pago com seu Access Token
mercadopago.configure({
    access_token: process.env.MERCADOPAGO_ACCESS_TOKEN,
});

app.use(express.json());
app.use(express.static('public'));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Rota para criar a preferência de pagamento
app.post('/create_preference', async (req, res) => {
    const preference = {
        items: [
            {
                title: 'Produto Exemplo MP',
                unit_price: 1500, // Preço em centavos (R$ 15,00)
                quantity: 1,
            },
        ],
        // URLs de retorno
        back_urls: {
            success: `http://localhost:${PORT}/feedback.html`,
            failure: `http://localhost:${PORT}/feedback.html`,
            pending: `http://localhost:${PORT}/feedback.html`,
        },
        auto_return: 'approved', // Retorna automaticamente para a success_url se aprovado
    };

    try {
        const response = await mercadopago.preferences.create(preference);
        res.json({ id: response.body.id });
    } catch (error) {
        console.error('Erro ao criar preferência:', error);
        res.status(500).send('Erro interno do servidor.');
    }
});

app.listen(PORT, () => {
    console.log(`✅ Servidor rodando em http://localhost:${PORT}`);
});