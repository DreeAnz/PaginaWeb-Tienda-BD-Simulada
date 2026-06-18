
//MODULO CARRITO
let cart = []; //se crea areglo vacio del carrito, aqui van los productos


function toggleCart(){
    const panel = document.querySelector(".info-carrito");//busca el div 
    //              toggle cambia estados (en este caso activa el carrito)
    panel.classList.toggle("active");//intercambia entre la clase info-carrito(no se ve) y el active (para mostrar)
}

//modulo cargar carrito
function cargarCarrito(){
    const carritoCargado = localStorage.getItem('carrito'); //el carrito es nuevo, se le agregan los productos para que los guarde
    if (carritoCargado){
        //          convierte a formato JSON
        cart = JSON.parse(carritoCargado);
        renderCart()
    }
}

//guardar los items del carrito en el localSatage
function guardarCarrito(){
    localStorage.setItem('carrito',JSON.stringify(cart));
}

//limpar carrito cuando se complete la compra
function limparCarrito(){
    localStorage.removeItem('carrito')
}


//agrega producto
function addToCart(nombre, precio){
    const producto=cart.find(item => item.nombre === nombre); //busca el producto
    
    //si el producto existe, aumenta su cantidad
    if(producto){
        producto.cantidad++;
    }else{
        //sino lo agrega
        cart.push({nombre,precio,cantidad:1})
    }

    renderCart(); //actualiza la vista del carro
    guardarCarrito();
}

//vista del carrito
function renderCart(){
    const container = document.getElementById("cart-items");//donde se mostraran los productos
    const totalSpan = document.getElementById("cart-total");//la candidad total $
    const count = document.getElementById("cart-count"); //cantidad de productos

    container.innerHTML = ""; // limpia el carrito antes de dibujarlo
    let total = 0;
    let totalitems=0;


    //recorre cada producto del carro
    cart.forEach((item, index)=> {
        total += item.precio * item.cantidad;

        //suma la cantidad 
        totalitems += item.cantidad ;

        //muestras los productos en pantalla
        container.innerHTML += `
        <div style="margin-bottom:10px;" class = "detalle">
        <p>
        ${item.nombre} x ${item.cantidad} - $${item.precio * item.cantidad}
        <button onclick="eliminarProducto(${index})">Eliminar</button>
        </p>
        </div>
        `;
    });

    //muestra el total con dos decimales
    totalSpan.textContent = total.toFixed(2);
    //actualiza el numero del carro
    count.textContent = totalitems;
}

//eliminar producto del carrito
function eliminarProducto(index){
    //splice elimina (inicio,cant de num)
    cart.splice(index,1);
    renderCart();
    guardarCarrito();
}


//finaliza compra
function checkout(){
    alert("Compra realizada correctamente");
    //limpia el arreglo
    cart=[];
    //actualiza la vista del carro
    renderCart();
    limparCarrito();
}



// MODULO CARRUSEL
const slides = document.querySelectorAll('.slide');
let currentSlide = 0;

//metodo
function cambioSlide() {
    slides[currentSlide].classList.remove('active');

    currentSlide = (currentSlide + 1) % slides.length;

    slides[currentSlide].classList.add('active');
}

//Ejecucion del metodo, con 4 segundos de tiempo
setInterval(cambioSlide,4000);



//BASE DE DATOS SIMULADA
const products = [
    {
        id: 1,
        name: "Smartwatch",
        price: 1499.99,
        image: "img/smartwatch.jpg"

    },
    {
        id: 2,
        name: "Laptop",
        price: 15999.99,
        image: "img/laptop.jpg"
    },
    {
        id: 3,
        name: "Camara Profesional",
        price: 2259.99,
        image: "img/camara.jpg"
    },
    {
        id: 4,
        name: "AirPods blanco",
        price: 161.99,
        image: "img/AirPods.jpg"
    },
    {
        id: 5,
        name: "Tenis Deportivos",
        price: 1099.99,
        image: "img/tenis.jpg"
    },
    {
        id: 6,
        name: "Cargador tipo c",
        price: 89.99,
        image: "img/cargador.png"
    },
    {
        id: 7,
        name: "Mouse inalambrico",
        price: 99.99,
        image: "img/mouse.jpg"
    },
    {
        id: 8,
        name: "Control xbox Series x",
        price: 1299.99,
        image: "img/xbox.jpg"
    },
    {
        id: 9,
        name: "Gorra NY gris",
        price: 109.99,
        image: "img/gorra.jpg"
    },
    {
        id: 10,
        name: "Control Switch",
        price: 1399.99,
        image: "img/switch_control.jpg"
    }

];



// recoge el id y lo hace una variable que nunca cambia
const productList = document.getElementById("product-list");
const cartCount = document.getElementById("cart-count");



// METODO PARA MOSTRAR PRODUCTOS
function renderProducts(productosAMostrar = products) { 
    const productList = document.getElementById("product-list");
    productList.innerHTML = ""; // Limpiar (contenido anterior) antes de renderizar
    
    // Si no hay contenido en el arreglo, mostrar mensaje
    if (productosAMostrar.length === 0) {
        productList.innerHTML = "<p style='grid-column: 1/-1; text-align: center;'>No se encontraron productos, revisa en otro momento o refresca la pagina.</p>";
        return; //importante porq evita que siga renderizando (mostrando)
    }

    //recorrer productos uno por uno
    productosAMostrar.forEach(product => {
        const div = document.createElement("div");//crea e div
        div.classList.add("product"); //agrega el div al css

        div.innerHTML = `
            <img src="${product.image}" width="150" alt="${product.name}">
            <h3>${product.name}</h3>
            <!-- Precio con dos decimales -->
            <p>$${product.price.toFixed(2)}</p>
            <button onclick="addToCart('${product.name}', ${product.price})">Agregar al carrito</button>
        `; //cierra apartado HTML

        //agregamos el div que creamos para que se vea en la pantalla
        productList.appendChild(div);
    });
}


//ejecutar metododo renderProducts
renderProducts();


//MODULO BUSQUEDA                                  keyup = cuando sueltas una tecla
document.getElementById("busqueda").addEventListener("keyup", function(){
                        //todo en minusculas - eliminar espacios al final
    const texto = this.value.toLowerCase().trim(); //obtiene lo que se escribe en la barra de busqueda
    
    // Si está vacío, mostrar todos los productos
    if (texto === "") {
        //muestra todos los productos a la vez
        renderProducts(products);
        //detiene la funcion
        return;
    }
    
    // Filtrar por nombre (usa 'name', no 'nombre')
    //                         filter => devuelve solo lo que cumple la condicion
    const filtrados = products.filter(p => 
        //convierte a minscula - verifica si incluye lo que escribio el usuario
        p.name.toLowerCase().includes(texto)
    );
    
    renderProducts(filtrados);
});



//MODULO VERIFICAR CORREO 
function verificarCorreo(){
    //busca los id, el .trim devuelve una version mas limpia (eliminando espacios)
const email = document.getElementById("correo").value.trim();
const mensaje = document.getElementById("ms").value.trim();


// en caso de que los campos esten vacios
if ( email === ""|| mensaje === ""){
     //mensaje para llenar los campos
        alert("Es necesario llenar los campos. Verifiquelo y vuelva a intentarlo.");
        return;

        // es necesario que email tenga un @
}else if (!email.includes("@")){
        alert("Es necesario incluir un correo");
        document.getElementById("correo").focus();
        return;
}

alert("Mensaje enviado correctamente. Te contactaremos pronto.")

//limpia los campos cuando manda el correo
document.getElementById("correo").value = "";
document.getElementById("ms").value = "";
}


document.addEventListener("DOMContentLoaded", function() {
    renderProducts(); // Cargar todos los productos al inicio
    cargarCarrito(); //carga el carrito guardado cuando inicia la pagina
});