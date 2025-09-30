// ==============================
// Validação do formulário
// ==============================

function validarFormulario(user) {
  // Nome obrigatório
  if (!user.name.trim()) {
    alert("O nome é obrigatório!");
    return false;
  }

  // Email no formato correto
  const emailRegex = /^[^@]+@[^@]+\.[^@]+$/;
  if (!emailRegex.test(user.email)) {
    alert("Digite um email válido!");
    return false;
  }

  // Remove qualquer caractere que não seja número
  user.phone = user.phone.replace(/\D/g, "");

  // Telefone deve ter 10 ou 11 dígitos
  if (!/^\d{10,11}$/.test(user.phone)) {
  alert("Telefone deve ter 10 ou 11 números!");
  return false;
  }
  

  // Idade precisa ser positiva
  if (user.age <= 0) {
    alert("A idade precisa ser maior que 0!");
    return false;
  }

  return true;
}
