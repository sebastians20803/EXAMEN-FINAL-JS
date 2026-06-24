let dom = document;

const btnCrearUsuario = dom.getElementById("btnCrearUsuario");
const btnLimpiar = dom.getElementById("btnLimpiar");
const cuerpoTabla = dom.getElementById("cuerpoTabla");


let estudiantes = [];
let examenEnEdicion = null;


function crearUsuario() {


    const identificacion = dom.getElementById("identificacion").value;
    const nombre = dom.getElementById("nombre").value;
    const email = dom.getElementById("email").value;
    const genero = dom.getElementById("genero").value;
    const nacimiento = dom.getElementById("nacimiento").value;

    if (
        identificacion == "" ||
        nombre == "" ||
        email == "" ||
        nacimiento == ""
    ) {
        alert("Se deben llenar todos los campos");
        return;
    }

    const documentoEncontrado = estudiantes.find(u => u.identificacion === identificacion);

    if (documentoEncontrado) {
        alert("Documento ya està registrado");
        return
    }
    
    const estudiante = {
        identificacion: identificacion,
        nombre: nombre,
        email:email,
        genero: genero,
        nacimiento:nacimiento,
    };
    
    console.log(estudiante)

    estudiantes.push(estudiante);
    guardarEstudiantes()
    mostrarUsuarios(estudiante);


}


function cargarFormulario(estudiante) {
    dom.getElementById("identificacion").value = usuario.identificacion;
    dom.getElementById("nombre").value = usuario.nombre;
    dom.getElementById("email").value = usuario.email;
    dom.getElementById("telefono").value = usuario.telefono;
    dom.getElementById("cargo").value = usuario.cargo;
    dom.getElementById("password").value = usuario.password;
}


function guardarEstudiantes() {
    localStorage.setItem('estudiantes', JSON.stringify(estudiantes));
}



function cargarEstudiantes() {
    const data = localStorage.getItem('estudiantes');
    if (data) {
        estudiantes = JSON.parse(data);
    }

}


function limpiarFormulario() {
    document.querySelector('.formExamen').reset();

}



function mostrarUsuarios(estudiante) {
    cargarEstudiantes()

    cuerpoTabla.innerHTML += `
        <tr>
            <td>${estudiante.identificacion}</td>
            <td>${estudiante.nombre}</td>
            <td>${estudiante.email}</td>
            <td>${estudiante.nacimiento}</td>

            <td>
                <button class="accion editar"  class="btn-editar" onclick=cargarFormulario()>
                    Editar
                </button>

                <button class="accion eliminar">
                    Eliminar
                </button>
            </td>
        </tr>`;

   
    }




document.addEventListener('DOMContentLoaded', () => {
    
    cargarEstudiantes()
    estudiantes.forEach(estudiante => mostrarUsuarios(estudiante));
    
    
});


function cerrarSesion() {
    sessionStorage.removeItem("usuarioLogueado");
    f5()
}

function f5(){
    location.reload();
}