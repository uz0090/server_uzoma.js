const express = require('express');
const app = express();

app.get('/home', (req, res) => {
    res.send('Welcome to the Home page');
});

app.get('/contact-us', (req, res) => {
    res.send('Contact us at: uzoma@gmail.com');
});

app.get('/about', (req, res) => {
    res.send('This is the About page');
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost${PORT}`);
});