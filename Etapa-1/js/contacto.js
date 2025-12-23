const form = document.getElementById('formularioContacto');

form.addEventListener('submit', function (e) {
    var nombre = document.getElementById('nombre').value.trim();
    var email = document.getElementById('email').value.trim();
    var mensaje = document.getElementById('mensaje').value.trim();
    e.preventDefault();
    console.log("Nombre:", nombre);
    console.log("Email:", email);
    console.log("Mensaje:", mensaje);

    alert("Gracias por contactarnos, " + nombre + ". Hemos recibido tu mensaje y te responderemos a la brevedad.");

    form.reset();
})
