import express from "express"
import cors from "cors"
import "dotenv/config"
import routerLogin from "./rotas/acesso.js"
import routerBooks from "./rotas/livros.js"

const app = express()

app.use(express.json())
app.use(cors({
  origin: ["http://localhost:5000", "http://127.0.0.1:5000"],
  methods: ["POST", "OPTIONS"],
  allowedHeaders:["Content-Type"],
}))
app.use(routerLogin)
app.use(routerBooks)

app.listen(process.env.PORT, () => {
    console.log("Rodando na porta " + process.env.PORT)
})