# 💕 Propuesta Romántica Interactiva

<div align="center">

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![License](https://img.shields.io/badge/License-MIT-pink?style=for-the-badge)

**Una experiencia web interactiva y romántica creada con amor y dedicación**

[Características](#-características) • [Demo](#-demo) • [Instalación](#-instalación) • [Uso](#-uso) • [Estructura](#-estructura-del-proyecto) • [Tecnologías](#-tecnologías) • [Licencia](#-licencia)

</div>

---

## 🌟 Descripción

Este proyecto es una propuesta romántica interactiva diseñada para crear un momento especial e inolvidable. Combina animaciones CSS elegantes, efectos interactivos de JavaScript y una experiencia visual envolvente que transforma una simple pregunta en una experiencia única.

La aplicación presenta una interfaz moderna con:
- ✨ Animaciones fluidas y efectos visuales cautivadores
- 🎵 Reproductor de música integrado con canciones románticas
- 🌌 Fondo espacial animado con estrellas, planetas y constelaciones
- 📱 Diseño completamente responsive
- 🎮 Interactividad divertida (el botón "No" se mueve cuando intentas hacer clic)

---

## ✨ Características

### 🎨 Experiencia Visual
- **Fondo animado**: Gradientes suaves y animaciones de texto en la página principal
- **Tema espacial**: Fondo cósmico con estrellas parpadeantes, planetas, galaxias rotativas y estrellas fugaces
- **Efectos de transición**: Animaciones suaves entre páginas y estados
- **Diseño responsive**: Optimizado para dispositivos móviles, tablets y escritorio

### 🎵 Audio
- **Música de fondo**: Reproducción automática (con consentimiento del usuario)
- **Efectos sonoros**: Sonidos al interactuar con elementos
- **Reproductor personalizado**: Control de reproducción, pausa y progreso
- **Lista de reproducción**: Múltiples canciones con cambio automático

### 🎮 Interactividad
- **Botón "No" dinámico**: Se mueve aleatoriamente cuando intentas hacer clic (¡divertido y desafiante!)
- **Botón "Sí" especial**: Redirige a una página con una carta romántica personalizada
- **Efectos hover**: Animaciones al pasar el cursor sobre los elementos
- **Diálogos interactivos**: Confirmaciones y mensajes personalizados

### 📝 Contenido Personalizado
- **Carta romántica**: Mensaje personalizado con formato elegante
- **Texto multilingüe**: La pregunta aparece en múltiples idiomas en el fondo
- **Tipografía elegante**: Fuentes Google Fonts seleccionadas cuidadosamente

---

## 🚀 Demo

Para ver la aplicación en acción:

1. Abre `index.html` en tu navegador
2. Interactúa con los botones
3. Disfruta de la experiencia completa

> **Nota**: Asegúrate de tener los archivos de audio en la carpeta `audio/` para una experiencia completa.

---

## 📦 Instalación

### Requisitos Previos
- Un navegador web moderno (Chrome, Firefox, Safari, Edge)
- Servidor web local (opcional, pero recomendado)

### Pasos de Instalación

1. **Clona el repositorio**
   ```bash
   git clone https://github.com/tu-usuario/propuesta-romantica.git
   cd propuesta-romantica
   ```

2. **Abre el proyecto**
   - Opción 1: Abre directamente `index.html` en tu navegador
   - Opción 2: Usa un servidor local:
     ```bash
     # Con Python 3
     python -m http.server 8000
     
     # Con Node.js (http-server)
     npx http-server
     
     # Con PHP
     php -S localhost:8000
     ```

3. **Accede a la aplicación**
   - Navega a `http://localhost:8000` (si usas servidor local)
   - O simplemente abre `index.html` directamente

---

## 💻 Uso

### Página Principal (`index.html`)
- Se muestra la pregunta "¿Te gustaría ser mi novia?"
- Dos botones: **Sí** y **No**
- El botón "No" se moverá cuando intentes hacer clic
- El botón "Sí" te llevará a la página de la carta

### Página de Respuesta (`si.html`)
- Muestra una carta romántica personalizada
- Fondo espacial animado con múltiples elementos visuales
- Reproductor de música en la esquina inferior derecha
- Scroll para leer el contenido completo

### Personalización
Para personalizar el proyecto:
1. **Cambiar textos**: Edita los archivos HTML directamente
2. **Modificar estilos**: Ajusta los archivos CSS en `style/`
3. **Agregar música**: Coloca archivos MP3 en `audio/` y actualiza las referencias en los scripts
4. **Cambiar colores**: Modifica las variables de color en los archivos CSS

---

## 📁 Estructura del Proyecto

```
Propuesta-1/
│
├── index.html              # Página principal con la propuesta
├── si.html                 # Página de respuesta positiva
├── try.html                # Página alternativa de prueba
│
├── audio/                  # Archivos de audio
│   ├── gordo.mp3          # Efecto sonoro
│   ├── nuestroSueño.mp3   # Canción romántica
│   └── ojitosLindos.mp3   # Canción romántica
│
├── favicon/                # Iconos del sitio
│   ├── android-chrome-192x192.png
│   ├── android-chrome-512x512.png
│   ├── apple-touch-icon.png
│   ├── favicon-16x16.png
│   └── favicon-32x32.png
│
├── scripts/                # Archivos JavaScript
│   ├── script.js           # Lógica principal de la propuesta
│   └── si.js               # Lógica de la página de respuesta
│
└── style/                  # Archivos CSS
    ├── estilos.css         # Estilos de la página principal
    └── Si.css              # Estilos de la página de respuesta
```

---

## 🛠️ Tecnologías

Este proyecto está construido con tecnologías web estándar:

- **HTML5**: Estructura semántica y accesible
- **CSS3**: 
  - Animaciones y transiciones
  - Gradientes y efectos visuales
  - Media queries para responsive design
  - Keyframes para animaciones complejas
- **JavaScript (Vanilla)**:
  - Manipulación del DOM
  - Event listeners
  - Control de audio
  - Generación dinámica de elementos

### Fuentes Externas
- [Google Fonts - Great Vibes](https://fonts.google.com/specimen/Great+Vibes)
- [Google Fonts - Pacifico](https://fonts.google.com/specimen/Pacifico)
- [Google Fonts - Dancing Script](https://fonts.google.com/specimen/Dancing+Script)

---

## 🎨 Características Técnicas

### Animaciones CSS
- **@keyframes**: Para animaciones personalizadas (latido, aparición, desplazamiento)
- **Transiciones**: Efectos suaves en hover y cambios de estado
- **Transformaciones**: Escalado, rotación y traslación de elementos

### JavaScript Interactivo
- **Generación dinámica**: Creación de estrellas, planetas y otros elementos
- **Event handling**: Gestión de clicks, hover y eventos de audio
- **Manipulación del DOM**: Actualización dinámica del contenido

### Responsive Design
- Media queries para diferentes tamaños de pantalla
- Adaptación de fuentes y espaciados
- Optimización para móviles y tablets

---

## 🌈 Personalización Avanzada

### Cambiar Colores del Tema
Edita los archivos CSS para personalizar la paleta de colores:

```css
/* En estilos.css */
background: linear-gradient(135deg, #A778F9, #56B3FA);

/* En Si.css */
background: radial-gradient(circle at 50% 50%, #1a1a2e, #16213e, #0f3460);
```

### Agregar Más Canciones
En `scripts/si.js`, modifica el array de canciones:

```javascript
const canciones = [
    {nombre: "Tu Canción", artista: "Tu Artista", archivo: "audio/tuCancion.mp3"},
    // Agrega más canciones aquí
];
```

### Modificar el Texto de la Carta
Edita el contenido en `scripts/si.js` dentro de la variable `texto.innerHTML`.

---

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Si tienes ideas para mejorar esta propuesta romántica:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

---

## 📝 Licencia

Este proyecto está licenciado bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para más detalles.

---

## 💝 Agradecimientos

Este proyecto fue creado con mucho amor y dedicación. Cada línea de código, cada animación y cada detalle fue pensado para crear una experiencia única e inolvidable.

**Gracias por ser parte de esta historia.** 💕

---

## 📧 Contacto

Si tienes preguntas, sugerencias o simplemente quieres compartir tu experiencia usando este proyecto, no dudes en contactar.

---

<div align="center">

**Hecho con ❤️ y mucho cariño**

*"El amor no se mide en palabras, sino en acciones. Y este proyecto es mi forma de expresarlo."*

⭐ Si te gustó este proyecto, ¡dale una estrella!

</div>

