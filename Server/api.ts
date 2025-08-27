import express from 'express';
const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Hello World');
});

app.get('/api/data', (req, res) => {
    res.json({ message: 'Hello from server!', timestamp: new Date().toISOString() });
});

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});