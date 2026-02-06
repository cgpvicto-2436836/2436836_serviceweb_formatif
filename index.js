import express from 'express';
import morgan from 'morgan';
import fs from 'fs';
import salutationsRoutes from './src/routes/salutations.route.js';

const app = express();
const PORT = 3000;

app.use(express.json());

const accessLogStream = fs.createWriteStream('./access.log', { flags: 'a' });
app.use(morgan(':date[clf] => :method :url :status - :response-time ms', { stream: accessLogStream }));

app.get('/api', (req, res) => {
    res.send("Bienvenue à l'API de salutations !");
});

app.use('/api/salutations', salutationsRoutes);

app.listen(PORT, () => {
    console.log(`Serveur démarré sur http://localhost:${PORT}`);
});