let productos = [];

const API_URL = 'http://localhost:3000';

// Mostrar imagen si ya se agregó algún producto antes
document.addEventListener('DOMContentLoaded', () => {
  if (localStorage.getItem('productoAgregado')) {
    document.getElementById('imgProductoAgregado').style.display = 'block';
  }
});

function cargarProductos() {
  fetch(API_URL)
    .then(response => response.json())
    .then(data => {
      productos = data;
      mostrarProductos(productos);
    })
    .catch(error => {
      console.error('Error al cargar productos:', error);
    });
}

function mostrarProductos(lista) {
  const ul = document.getElementById('lista');
  ul.innerHTML = '';

  lista.forEach(producto => {
    const li = document.createElement('li');
    li.textContent = `${producto.nombre} - $${producto.precio}`;
    ul.appendChild(li);
  });
}

function ordenarNombre() {
  const ordenados = [...productos].sort((a, b) =>
    a.nombre.localeCompare(b.nombre)
  );
  mostrarProductos(ordenados);
}

function ordenarPrecio() {
  const ordenados = [...productos].sort((a, b) =>
    a.precio - b.precio
  );
  mostrarProductos(ordenados);
}

function agregarProducto() {
  const nombre = document.getElementById('nombre').value.trim();
  const precio = document.getElementById('precio').value;

  if (!nombre || !precio) {
    alert('Debe ingresar nombre y precio');
    return;
  }

  fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ nombre, precio })
  })
    .then(response => response.json())
    .then(() => {
      // Limpiar inputs
      document.getElementById('nombre').value = '';
      document.getElementById('precio').value = '';

      // Mostrar imagen y mantenerla visible
      const img = document.getElementById('imgProductoAgregado');
      img.style.display = 'block';

      // Guardar estado para que no desaparezca
      localStorage.setItem('productoAgregado', 'true');

      cargarProductos();
    })
    .catch(error => {
      console.error('Error al agregar producto:', error);
    });
}
