import express from "express"
import cors from "cors"
import "dotenv/config"
import db from "./db.js"
import {seedLivros} from "./initiate.js"
import cookieParser from "cookie-parser"
import routerLogin from "./rotas/acesso.js"
import routerBooks from "./rotas/livros.js"

seedLivros(db,1)

const app = express()

app.use(express.json())
app.use(cors({
  origin: ["http://localhost:5000", "http://127.0.0.1:5000"],
  methods: ["POST", "OPTIONS"],
  allowedHeaders: ["Content-Type"],
  credentials: true
}))
app.use(cookieParser())

app.use(routerLogin)
app.use(routerBooks)

app.listen(process.env.PORT, () => {
    console.log("Rodando na porta " + process.env.PORT)
})