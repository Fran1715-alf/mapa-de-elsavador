# Explora El Salvador

Página web con un mapa interactivo de El Salvador. Permite conocer información general sobre los departamentos y explorar sus divisiones territoriales.

## Funciones

- Seleccionar un departamento en el mapa para ver su información.
- Consultar su cabecera, extensión, habitantes, historia y lugares turísticos.
- Explorar los departamentos por zona geográfica.
- Ver las divisiones en el mapa de cada departamento.

Las líneas de las divisiones provienen de [geoBoundaries](https://www.geoboundaries.org/api/current/gbOpen/SLV/ADM2/) y representan límites de 2007; no necesariamente corresponden a la organización territorial actual.

## Tecnologías utilizadas

- HTML, CSS y JavaScript.
- [D3.js](https://d3js.org/) para dibujar los mapas.
- [AOS](https://michalsnik.github.io/aos/) para las animaciones al desplazarse por la página.
- [Tailwind CSS](https://tailwindcss.com/) para los estilos.

## Cómo ejecutar el proyecto

1. Abre la carpeta del proyecto en Visual Studio Code.
2. Instala la extensión **Live Server**, si aún no la tienes.
3. Haz clic derecho en `index.html` y selecciona **Open with Live Server**.

Se necesita conexión a internet para cargar Tailwind CSS desde su CDN.

## Archivos principales

```text
mapa-de-elsavador/
├── index.html                 # Estructura de la página
├── css/
│   ├── estilo.css             # Estilos del proyecto
│   └── aos.css                # Estilos de las animaciones
└── js/
    ├── App.js                 # Funciones e interacción de los mapas
    ├── datos.js               # Información de los departamentos
    ├── elsalvador.geojson     # Coordenadas para dibujar el mapa
    ├── d3.min.js              # Biblioteca D3
    └── aos.js                 # Biblioteca de animaciones
```
