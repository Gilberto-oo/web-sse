const express = require('express');
const path = require('path');


const YahooFinance = require('yahoo-finance2').default;
const yahooFinance = new YahooFinance();

const app = express();


app.use(express.static(path.join(__dirname)));


app.get('/cotacoes', (req, res) => {
    
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.flushHeaders(); 

    
    const enviarPrecosReais = async () => {
        try {
            
            const apple = await yahooFinance.quote('AAPL');
            const google = await yahooFinance.quote('GOOG');
            const tesla = await yahooFinance.quote('TSLA');

            
            const dados = {
                AAPL: apple.regularMarketPrice.toFixed(2),
                GOOG: google.regularMarketPrice.toFixed(2),
                TSLA: tesla.regularMarketPrice.toFixed(2)
            };

            
            res.write(`data: ${JSON.stringify(dados)}\n\n`);
            console.log("Preços reais enviados:", dados);
            
        } catch (erro) {
            console.error("Erro ao buscar dados na internet:", erro.message);
        }
    };

    
    enviarPrecosReais();

    
    const intervalo = setInterval(enviarPrecosReais, 5000);

    
    req.on('close', () => {
        clearInterval(intervalo);
        console.log('Cliente desconectado.');
        res.end();
    });
});


app.listen(3000, () => {
    console.log('Servidor com DADOS REAIS a correr em http://localhost:3000');
});