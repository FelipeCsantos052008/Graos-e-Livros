const form = document.getElementById("form")

let texto = form.querySelector('[name="mensagem"]')
async function logar(event) {
  event.preventDefault()
  let data = new FormData(form)
  
  let email = data.get("email")
  let senha = data.get("senha")

  if (localStorage.getItem("token") !== null) {
    texto.textContent = "Já logado"
    return
  }
  
  try {
    if (email == null || senha == null) {
      texto.textContent = "Email ou Senha ausente"
      return
    }
    const response = await fetch("http://localhost:3000/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        email: email,
        senha: senha
      })
    })

    const dados = await response.json()
    
    if (response.ok) {
      localStorage.setItem("token", dados.token)
      console.log(dados.message)
      window.location.href = "index.html"
    } else {
      texto.textContent = dados.message
      throw new Error(dados.message || "Erro")
    }
  } catch (erro) {
    console.log(erro)
  }
}

form.addEventListener("submit",logar)