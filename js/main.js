const form = document.getElementById("user-form");
const userList = document.getElementById("user-list");
const searchInput = document.getElementById("search");
let editIndex = null;
let deleteIndex = null;

// Renderizar usuários
function renderUsers(filter = "") {
    const users = getUsers();
    userList.innerHTML = "";

    users.forEach((user, index) => {
        if (
            user.name.toLowerCase().includes(filter.toLowerCase()) ||
            user.email.toLowerCase().includes(filter.toLowerCase())
        ) {
            const row = document.createElement("tr");
            row.innerHTML = `
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td>${user.phone}</td>
                <td>${user.age}</td>
                <td>${user.address}</td>
                <td>
                    <button onclick="editUser(${index})">Editar</button>
                    <button onclick="confirmDelete(${index})">Excluir</button>
                </td>
            `;
            userList.appendChild(row);
        }
    });
}

// Submit do formulário
form.addEventListener("submit", (e) => {
    e.preventDefault();

    const user = {
        name: form.name.value,
        email: form.email.value,
        phone: form.phone.value,
        age: parseInt(form.age.value),
        address: form.address.value
    };

    if (!validarFormulario(user)) return;

    // Flash vermelho sutil
    document.body.classList.add("flash-evil");
    setTimeout(() => document.body.classList.remove("flash-evil"), 300);

    if (editIndex === null) {
        createUser(user);
    } else {
        updateUser(editIndex, user);
        editIndex = null;
    }

    form.reset();
    renderUsers();
});

// Editar
function editUser(index) {
    const users = getUsers();
    const user = users[index];

    form.name.value = user.name;
    form.email.value = user.email;
    form.phone.value = user.phone;
    form.age.value = user.age;
    form.address.value = user.address;

    editIndex = index;
}

// Modal exclusão
const modal = document.getElementById("modal");
const confirmDeleteBtn = document.getElementById("confirm-delete");
const cancelDeleteBtn = document.getElementById("cancel-delete");

function confirmDelete(index) {
    deleteIndex = index;
    modal.style.display = "flex";
}

confirmDeleteBtn.addEventListener("click", () => {
    deleteUser(deleteIndex);
    modal.style.display = "none";
    renderUsers();
});

cancelDeleteBtn.addEventListener("click", () => {
    modal.style.display = "none";
    deleteIndex = null;
});

// Busca
searchInput.addEventListener("input", () => {
    renderUsers(searchInput.value);
});

// Inicializar
renderUsers();