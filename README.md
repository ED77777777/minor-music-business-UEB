# Minor Music Business 2027 — GitHub Pages

Micrositio estático, sin dependencias externas ni compilación. Versión reconstruida a partir del paquete Netlify disponible y los cambios acordados en la conversación. No fue posible consultar la versión publicada en Netlify, por lo que no se garantiza que contenga todas las modificaciones manuales posteriores.

## Antes de publicar

1. Abre `config.js` con un editor de texto. Pega el enlace de **recopilación de respuestas** de Microsoft Forms 2027-01 en `FORM_URL`, dentro de las comillas. El enlace no está disponible en los archivos originales. Mientras quede vacío, el sitio ofrece orientación por correo.
2. Valida la autorización institucional de datos personales, las fechas de inscripción, los permisos del formulario y la información curricular. El simulador no registra ni envía datos y está diseñado para estudiantes activos de Formación Musical. Las sustituciones de electivas solo cuentan de manera orientativa cuando el estudiante declara aval previo.
3. La etiqueta `noindex, nofollow` evita solicitar indexación en buscadores durante la revisión. No es un control de acceso. Cuando la Universidad autorice indexar, elimina esa etiqueta de `index.html` si procede.
4. No publiques datos personales, historiales académicos ni matrices individuales en el repositorio público.

## Despliegue sin terminal

1. Descomprime el ZIP. En GitHub crea un repositorio público llamado `minor-music-business-2027`. Puedes inicializarlo con un README.
2. En el repositorio entra a Code → Add file → Upload files. Arrastra los **contenidos** del ZIP extraído, incluyendo `index.html`, `config.js`, `assets/` y `README.md`; conserva la carpeta assets. No subas el ZIP como único archivo ni una carpeta contenedora extra. El archivo `.nojekyll` debe quedar en la raíz: si tu sistema lo oculta, puedes crearlo mediante Add file → Create new file y escribir `.nojekyll` como nombre.
3. Confirma los cambios (Commit changes) a `main`.
4. Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: main → /(root) → Save.
5. Comprueba el resultado en Settings → Pages → Visit site cuando el despliegue esté publicado. La URL habitual será `https://TU-USUARIO.github.io/minor-music-business-2027/`.
6. Prueba las siete pestañas, la selección de rutas, los créditos del simulador, la descarga JPG y el formulario desde otra cuenta institucional. Para actualizar el enlace más adelante, edita `config.js` en GitHub y confirma los cambios.

Documentación oficial: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Archivos
- index.html: contenido y navegación por anclas.
- config.js: URL institucional.
- assets/site.css: estilos responsivos.
- assets/site.js: navegación y enlace.
- assets/rutas.js: explorador de rutas.
- assets/simulador.js: simulador académico.
- assets/rutas-2027.jpg: diagrama estático.
- .nojekyll: publicación estática directa.

## Fuentes académicas de referencia
Infografía institucional del Minor aportada al proyecto, correo de Programas Virtuales del 23 de noviembre de 2026 y decisiones de Coordinación registradas en la conversación. Oferta específica de PV4–PV6 pendiente de confirmación. Denominación formal de las certificaciones sujeta a revisión institucional.
