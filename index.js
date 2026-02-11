import express from 'express';
import morgan from 'morgan';
import fs from 'fs';
import swaggerUi from 'swagger-ui-express';

const swaggerDocument = JSON.parse(fs.readFileSync('./src/config/documentation.json', 'utf8'));
const app = express();
const PORT = 3000;
const swaggerOptions = {
    customCss: '.swagger-ui .topbar { display: none }',
    customSiteTitle: "Demo API"
};

app.use(express.json());

const accessLogStream = fs.createWriteStream('./access.log', { flags: 'a' });
app.use(morgan(':date[clf] => :method :url :status - :response-time ms', { stream: accessLogStream }));

app.get('/api', (req, res) => {
    res.send("Bienvenue à l'API de salutations !");
});

app.use('/api/docs',
        swaggerUi.serve,
        swaggerUi.setup(swaggerDocument, swaggerOptions));

app.listen(PORT, () => {
    console.log(`Serveur démarré sur http://localhost:${PORT}`);
});