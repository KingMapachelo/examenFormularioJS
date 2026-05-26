const formulario = document.getElementById('formulario');
const peliculasDiv = document.getElementById('pelicula');
const boton = document.getElementById('boton');

const tituloPelicula = document.getElementById('tituloPelicula');
const sinopsisPelicula = document.getElementById('sinopsisPelicula');
const categoriaPelicula = document.getElementById('categoriaPelicula');

function recogerPeliculas() {
    tituloPelicula.appendChild(peliculasDiv);
    sinopsisPelicula.appendChild(peliculasDiv);
    categoriaPelicula.appendChild(peliculasDiv);
}

function ventanaPelicula(){
    formulario.innerHTML = `
        <h2>${tituloPelicula.value}</h2>
        <h3>${sinopsisPelicula.value}</h3>
        <h2>${categoriaPelicula.value}</h2>
    `;
}

function iniciar() {
    boton.addEventListener('click', (e) => {
        recogerPeliculas();
    ventanaPelicula();
    });
    formulario.reset();
}
iniciar()