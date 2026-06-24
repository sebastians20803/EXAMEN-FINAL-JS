const dom = document;
let users = [];

function cargarEstudiantes() {
    
    let estudiantes = JSON.parse(localStorage.getItem("estudiantes")) || [];



    if (estudiantes.length === 0) {
    estudiantes.push({
        identificacion: "123",
        nombre: "Sebastian",
        email: "sebastian@gmail.com",
        genero: "Hombre",
        nacimiento: "2026-06-30"
    });
    localStorage.setItem("estudiantes", JSON.stringify(estudiantes));
    }

users = estudiantes;

}

document.addEventListener('DOMContentLoaded', () => {
    
    cargarEstudiantes()
    
});


function validarInputs() {
    const identificacion = dom.getElementById("identificacion").value.trim();
    

    if (!identificacion) {
        alert("Por favor completa todos los campos");
        return
    }

    const usuarioEncontrado = users.find(u => u.identificacion === identificacion);

    if (!usuarioEncontrado) {
        alert("Documento no registrado");
        return
    }
    if (usuarioEncontrado){
        const params = new URLSearchParams(window.location.search);
        const indice = params.get('examen');
        window.location.href =`../RealizarExamen/indexRealizarExamen.html?examen=${indice}`;
    }
}



function cargarExamenSeleccionado() {
    const indice = new URLSearchParams(window.location.search).get('examen');
    const examenes = JSON.parse(localStorage.getItem('examenes'));
    const examen = examenes[indice];
    return examen;
}

function cambiarTitulo(examen){
   const tituloExamen = document.getElementById('tituloExamen');
   tituloExamen.textContent =  examen.titulo;
}


document.addEventListener('DOMContentLoaded', () => {

    const examen = cargarExamenSeleccionado();
    cambiarTitulo(examen);

});