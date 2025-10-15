const express = require('express')
//ເອີ້ນໂມດູລ productRouter
const productRouter = require("./routes/product.route");
//
const app = express();
const port = 3000;

// root path - root endpoint
app.get('/', (req, res) => {
  res.send('Hello, are you crazy? ');
});

//ເອີ້ນໃຊ້ໂມດູລ router
app.use("/api/product", productRouter);
//
app.listen(port, () => {
    console.log(`Example app listening at http://localhost:${port}`);
});
