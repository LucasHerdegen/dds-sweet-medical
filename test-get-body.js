import express from 'express';
const app = express();
app.use(express.json());
app.get('/test', (req, res) => {
  res.json({ body: req.body });
});
app.listen(3000, () => console.log('Listening'));
