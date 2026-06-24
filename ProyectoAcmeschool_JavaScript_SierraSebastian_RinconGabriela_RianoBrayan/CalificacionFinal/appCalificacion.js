
document.addEventListener("DOMContentLoaded", () => {

    const examen = cargarExamenSeleccionado();
    porcentajeObtenido(examen);
});
     
function cargarExamenSeleccionado() {
    const indice = new URLSearchParams(window.location.search).get('examen');
    const examenes = JSON.parse(localStorage.getItem('examenes'));
    const examen = examenes[indice];
    return examen;
}

function porcentajeObtenido(examen){


    document.getElementById("nombreExamen").textContent = examen.titulo;
    const respuestasUsuario = JSON.parse(sessionStorage.getItem("respuestasExamen") ) || {};
    let preguntasCorrectas = 0;

    const totalPreguntas = examen.preguntas.length;

    examen.preguntas.forEach((pregunta, i) => {
        
        let indiceSeleccionado = respuestasUsuario[i];

        if (indiceSeleccionado === undefined) {
        return; 
    }
        let respuestaElegida = pregunta.respuestas[indiceSeleccionado];

        if (respuestaElegida.correcta === true){
            preguntasCorrectas++;

        }
    });
    const porcentaje = (preguntasCorrectas/totalPreguntas) * 100
    document.getElementById("porcetajeResultado").textContent =`${Math.floor(porcentaje)}%`;
    
    document.getElementById("preguntasAcertadas").textContent = preguntasCorrectas;

    
    document.getElementById("totalPreguntas").textContent = totalPreguntas;

    document.getElementById('porcentajeMinimo').textContent = `${examen.porcentaje}`

    
    const estadoExamen = document.getElementById("estadoExamen");
        if (porcentaje >= Number(examen.porcentaje)) {

        estadoExamen.innerHTML = `
            <p class="aprobado">Aprobó el examen</p>`;

    } else {

        estadoExamen.innerHTML = `
            <p class="reprobado">No aprobó el examen</p>`;
            
    }



    
}


function guardarResultado(examen, porcentaje, correctas, total){
    let historial = JSON.parse(localStorage.getItem('historialResultados')) || [];

    historial.push({
        codigoExamen: examen.codigo,
        tituloExamen: examen.titulo,
        porcentaje: Math.floor(porcentaje),
        correctas: correctas,
        total: total,
        aprobado: porcentaje >= Number(examen.porcentaje),
        fecha: new Date().toLocaleString()
    });

    localStorage.setItem('historialResultados', JSON.stringify(historial));

}

function mostrarHistorial(){
    const historial = JSON.parse(localStorage.getItem('historialResultados')) || [];
    const tbody = document.getElementById('tbodyHistorial'); 

    tbody.innerHTML = '';

    historial.forEach(resultado => {
        const fila = document.createElement('tr');
        fila.innerHTML = `
            <td>${resultado.codigoExamen}</td>
            <td>${resultado.tituloExamen}</td>
            <td>${resultado.porcentaje}%</td>
            <td>${resultado.correctas}/${resultado.total}</td>
            <td>${resultado.aprobado ? 'Aprobado' : 'Reprobado'}</td>
            <td>${resultado.fecha}</td>
        `;
        tbody.append(fila);

    });
}



document.addEventListener('DOMContentLoaded', mostrarHistorial);

function eliminarSession(){
    
    sessionStorage.removeItem('respuestasExamen');
    sessionStorage.removeItem('tiempoRestante');


    
    
}









