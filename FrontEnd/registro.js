let form = document.getElementById("form-cadastro")


let texto = form.querySelector('[name="mensagem"]')

async function cadastrar(event) {
  event.preventDefault()
  let formData = new FormData(form)
  let nome = formData.get("nome")
  let email = formData.get("email")
  let senha = formData.get("senha")
  if (nome == null || senha == null || email == null) {
    texto.textContent = "Faltando informações"
  }
  
  const response = await fetch("http://localhost:3000/cadastro", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      nome: nome,
      email: email,
      senha: senha
    })
  })

  let reqData = await response.json()
  
  if (response.ok) {
    texto.textContent = reqData.message
    setTimeout(()=>{window.location.href = "login.html"},3000)
  } else {
    texto.textContent = reqData.message
  }
}

form.addEventListener("submit", cadastrar)