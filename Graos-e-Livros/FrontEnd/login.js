const form = document.getElementById("form")

let texto = form.querySelector('[name="mensagem"]')
async function logar(event) {
  event.preventDefault()
  let data = new FormData(form)
  
  let email = data.get("email")
  let senha = data.get("senha")
  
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
      credentials: "include",
      body: JSON.stringify({
        email,
        senha
      })
    })

    const dados = await response.json()
    
    if (!response.ok) {
      texto.textContent = dados.message
      throw new Error(dados.message || "Erro")
    }
    
    texto.textContent = dados.message
    setTimeout(() => { window.location.href = "index.html"}, 3000)
  } catch (erro) {
    console.log(erro)
  }
}

form.addEventListener("submit",logar)