# Decisiones de Diseño — Café Epoca

## Análisis del Negocio

Café Epoca es un café-bar en el barrio de Levante de Córdoba, con una calificación de **4.3/5** basada en más de 620 reseñas. Ofrece desayunos, tapas, cervezas, vinos y cócteles en un ambiente **moderno pero relajado**. Precios populares (1–10 €). Dispone de **terraza exterior**.

### Público Objetivo

- Vecinos del barrio de Levante
- Trabajadores que buscan desayuno rápido
- Parejas y grupos de amigos para tapeo
- Clientes que ven deportes en pantalla
- Personas que buscan terraza con ambiente

### Personalidad de Marca

- **Accesible** — precios populares, trato cercano
- **Moderno** — local actual, ambiente joven
- **Versátil** — funciona de mañana, tarde y noche
- **Cordobés** — arraigado en el barrio, tapas y jamón

---

## Decisiones Visuales

### Paleta de Colores

Basada en la estética de un café-bar tradicional andaluz con toques modernos:

| Color | Código | Uso |
|-------|--------|-----|
| Primary | `#C17F3A` | Dorado cálido — acentos, botones, iconos |
| Primary Light | `#D9A05B` | Versión más clara para hover/hero |
| Primary Dark | `#A0642E` | Versión oscura para hover |
| Secondary | `#2C1810` | Marrón profundo — títulos, footer |
| Background | `#FAF7F2` | Crema cálido — fondo general |
| Background Alt | `#F2EDE4` | Crema más oscuro — secciones alternas |
| Text | `#1C1512` | Casi negro — texto principal |
| Text Light | `#6B5C53` | Gris-marrón — texto secundario |

**Justificación**: Los tonos tierra y dorados evocan el café recién hecho, el jamón, la calidez del trato andaluz y la luz de Córdoba. El contraste entre el marrón oscuro y el dorado transmite una mezcla de tradición (oscuro) y calidez moderna (dorado).

### Tipografía

- **Títulos**: Playfair Display — Serif elegante, transmite tradición y calidad. Se usó una variante itálica para el nombre "Epoca" que le da un toque sofisticado.
- **Cuerpo**: Inter — Sans-serif moderna, excelente legibilidad en pantalla. Contrasta con la serif de títulos para crear una jerarquía clara.

**Justificación**: Playfair Display evoca la tradición de la hostelería cordobesa, mientras que Inter mantiene la web moderna, limpia y rápida. Esta combinación es usada por marcas premium como Apple y Stripe.

### Espaciado

Sistema de 8px modular (8, 16, 24, 32, 48, 64, 96, 128px). Cada elemento sigue esta progresión para mantener un ritmo visual consistente.

---

## Decisiones de UX

### Hero con Animación

El hero ocupa toda la pantalla con un fondo degradado oscuro. Los elementos aparecen con animación `fadeInUp` escalonada para dirigir la mirada del usuario:
1. Badge de categoría
2. Nombre del negocio
3. Subtítulo
4. Botones CTA

### Navegación Sticky

La barra de navegación pasa de transparente a sólida con `backdrop-filter: blur(20px)` al hacer scroll. Esto mejora la legibilidad sin perder la sensación de modernidad.

### Scroll Animado

Los elementos aparecen al hacer scroll usando `IntersectionObserver`, lo que reduce el JavaScript necesario y mejora el rendimiento respecto a listeners de scroll.

### Botones Flotantes (FAB)

Dos botones fijos en la esquina inferior derecha para llamada telefónica y WhatsApp. Aparecen al hacer scroll hacia abajo para acción inmediata sin interrumpir la navegación.

### Footer Oscuro

El footer en color secundario oscuro contrasta con el fondo claro del resto de la página, proporcionando un cierre visual sólido y transmitiendo solidez.

---

## Decisiones Técnicas

### HTML Semántico

- Uso de `header`, `main`, `section`, `article`, `footer`, `blockquote`, `dl`, `nav`
- Atributos `aria-label`, `aria-expanded`, `aria-controls`, `role` para accesibilidad
- Skip link para navegación por teclado

### Schema.org LocalBusiness

Datos estructurados completos con:
- Nombre, dirección, teléfono
- Coordenadas GPS
- Horario de apertura
- Valoración media y número de reseñas
- Tipo de pago aceptado
- Enlace al menú

### SEO On-Page

- Meta description optimizada
- Open Graph y Twitter Cards
- Etiquetas canonical
- Jerarquía H1 → H2 → H3 correcta
- Sitemap XML y robots.txt

### Rendimiento

- Sin librerías externas (0 dependencias)
- Fuentes con `display=swap` para evitar FOIT
- Mapa con `loading="lazy"`
- Animaciones CSS (GPU aceleradas) en lugar de JavaScript
- `preconnect` a Google Fonts para reducir latencia
- `requestAnimationFrame` para scroll handler

### Accesibilidad

- Contraste de color ≥ 4.5:1 en todo el texto
- Skip link al inicio
- Estados de foco visibles en todos los elementos interactivos
- Atributos ARIA en navegación y formulario
- Validación de formulario en cliente con mensajes de error claros
- `prefers-reduced-motion` para usuarios con sensibilidad al movimiento
- Navegación por teclado completa

---

## Impacto Estimado

| Métrica | Mejora |
|---------|--------|
| Velocidad de carga | Muy alto — sin librerías, mínimo JS |
| SEO local | Alto — Schema.org, Google Maps, datos estructurados |
| Usabilidad móvil | Alto — diseño responsive, FAB, menú hamburguesa |
| Confianza del cliente | Alto — opiniones reales, mapa, datos de contacto |
| Tasa de conversión | Medio — CTAS claros, WhatsApp directo, formulario |
| Accesibilidad | Alto — WCAG 2.1 AA en todas las áreas clave |
