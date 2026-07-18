# Café Epoca — Web Oficial

Sitio web profesional para **Café Epoca**, un café-bar ubicado en Calle Puerta de Plasencia 22, Córdoba.

## Estructura

```
cafe-epoca/
├── index.html          # Página principal
├── style.css           # Estilos CSS (variables, flexbox, grid, animaciones)
├── script.js           # JavaScript (menú responsive, scroll, validación, animaciones)
├── sitemap.xml         # Sitemap para SEO
├── robots.txt          # Configuración para crawlers
├── assets/
│   └── favicon.svg     # Favicon del sitio
└── README.md           # Este archivo
```

## Tecnologías

- HTML5 semántico
- CSS3 (variables, flexbox, grid, media queries, animaciones)
- JavaScript ES6 (sin librerías externas)

## Personalización

### Imágenes

El sitio incluye marcadores de posición para las siguientes imágenes:
- **Hero**: Imagen de fondo espectacular del establecimiento
- **Sobre nosotros**: Fotografía del interior
- **Galería**: 6 espacios para fotos (terraza, barra, interior, desayunos, tapas, cócteles)

Reemplaza los `gallery__placeholder` por imágenes reales del negocio respetando las proporciones indicadas.

### Contenido

- **Teléfono**: `+34 677 60 55 17`
- **Dirección**: C/ Puerta de Plasencia, 22, 14010 Córdoba
- **Horario**: Lunes a Sábado 8:00–24:00, Domingo cerrado

### Colores

Los colores están definidos como variables CSS en `:root`. Modifica `style.css` para adaptarlos.

## Despliegue

1. Sube todos los archivos a la raíz de tu hosting
2. Asegúrate de que `index.html` sea el documento principal
3. Configura el dominio `cafeepocacordoba.es` (o el que corresponda)
4. Actualiza el `canonical` y las URLs en `sitemap.xml` y `robots.txt`

## SEO

- Meta etiquetas Open Graph y Twitter Card
- Schema.org LocalBusiness (café, horarios, valoraciones, coordenadas)
- Sitemap XML y robots.txt
- Estructura semántica HTML5
- Jerarquía de encabezados correcta

## Rendimiento

- Carga diferida del mapa de Google Maps (`loading="lazy"`)
- Fuentes optimizadas con `preconnect` y `display=swap`
- Transiciones y animaciones CSS optimizadas
- Sin librerías externas (código limpio y ligero)
