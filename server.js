const express = require('express')

const app = express();
const PORT = 3000;

app.use(express.json());

app.get("/", (req, res) => {
    res.send("hello from NodeJS server!")
});

app.listen(PORT, () => { console.log(`Sever running on PORT ${PORT}`) })