

const form = document.getElementById('altaProducto');


form.addEventListener('submit', function (e) {
    var nombre = document.getElementById('nombre').value.trim();
    var stock = document.getElementById('stock').value;
    var precio = document.getElementById('precio').value;
    var marca = document.getElementById('marca').value;
    var categoria = document.getElementById('categoria').value;
    var descripcionCorta = document.getElementById('descripcion-corta').value;
    var descripcionLarga = document.getElementById('descripcion-larga').value;
    var envioSinCargo = document.getElementById('envio-sin-cargo').checked;
    var edadDesde = document.getElementById('edad-desde').value;
    var edadHasta = document.getElementById('edad-hasta').value;
    var foto = document.getElementById('foto').files[0];
    e.preventDefault();
    console.log("Nombre:", nombre);
    console.log("Stock:", stock);
    console.log("Precio:", precio);
    console.log("Marca:", marca);
    console.log("Categoría:", categoria);
    console.log("Descripción Corta:", descripcionCorta);
    console.log("Descripción Larga:", descripcionLarga);
    console.log("Envío sin cargo:", envioSinCargo);
    console.log("Edad desde:", edadDesde);
    console.log("Edad hasta:", edadHasta);
    console.log("Foto:", foto);
})


