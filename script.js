const carrito = document.getElementById('carrito');
const elementos1 = document.getElementById('lista-1');
const elementos2 = document.getElementById('lista-2');
const lista = document.querySelector('#lista-carrito tbody');
const vaciarCarritoBtn = document.getElementById('vaciar-carrito');
const btnPedido = document.getElementById('hacer-pedido');
const formulario = document.getElementById('formulario-pedido');
const btnEnviar = document.getElementById('enviar-whatsapp');


cargarEventsListeners();
function cargarEventsListeners() {
    elementos1.addEventListener('click', comprarElemento);
    elementos2.addEventListener('click', comprarElemento);
    carrito.addEventListener('click', eliminarElementos);
    vaciarCarritoBtn.addEventListener('click', vaciarCarrito);
    btnPedido.addEventListener('click', abrirFormulario);
    btnEnviar.addEventListener('click', enviarPedidoWhatsApp);

}

function comprarElemento(e) {
    e.preventDefault();
    if(e.target.classList.contains('agregar-carrito')){
        const elemento = e.target.parentElement.parentElement;
        leerDatosElemento(elemento); 
    }
}

function leerDatosElemento(elemento){
    const infoElemento = {
        imagen: elemento.querySelector('img').src,
        titulo: elemento.querySelector('h3').textContent,
        precio: elemento.querySelector('.precio').textContent,
        id: elemento.querySelector('a').getAttribute('data-id')
    }

    insertarCarrito(infoElemento);
}

function insertarCarrito(elemento) {
    const row = document.createElement('tr');
    row.innerHTML = `
        <td>
            <img src="${elemento.imagen}" width=100>
        </td>
        <td>
            ${elemento.titulo}
        </td>
        <td>
            ${elemento.precio}
        </td>
        <td>
            <a href="#" class="borrar" data-id="${elemento.id}">X</a>   
        </td>
    `;
    lista.appendChild(row);
}

function eliminarElementos(e) {
    e.preventDefault();
    let elemento,
        elementoId;
    if(e.target.classList.contains('borrar')){
        e.target.parentElement.parentElement.remove();
        elemento = e.target.parentElement.parentElement;
        elementoId = elemento.querySelector('a').getAttribute('data-id');
    }
}

function vaciarCarrito() {
    while(lista.firstChild){
        lista.removeChild(lista.firstChild)
    }
    return false;
}

function abrirFormulario(e) {
    e.preventDefault();
    formulario.style.display = 'flex';
}

function cerrarFormulario() {
    formulario.style.display = 'none';
}

function enviarPedidoWhatsApp(e) {
    e.preventDefault();
    const nombre = document.getElementById('nombre').value;
    const direccion = document.getElementById('direccion').value;
    const telefono = document.getElementById('telefono').value;
    const entrega = document.querySelector('input[name="entrega"]:checked').value;
    const descripcion = document.getElementById('descripcion').value;

    if(nombre === "" || direccion === "" || telefono === ""){
        alert("Por favor llena todos los campos");
        return;
    }

    let mensaje = `*Nuevo Pedido*%0A
    Nombre: ${nombre}%0A
    Dirección: ${direccion}%0A
    Teléfono: ${telefono}%0A
    Entrega a domicilio: ${entrega}%0A`;
        if(entrega === "No"){
        mensaje += `Retiro en tienda%0A`;
    }
    mensaje += `%0AProductos:%0A`;    
    const filas = lista.querySelectorAll('tr');

    if(filas.length === 0){
        alert("El carrito está vacío");
        return;
    }

    if(descripcion !== ""){
    mensaje += `%0ADetalles del pedido:%0A${descripcion}%0A`;
    }

    filas.forEach(fila => {
        const nombreProducto = fila.children[1].textContent;
        const precioProducto = fila.children[2].textContent;
        mensaje += `- ${nombreProducto} (${precioProducto})%0A`;
    });

    const numero = "593995738642"; // 👈 TU NÚMERO REAL

    window.open(`https://wa.me/${numero}?text=${mensaje}`, '_blank');
}
