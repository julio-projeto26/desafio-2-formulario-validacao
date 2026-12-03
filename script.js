const form = document.getElementById("cadastroForm");

const fields = {
  nome: document.getElementById("nome"),
  cpf: document.getElementById("cpf"),
  email: document.getElementById("email"),
  telefone: document.getElementById("telefone"),
  nascimento: document.getElementById("nascimento"),
  termos: document.getElementById("termos")
};

function digits(value) {
  return value.replace(/\D/g, "");
}

function showError(fieldName, message) {
  const input = fields[fieldName];
  const error = document.getElementById(`${fieldName}Error`);
  error.textContent = message;
  if (input) input.classList.toggle("invalid", Boolean(message));
}

function validarCPF(cpf) {
  cpf = digits(cpf);
  if (cpf.length !== 11 || /^([0-9])\1{10}$/.test(cpf)) return false;

  let soma = 0;
  for (let i = 0; i < 9; i++) soma += Number(cpf[i]) * (10 - i);
  let resto = (soma * 10) % 11;
  if (resto === 10) resto = 0;
  if (resto !== Number(cpf[9])) return false;

  soma = 0;
  for (let i = 0; i < 10; i++) soma += Number(cpf[i]) * (11 - i);
  resto = (soma * 10) % 11;
  if (resto === 10) resto = 0;
  return resto === Number(cpf[10]);
}

function validarEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

function validarTelefone(telefone) {
  const numero = digits(telefone);
  return numero.length === 10 || numero.length === 11;
}

function validarNascimento(data) {
  if (!data) return false;
  const nascimento = new Date(`${data}T00:00:00`);
  const hoje = new Date();
  if (Number.isNaN(nascimento.getTime()) || nascimento > hoje) return false;

  let idade = hoje.getFullYear() - nascimento.getFullYear();
  const fezAniversario =
    hoje.getMonth() > nascimento.getMonth() ||
    (hoje.getMonth() === nascimento.getMonth() &&
     hoje.getDate() >= nascimento.getDate());

  if (!fezAniversario) idade--;
  return idade >= 0 && idade <= 120;
}

function validarFormulario() {
  let valido = true;
  document.getElementById("successMessage").textContent = "";

  const nomeValido = fields.nome.value.trim().length >= 3;
  showError("nome", nomeValido ? "" : "Informe seu nome completo.");
  valido = nomeValido && valido;

  const cpfValido = validarCPF(fields.cpf.value);
  showError("cpf", cpfValido ? "" : "Digite um CPF válido.");
  valido = cpfValido && valido;

  const emailValido = validarEmail(fields.email.value.trim());
  showError("email", emailValido ? "" : "Digite um e-mail válido.");
  valido = emailValido && valido;

  const telefoneValido = validarTelefone(fields.telefone.value);
  showError("telefone", telefoneValido ? "" : "Digite um telefone com DDD.");
  valido = telefoneValido && valido;

  const nascimentoValido = validarNascimento(fields.nascimento.value);
  showError("nascimento", nascimentoValido ? "" : "Informe uma data válida, que não seja futura.");
  valido = nascimentoValido && valido;

  const termosValido = fields.termos.checked;
  showError("termos", termosValido ? "" : "É necessário aceitar os termos.");
  valido = termosValido && valido;

  return valido;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (validarFormulario()) {
    document.getElementById("successMessage").textContent =
      "Cadastro validado com sucesso!";
    form.reset();
  }
});

// Máscaras simples para facilitar o preenchimento.
fields.cpf.addEventListener("input", () => {
  let value = digits(fields.cpf.value).slice(0, 11);
  value = value.replace(/(\d{3})(\d)/, "$1.$2");
  value = value.replace(/(\d{3})(\d)/, "$1.$2");
  value = value.replace(/(\d{3})(\d{1,2})$/, "$1-$2");
  fields.cpf.value = value;
});

fields.telefone.addEventListener("input", () => {
  let value = digits(fields.telefone.value).slice(0, 11);
  if (value.length > 10) {
    value = value.replace(/(\d{2})(\d{5})(\d{0,4})/, "($1) $2-$3");
  } else if (value.length > 6) {
    value = value.replace(/(\d{2})(\d{4})(\d{0,4})/, "($1) $2-$3");
  } else if (value.length > 2) {
    value = value.replace(/(\d{2})(\d+)/, "($1) $2");
  }
  fields.telefone.value = value;
});
