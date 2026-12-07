import express from "express"
import db from "../db.js"

const router = express.Router()

router.get("/livros", async (req,res) => {
  const { genre, name, quantity, synopsis, author, page } = req.query
  db.execute("SELECT genero,nome,quantidade,sinopse,autor,preco FROM livros WHERE genero = ? and  LIMIT 30 OFFSET ?", [])
  
})

export default router