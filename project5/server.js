import express from 'express';

const app = express();

app.use(express.static('./dist'));
app.use(express.json()); //allow express to parse json

// app.get('/', (req, res) => {
//     res.render('dist/index.html');
// })

app.listen(6700, '0.0.0.0', () => {
    console.log('http://localhost:6700')
})
