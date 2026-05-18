const express = require('express');
const app = express();
const sequelize = require('../config/database');
const userRoutes = require('./routes/userRoutes'); 

//middlewarea
app.use(express.json());

//routes
app.use('/api', userRoutes);

sequelize
.authenticate()
.then(() => {
    console.log('Banco de dados conectados com sucesso!.');
    app.listen(3000, () => console.log('Servidor rodando na porta 3000'));
})
.catch((err) => {
    console.error('Erro ao conectar ao banco de dados:', err);
});

