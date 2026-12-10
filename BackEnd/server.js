import express from "express"
import cors from "cors"
import "dotenv/config"
import db from "./db.js"
import {seedLivros} from "./initiate.js"
import cookieParser from "cookie-parser"
import routerLogin from "./rotas/acesso.js"
import routerBooks from "./rotas/livros.js"
import path from "node:path"

seedLivros(db,1)

const app = express()

app.use(express.json())
app.use(cors({
  origin: ["http://localhost:3000", "http://127.0.0.1:3000"],
  methods: ["POST", "OPTIONS","GET"],
  allowedHeaders: ["Content-Type"],
  credentials: true
}))
app.use(cookieParser())

app.use(routerLogin)
app.use(routerBooks)
app.use("/home",express.static(path.join(import.meta.dirname,"../FrontEnd")))

app.listen(process.env.PORT, () => {
    console.log("Rodando na porta " + process.env.PORT)
})