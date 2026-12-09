# Herbario Escolar

Página de inicio, Herbario 3D (10 plantas medicinales) y panel administrativo.

## Estructura de carpeta
```
herbario-final/
├─ index.html     estructura de la página
├─ styles.css     estilos
├─ script.js      página de inicio: textos por defecto, galería, equipo, dashboard y navegación
├─ visor.js       modelo 3D del Herbario y datos de las 10 plantas (lista PLANTS)
├─ hero3d.js      modelos 3D que giran en la portada
├─ admin.js       panel administrativo (base de datos e imágenes)
├─ three.min.js   librería 3D (no editar)
└─ img/           galeria-1.jpg a galeria-4.jpg
```
Los 7 archivos de arriba y la carpeta `img/` deben estar juntos.

## Cómo verla en Visual Studio Code
1. Archivo > Abrir carpeta > `herbario-final`.
2. Instala la extensión **Live Server**.
3. Clic derecho en `index.html` > "Open with Live Server".

## Qué editar
- Textos por defecto de la portada, definición, bloques, equipo y agradecimientos: objeto `SITE` al inicio de `script.js`.
- Plantas (propiedades, uso, precauciones, forma 3D): lista `PLANTS` en `visor.js`.
- Colores y estilos: variables al inicio de `styles.css`.

## Panel administrativo
Usa la base de datos y el almacenamiento de imágenes de la página publicada en Claude, así que **no se activa en esta carpeta local**: aquí la página se ve con los textos por defecto de `script.js`.
En la página publicada, el enlace **Administrar** (menú de arriba, solo editores) permite cargar y editar: portada, "¿Qué es un herbario?", bloques de fases y habilidades, aviso importante, información del proyecto, agradecimientos, galería, equipo con fotos, contactos, fotos y textos de cada planta, y descargar una copia de seguridad.
Para una base de datos propia hace falta un servidor (por ejemplo Node.js con SQLite o PostgreSQL).
