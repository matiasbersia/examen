const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;
const Routes = require('./routes/rutas'); 
const cors = require('cors');

app.use(cors());
app.use(express.json());
app.use('/', Routes);


app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
