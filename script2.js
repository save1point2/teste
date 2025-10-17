// Função de cadastro
function cadastrarUsuario() {
  const nome = document.getElementById("nomeCadastro").value;
  const email = document.getElementById("emailCadastro").value;
  const senha = document.getElementById("senhaCadastro").value;

  if (!nome || !email || !senha) {
    alert("Preencha todos os campos!");
    return;
  }

  // Pega lista existente ou cria nova
  let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

  // Verifica se já existe o email
  const existe = usuarios.find((u) => u.email === email);
  if (existe) {
    alert("E-mail já cadastrado!");
    return;
  }

  // Adiciona novo usuário
  usuarios.push({ nome, email, senha });
  localStorage.setItem("usuarios", JSON.stringify(usuarios));

  alert("Cadastro realizado com sucesso!");
  window.location.href = "login.html";
}

// Função de login
function fazerLogin() {
  const email = document.getElementById("emailLogin").value;
  const senha = document.getElementById("senhaLogin").value;

  const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

  const usuario = usuarios.find((u) => u.email === email && u.senha === senha);

  if (usuario) {
    localStorage.setItem("usuarioLogado", JSON.stringify(usuario));
    alert("Login realizado com sucesso!");
    window.location.href = "inicio.html";
  } else {
    alert("E-mail ou senha incorretos!");
  }
}

// Verifica se o usuário está logado ao entrar na página protegida
function verificarLogin() {
  const usuarioLogado = JSON.parse(localStorage.getItem("usuarioLogado"));
  if (!usuarioLogado) {
    window.location.href = "inicio.html";
  } else {
    document.getElementById("nomeUsuario").textContent = usuarioLogado.nome;
  }
}

// Função de logout
function sair() {
  localStorage.removeItem("usuarioLogado");
  window.location.href = "login.html";
}
