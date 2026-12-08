const header = document.querySelector('header');

window.addEventListener('scroll', function(){
    header.classList.toggle('sticky', window.scrollY > 60);
});

const imagenes = [
    STATIC_URL + 'img/circularbiblio.jpg',
    STATIC_URL + 'img/metalbiblio.jpg',
    STATIC_URL + 'img/arcobiblio.jpg',
    STATIC_URL + 'img/librosbiblio.jpg'
]

const heroSection = document.querySelector('.hero');
const intervalo = 5000;
let indiceImagen = 0; 

function cambiarImagen(){
    heroSection.style.backgroundImage = `linear-gradient(to left, 
        rgba(137,41,73,0.6),
        rgba(67,106,172,0.6), 
        rgba(67,183,184,0.6)), url(${imagenes[indiceImagen]})`;
    indiceImagen = (indiceImagen + 1) % imagenes.length; 
}
cambiarImagen();
setInterval(cambiarImagen, intervalo);

// muestra el menu en pantallas pequeñas
let menu = document.querySelector('#menu-icon');
let navbar = document.querySelector('.menu');
let enlaces = document.querySelectorAll('.menu a');

menu.onclick = () => {
    navbar.classList.toggle('open');
    menu.classList.toggle('bx-x');
};

enlaces.forEach(link => {
    link.onclick = () => {
        navbar.classList.remove('open');
        menu.classList.remove('bx-x');
    };
});

// ===== SECCIÓN DE CONTACTO - VALIDACIÓN =====
const formContacto = document.getElementById('formContacto');

if (formContacto) {
    formContacto.addEventListener('submit', function(e){
        e.preventDefault();
        validarFormularioContacto();
    });
}

function validarFormularioContacto(){
    const nombreInput = document.getElementById('nombre');
    const correoInput = document.getElementById('correo');
    const mensajeInput = document.getElementById('mensaje');

    const errorNombre = document.getElementById('error-nombre');
    const errorCorreo = document.getElementById('error-correo');
    const errorMensaje = document.getElementById('error-mensaje');
    const formStatus = document.getElementById('form-status');

    // Limpiar errores
    errorNombre.textContent = ''; errorCorreo.textContent = ''; errorMensaje.textContent = '';
    formStatus.textContent = ''; formStatus.className = '';
    nombreInput.classList.remove('input-error');
    correoInput.classList.remove('input-error');
    mensajeInput.classList.remove('input-error');

    const nombre = nombreInput.value.trim();
    const correo = correoInput.value.trim();
    const mensaje = mensajeInput.value.trim();
    let esValido = true;

    // Validar nombre
    if(nombre === ''){
        errorNombre.textContent = 'El nombre es obligatorio.';
        nombreInput.classList.add('input-error'); esValido = false;
    }

    // Validar correo
    const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(correo === ''){
        errorCorreo.textContent = 'El correo es obligatorio.';
        correoInput.classList.add('input-error'); esValido = false;
    } else if(!regexCorreo.test(correo)){
        errorCorreo.textContent = 'Ingresa un correo válido (ej: correo@dominio.com).';
        correoInput.classList.add('input-error'); esValido = false;
    }

    // Validar mensaje
    if(mensaje === ''){
        errorMensaje.textContent = 'El mensaje es obligatorio.';
        mensajeInput.classList.add('input-error'); esValido = false;
    }

    if(!esValido){
        formStatus.textContent = 'Por favor corrige los errores.';
        formStatus.className = 'error'; return false;
    }

    formStatus.textContent = '¡Mensaje enviado correctamente!';
    formStatus.className = 'success';

    setTimeout(() => {
        formContacto.reset();
        formStatus.textContent = '';
    }, 3000);
}

var typed = new Typed('#typed',{
    strings:['No hay amigo tan leal como un libro',
        'Un libro es un sueño que tienes en tus manos',
        'Cada historia tiene el poder de cambiar nuestro destino',
        'Los libros son portales hacia mundos que aun no conocemos'
    ],
    typeSpeed: 50,
    backSpeed: 50,
    loop: "true",
    cursorchar : ""
})

const swiper = new Swiper('.swiper', {
  // Optional parameters
  direction: 'horizontal',
  loop: true,

  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  // And if we need scrollbar
  scrollbar: {
    el: '.swiper-scrollbar',
  },
});