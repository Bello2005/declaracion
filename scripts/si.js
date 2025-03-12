const body = document.body;

// Crear estrellas
for (let i = 0; i < 100; i++) {
    const estrella = document.createElement('div');
    estrella.className = 'estrella';
    estrella.style.width = estrella.style.height = `${Math.random() * 3 + 1}px`;
    estrella.style.top = `${Math.random() * 100}vh`;
    estrella.style.left = `${Math.random() * 100}vw`;
    body.appendChild(estrella);
}

// Crear planeta
const planeta = document.createElement('div');
planeta.className = 'planeta';
planeta.style.width = '150px';
planeta.style.height = '150px';
body.appendChild(planeta);

// Crear galaxia
const galaxia = document.createElement('div');
galaxia.className = 'galaxia';
galaxia.style.top = '50%';
galaxia.style.left = '50%';
body.appendChild(galaxia);

// Crear estrella fugaz
setInterval(() => {
    const estrellaFugaz = document.createElement('div');
    estrellaFugaz.className = 'estrella-fugaz';
    estrellaFugaz.style.top = `${Math.random() * 50}vh`;
    estrellaFugaz.style.left = `${Math.random() * 100}vw`;
    body.appendChild(estrellaFugaz);

    setTimeout(() => {
        estrellaFugaz.remove();
    }, 3000);
}, 5000);

// Crear constelaciones
const constelacion = document.createElement('div');
constelacion.className = 'constelacion';

const estrellas = [
    { top: '20%', left: '30%' },
    { top: '22%', left: '32%' },
    { top: '24%', left: '34%' },
    { top: '26%', left: '36%' },
];

estrellas.forEach(pos => {
    const estrella = document.createElement('div');
    estrella.className = 'estrella';
    estrella.style.width = estrella.style.height = '5px';
    estrella.style.top = pos.top;
    estrella.style.left = pos.left;
    estrella.style.position = 'absolute';
    estrella.style.backgroundColor = 'rgba(255, 255, 255, 1)';
    estrella.style.boxShadow = '0 0 10px rgba(255, 255, 255, 0.8)';
    constelacion.appendChild(estrella);
});

body.appendChild(constelacion);

// Crear nave espacial
const naveEspacial = document.createElement('div');
naveEspacial.className = 'nave-espacial';
naveEspacial.style.top = '60%';
naveEspacial.style.left = '10%';
body.appendChild(naveEspacial);

// Crear cuadro de diálogo con el texto romántico
const cuadroDialogo = document.createElement('div');
cuadroDialogo.className = 'cuadro-dialogo';

// Añadir un título con estilo diferente
const titulo = document.createElement('h1');
titulo.className = 'titulo-dialogo';
titulo.innerHTML = 'Eres el centro de mi universo 🌌';

// Añadir el resto del texto
const texto = document.createElement('p');
texto.innerHTML = `
    A lo largo del tiempo que hemos estado conversando me he convertido en una persona muy romántica. 
    Ahora que finalmente has aceptado no quiero que este texto sea como los demás. Me interesa mucho que esto sea más como una carta en la que me expreso y no como algo a lo que normalmente estás acostumbrada.
    <br><br>
    Honestamente se siente muy bien estar cerca de ti porque me siento mucho más seguro mientras te tengo a mi lado. Desde este momento entiendo perfectamente que debo esforzarme por ser el hombre que te mereces debido a que no quiero que te conformes con menos que eso.
    <br><br>
    Quizá mientras lees esta carta estoy cerca de ti y, aunque me veo muy feliz (mírame), también me siento un poco inseguro acerca del futuro porque suelo preocuparme demasiado por cosas que no tienen sentido. Sin embargo, de lo que sí siento mucha seguridad es del amor tan profundo que siento hacia ti y de las ganas tremendas que tengo de poder compartir mi vida al lado de mi obra de arte favorita, la cuál eres tú.
    <br><br>
    Este fondo fue hecho a mano por mí; si te fijas, tiene muchas animaciones. Me inspiré en el espacio porque sé lo mucho que te gustan las estrellas y porque quería reflejar el hecho de que, para mí, eres una de ellas. Espero que todo te haya gustado y que entiendas que te aprecio mucho. 
    <br><br>
    Sin mucho más que decir, dame un beso y comparte este viaje llamado vida de la mano conmigo porque eso es todo lo que quiero. Te amo.
`;
texto.style.width = '96%';

// Insertar el título y el texto en el cuadro de diálogo
cuadroDialogo.appendChild(titulo);
cuadroDialogo.appendChild(texto);

// Agregar el cuadro de diálogo al body
document.body.appendChild(cuadroDialogo);

// Crear el reproductor
const canciones = [
    {nombre: "Nuestro Sueño", artista: "Grupo Niche", archivo: "audio/nuestroSueño.mp3"},
    {nombre: "Ojitos Lindos", artista: "Bad Bunny", archivo: "audio/ojitosLindos.mp3"}
];

let indiceActual = 0;

const reproductor = document.createElement('div');
reproductor.className = 'reproductor';

const cancionInfo = document.createElement('div');
cancionInfo.className = 'cancion-info';
cancionInfo.textContent = `${canciones[indiceActual].nombre} - ${canciones[indiceActual].artista}`;

reproductor.innerHTML = `
    <audio id="audio">
        <source src="${canciones[indiceActual].archivo}" type="audio/mp3">
    </audio>
    <button id="playPause">▶</button>
    <input type="range" id="progreso" min="0" max="100" value="0">
`;

reproductor.insertBefore(cancionInfo, reproductor.firstChild);
document.body.appendChild(reproductor);

const audio = document.getElementById('audio');
const playPause = document.getElementById('playPause');
const progreso = document.getElementById('progreso');

// Mostrar cuadro de diálogo al cargar la página
window.addEventListener('load', () => {
    const aceptarMusica = confirm("Para continuar debe aceptar la música. ¿Desea aceptar?");
    if (aceptarMusica) {
        audio.play().then(() => {
            playPause.textContent = '⏸'; // Cambiar a ícono de pausa
        }).catch(error => {
            console.error("Error al intentar reproducir el audio:", error);
            alert("Hubo un problema al intentar reproducir el audio. Por favor, revise que el archivo esté disponible.");
        });
    } else {
        alert("La música no se reproducirá. Puede activarla más tarde presionando ▶.");
    }
});

// Reproducir/pausar la canción
playPause.addEventListener('click', () => {
    if (audio.paused) {
        audio.play().then(() => {
            playPause.textContent = '⏸'; // Cambiar a ícono de pausa
        }).catch(error => {
            console.error("Error al intentar reproducir el audio:", error);
            alert("Hubo un problema al intentar reproducir el audio. Por favor, revise que el archivo esté disponible.");
        });
    } else {
        audio.pause();
        playPause.textContent = '▶'; // Cambiar a ícono de reproducción
    }
});

// Actualizar la barra de progreso
audio.addEventListener('timeupdate', () => {
    progreso.value = (audio.currentTime / audio.duration) * 100 || 0;
});

// Permitir al usuario ajustar la posición del audio
progreso.addEventListener('input', (e) => {
    audio.currentTime = (e.target.value / 100) * audio.duration;
});

// Cambiar a la siguiente canción al terminar la actual
audio.addEventListener('ended', () => {
    indiceActual = (indiceActual + 1) % canciones.length;
    audio.src = canciones[indiceActual].archivo;
    cancionInfo.textContent = `${canciones[indiceActual].nombre} - ${canciones[indiceActual].artista}`;
    audio.play().then(() => {
        playPause.textContent = '⏸';
    }).catch(error => {
        console.error("Error al intentar reproducir el audio:", error);
        alert("Hubo un problema al intentar reproducir el audio. Por favor, revise que el archivo esté disponible.");
    });
});
