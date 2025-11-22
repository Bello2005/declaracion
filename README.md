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

> **⚠️ Importante**: Los archivos de audio originales no están incluidos en el repositorio por motivos de copyright. **Debes añadir tus propias canciones** en formato MP3 en la carpeta `audio/` y actualizar las referencias en los scripts para que la música funcione correctamente.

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

3. **Añade tus propias canciones** 🎵
   - Crea la carpeta `audio/` si no existe
   - Añade tus archivos de música en formato MP3
   - Actualiza las referencias en `scripts/script.js` y `scripts/si.js`
   - **Nota**: Los archivos de audio originales no están incluidos por copyright

4. **Accede a la aplicación**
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

### 🎵 Agregar Tus Propias Canciones (Súper Fácil)

**¡Buenas noticias!** Hemos simplificado el proceso al máximo. Ahora solo necesitas:
1. Añadir tu archivo MP3 a la carpeta `audio/`
2. Añadir una línea al archivo JSON

**¡Eso es todo!** No necesitas tocar código JavaScript. 🎉

---

#### 📋 Instrucciones Paso a Paso

##### **Paso 1: Prepara tus archivos de audio**

1. **Convierte tus canciones a formato MP3** (si no lo están ya)
   - Puedes usar herramientas online como [CloudConvert](https://cloudconvert.com/) o [Online-Convert](https://www.online-convert.com/)
   - O usa software como Audacity, VLC, etc.

2. **Renombra tus archivos** (opcional pero recomendado):
   - ✅ **Buenos nombres**: `miCancionFavorita.mp3`, `nuestra_cancion.mp3`, `amor-eterno.mp3`
   - ❌ **Evita**: `Mi Canción Favorita.mp3` (espacios), `canción.mp3` (caracteres especiales)
   - 💡 **Tip**: Usa solo letras, números, guiones (`-`) y guiones bajos (`_`)

3. **Coloca los archivos** en la carpeta `audio/`:
   ```
   Propuesta-1/
   └── audio/
       ├── canciones.json
       ├── miCancionFavorita.mp3    ← Tu nueva canción aquí
       ├── otraCancion.mp3          ← Otra canción aquí
       └── ...
   ```

---

##### **Paso 2: Edita el archivo `audio/canciones.json`**

1. **Abre el archivo** `audio/canciones.json` con cualquier editor de texto:
   - Bloc de notas (Windows)
   - TextEdit (Mac)
   - VS Code, Sublime Text, o cualquier editor que prefieras

2. **Añade tu canción** al array JSON. El formato es muy simple:

```json
[
    {
        "archivo": "gordo.mp3",
        "nombre": "Efecto Sonoro",
        "artista": "Efecto",
        "tipo": "efecto"
    },
    {
        "archivo": "musicaFondo.mp3",
        "nombre": "Música de Fondo",
        "artista": "Fondo",
        "tipo": "fondo"
    },
    {
        "archivo": "miCancionFavorita.mp3",
        "nombre": "Mi Canción Favorita",
        "artista": "Nombre del Artista",
        "tipo": "cancion"
    }
]
```

3. **Para cada canción nueva**, añade un objeto con esta estructura:
   ```json
   {
       "archivo": "nombreDelArchivo.mp3",
       "nombre": "Nombre que quieres mostrar",
       "artista": "Nombre del artista",
       "tipo": "cancion"
   }
   ```

---

##### **Paso 3: Ejemplo Completo**

Imagina que tienes 3 canciones:
- `amorEterno.mp3` - "Amor Eterno" de Rocío Dúrcal
- `besameMucho.mp3` - "Bésame Mucho" de Consuelo Velázquez
- `laVidaEsBella.mp3` - "La Vida Es Bella" de Il Divo

Tu archivo `canciones.json` se vería así:

```json
[
    {
        "archivo": "gordo.mp3",
        "nombre": "Efecto Sonoro",
        "artista": "Efecto",
        "tipo": "efecto"
    },
    {
        "archivo": "musicaFondo.mp3",
        "nombre": "Música de Fondo",
        "artista": "Fondo",
        "tipo": "fondo"
    },
    {
        "archivo": "amorEterno.mp3",
        "nombre": "Amor Eterno",
        "artista": "Rocío Dúrcal",
        "tipo": "cancion"
    },
    {
        "archivo": "besameMucho.mp3",
        "nombre": "Bésame Mucho",
        "artista": "Consuelo Velázquez",
        "tipo": "cancion"
    },
    {
        "archivo": "laVidaEsBella.mp3",
        "nombre": "La Vida Es Bella",
        "artista": "Il Divo",
        "tipo": "cancion"
    }
]
```

---

##### **Paso 4: Verifica que todo funcione**

1. **Guarda el archivo** `canciones.json`
2. **Abre** `index.html` en tu navegador
3. **Haz clic en "Sí"** para ir a la página de la carta
4. **Verifica** que el reproductor muestre tus canciones
5. **Prueba** que la música se reproduzca correctamente

---

#### ⚠️ Notas Importantes

1. **Formato JSON válido**:
   - Cada objeto debe estar separado por comas (`,`)
   - El último objeto NO debe tener coma al final
   - Usa comillas dobles (`"`) para las cadenas de texto
   - No olvides los corchetes `[ ]` al inicio y final

2. **Tipos de audio**:
   - `"tipo": "efecto"` - Para efectos sonoros (como el sonido del botón "No")
   - `"tipo": "fondo"` - Para música de fondo en la página principal
   - `"tipo": "cancion"` - Para canciones en el reproductor principal

3. **Si algo no funciona**:
   - Verifica que el nombre del archivo en `"archivo"` coincida exactamente con el nombre real del archivo
   - Asegúrate de que el archivo MP3 esté en la carpeta `audio/`
   - Revisa la consola del navegador (F12) para ver si hay errores
   - Verifica que el JSON esté bien formateado (puedes usar [JSONLint](https://jsonlint.com/))

4. **Archivo de ejemplo**:
   - Si necesitas ayuda, consulta `audio/canciones.ejemplo.json` para ver un ejemplo completo

---

#### 🎯 Resumen Rápido

```
1. Coloca tu MP3 en audio/
2. Abre audio/canciones.json
3. Añade: {"archivo": "tuArchivo.mp3", "nombre": "Tu Canción", "artista": "Tu Artista", "tipo": "cancion"}
4. ¡Listo! 🎉
```

> 💡 **Tip Pro**: Si tienes muchas canciones, puedes copiar y pegar el objeto JSON y solo cambiar los valores. ¡Es súper rápido!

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

