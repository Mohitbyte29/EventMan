import express from "express"
import dotenv from "dotenv"
dotenv.config()

const app = express();
app.use(express.json())
app.use(express.urlencoded({extended: true}))

const PORT = process.env.PORT || 3000;
app.get('/', (req, res) => {
    res.send("Heloo");
})

app.listen(PORT, () => {
    console.log(`Server is Listening at PORT ${PORT}`);
})

