const express = require('express');
const path = require('path');
const data = require('./data');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => res.render('index', data));

app.use((req, res) => res.status(404).redirect('/'));

app.listen(PORT, () => console.log(`Portfolio: http://localhost:${PORT}`));
