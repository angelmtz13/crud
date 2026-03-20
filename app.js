const lista = document.getElementById('listaUsuarios');
const form = document.getElementById('form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const submitBtn = document.getElementById('submit-btn');

let usuarios = [];
let editandoId = null;

async function obtenerUsuarios() {
    try {
        const res = await fetch('https://randomuser.me/api/?results=20');
        const data = await res.json();
        
        usuarios = data.results.map(u => ({
            id: u.login.uuid,
            name: `${u.name.first} ${u.name.last}`,
            email: u.email,
            photo: u.picture.medium
        }));
        
        mostrarUsuarios();
    } catch (error) {
        console.error(error);
    }
}

function mostrarUsuarios() {
    lista.innerHTML = '';
    usuarios.forEach(user => {
        const li = document.createElement('li');
        li.innerHTML = `
            <div class="user-main">
                <img src="${user.photo}" class="user-photo" alt="foto">
                <div class="user-info">
                    <span class="user-name">${user.name}</span>
                    <span class="user-email">${user.email}</span>
                </div>
            </div>
            <div class="actions">
                <button class="btn-edit" onclick="editar('${user.id}')">
                    <i class="ph ph-pencil-simple"></i>
                </button>
                <button class="btn-delete" onclick="eliminar('${user.id}')">
                    <i class="ph ph-trash"></i>
                </button>
            </div>
        `;
        lista.appendChild(li);
    });
}

form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (editandoId) {
        usuarios = usuarios.map(u => 
            u.id === editandoId ? { ...u, name: nameInput.value, email: emailInput.value } : u
        );
        editandoId = null;
        submitBtn.innerHTML = '<i class="ph ph-plus-circle"></i> Guardar Usuario';
    } else {
        const nuevo = {
            id: crypto.randomUUID(),
            name: nameInput.value,
            email: emailInput.value,
            photo: `https://ui-avatars.com/api/?name=${nameInput.value}&background=random`
        };
        usuarios.unshift(nuevo);
    }

    form.reset();
    mostrarUsuarios();
});

function eliminar(id) {
    usuarios = usuarios.filter(u => u.id !== id);
    mostrarUsuarios();
}

function editar(id) {
    const user = usuarios.find(u => u.id === id);
    nameInput.value = user.name;
    emailInput.value = user.email;
    editandoId = id;
    submitBtn.innerHTML = '<i class="ph ph-note-pencil"></i> Actualizar Cambios';
}

obtenerUsuarios();