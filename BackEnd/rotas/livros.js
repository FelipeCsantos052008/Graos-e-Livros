import express from "express"
import db from "../db.js"
import jwt from "jsonwebtoken";

const router = express.Router()

router.get("/livros", async (req,res) => {
  const { genre, name, quantity, author, price,status, page } = req.query

  const page_index = Math.max(1, parseInt(page, 10) || 1)
  const limit = 30
  const offset = (page_index - 1) * limit

  const conditions= []
  const params= []

  if (genre) {
    conditions.push("genero = ?")
    params.push(genre)
  }

  if (name) {
    conditions.push("nome LIKE ?")
    params.push(`%${name}%`)
  }

  if (author) {
    conditions.push("autor LIKE ?")
    params.push(`%${author}%`)
  }

  if (status) {
    conditions.push("estado=?")
    params.push(status)
  }
  
  if (quantity !== undefined && quantity !== '') {
    conditions.push("quantidade >= ?")
    params.push(Number(quantity))
  }

  if (price !== undefined && price !== '') {
    conditions.push("preco <= ?")
    params.push(Number(price))
  }
  
  let where_clause = conditions.length > 0
  ? `WHERE ${conditions.join(" AND ")}` : ''

  let sql_query = `SELECT genero,nome,quantidade,sinopse,autor,preco,estado 
    FROM livros ${where_clause} LIMIT ? OFFSET ?`
  
  params.push(limit,offset)
  
  const query = await db.execute(sql_query, params)

  if (query.length === 0) {
    return res.status(404).json({
      message: "Nenhum livro encontrado"
    })
  }

  return res.status(200).json({
    message: "Livros encontrados",
    body: {
      found_books: query.length,
      books: query
    }
  })
})

router.post("/vender", async (req,res) => {
  const { genre, name, quantity, author, price, status, usuario } = req.body
  if (genre === null || name == null || quantity === null || author === null || price === null || status === null || usuario == null) {
    return res.status(400).json({message: "Faltando informações seu jumento"})
  }
  const decoded = jwt.verify(String(usuario), process.env.SECRET, { algorithms: ["HS256"] })
  const query = await db.query("INSERT INTO livros(genero,name,quantidade,autor,preco,status,vendedor) VALUES (?,?,?,?,?,?,?)", [genre,name,quantity,author,price,status,usuario])
})

export default router