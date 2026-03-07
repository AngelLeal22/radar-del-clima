# 🌦️Pronóstico del Clima App
Una aplicación web sencilla y elegante para consultar el clima, construida con HTML5, CSS3 y JavaScript vanila. El proyecto destaca por su interfaz limpia y una experiencia de usuario fluida con cambios dinámicos de fondo según la temperatura.

<br>


# 🚀Características
Interfaz Adaptable: Diseño centrado con una barra de búsqueda expandible mediante transiciones suaves de CSS.

Fondos Dinámicos: El color de fondo de la aplicación cambia automáticamente para reflejar el estado del clima (frío, templado o noche).

Diseño Moderno: Uso de gradientes visuales, sombras suaves (box-shadow) y la fuente tipográfica Jost de Google Fonts.

Iconografía: Integración con Font Awesome para una navegación intuitiva.


<br>
      


# 🛠️ Tecnologías Utilizadas
HTML5: Estructura semántica del sitio.

CSS3: Estilos personalizados, Flexbox para el centrado y animaciones de transición.

JavaScript: Lógica para la manipulación del DOM y el cambio de estados visuales.

Font Awesome: Para los iconos de búsqueda.


<br>


# 📁 Estructura del Proyecto
├── index.html      # Estructura principal de la aplicación.

├── style.css       # Estilos, gradientes y animaciones.

└── index.js        # Lógica de actualización de fondo según temperatura.


<br>

# ⚙️ Funcionamiento de la Lógica
La aplicación incluye una función inteligente llamada updateBackground(temp) que ajusta el tema visual dependiendo de los grados ingresados:

Menos de 15°C: Se aplica un tema frío (azul claro y gélido).

Entre 15°C y 25°C: Se aplica un tema nocturno/oscuro.

Más de 25°C: Regresa al tema original (cielo despejado y cálido).

<br>

# 🎨 Vista Previa de Estilos

Estado,Colores (Gradiente)

Original/Cálido,#00b4db → #0083b0

Frío (.cold),#83a4d4 → #b6fbff

Noche (.night),#2c3e50 → #000000

<br>

# 📝 Cómo usarlo
Clona este repositorio o descarga los archivos.

Abre el archivo index.html en tu navegador preferido.

¡Listo! Puedes integrar una API de clima (como OpenWeather) para conectar la función de temperatura con datos reales.

