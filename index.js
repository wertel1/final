const express = require('express');
const redis = require('redis');
const app = express();
const client = redis.createClient({ url: 'redis://redis:6379' });

client.connect().then(() => console.log('Connected to Redis'));

app.get('/', async (req, res) => {
    await client.incr('visits');
    const visits = await client.get('visits');
    res.send('Hello from Node.js! TOTAL VISITS COUNT: ' + visits);
});

app.listen(3000, () => console.log('App running on port 3000'));
