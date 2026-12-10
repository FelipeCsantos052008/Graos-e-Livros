import express from "express"
import db from "../db.js"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

const router = express.Router()

router.post("/cadastro", async (req,res) => {
    try {
      const { nome, email, senha } = req.body
  
      if (!nome || !email || !senha) {
          return res.status(400).json({message: "Faltando informações"})
      }
  
      const senhaHash = await bcrypt.hash(senha, 10)
      
      const criacao = await db.query("INSERT INTO usuarios(nome,email,senha) VALUES (?,?,?)", [nome, email, senhaHash])
  
      if (criacao.affectedRows > 0) {
          return res.status(200).json({ message: "Usúario criado com sucesso"})
      }
  
      return res.status(500).json({ message: "não foi possivel cadastrar" })
    } catch (erro) {
      if (erro.code == "ER_DUP_ENTRY") {
        return res.status(409).json({ message: "Usúario já cadastrado"})
      }
    }
})

router.post("/login", async (req,res) => {
  try {

    const cookieToken = req.cookies.token;

    if (!verificar_token(cookieToken)) {
      res.clearCookie("token", {
        path: "/",
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
      });
    }
    
    const { email, senha } = req.body
    if (!email || !senha) {
      return res.status(400).json({message: "Faltando informações"})
    }
    const query = await db.query("SELECT * FROM usuarios WHERE email = ?", [email])
    if (query.length === 0) {
      return res.status(400).json({message: "Usúario inexistente"})
    }

    const resultado = await bcrypt.compare(senha, query[0].senha)
    
    if (!resultado) {
      return res.status(401).json({
        message: "Acesso negado"
      })
    }

    const token = jwt.sign({
      id: query[0].id_usuario,
    }, process.env.SECRET,
      {
      expiresIn: "1h"
    })

    res.cookie("token", token, {
      httpOnly: true,
      sameSite: "lax",
      maxAge: 60 * 60 * 1000,
      path: "/",
      secure: process.env.NODE_ENV === "production"
    })
    
    return res.status(200).json({
      message: "Acesso autorizado",
    })
  } catch (erro) {
    console.log(erro)

    return res.status(500).json({
        message: "Erro interno no servidor"
      })
  }
})


function verificar_token(token) {
  if (typeof token === "string" && token.trim() !== "") {
    try {
      const payloadAtual = jwt.verify(token, process.env.JWT_SECRET, {
        algorithms: ["HS256"],
      });

      return true
    } catch {
      return false
    }
  }
  return false
}

export default router