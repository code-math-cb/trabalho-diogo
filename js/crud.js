// ==============================
// Funções de CRUD com LocalStorage
// ==============================

// Buscar usuários do LocalStorage
function getUsers() {
  return JSON.parse(localStorage.getItem("users")) || [];
}

// Salvar usuários no LocalStorage
function saveUsers(users) {
  localStorage.setItem("users", JSON.stringify(users));
}

// Criar usuário
function createUser(user) {
  const users = getUsers();
  users.push(user);
  saveUsers(users);
}

// Atualizar usuário
function updateUser(index, user) {
  const users = getUsers();
  users[index] = user;
  saveUsers(users);
}

// Excluir usuário
function deleteUser(index) {
  const users = getUsers();
  users.splice(index, 1);
  saveUsers(users);
}
