# Resumen para retomar el trabajo (Codex u otro agente)

Hackatón Mentorías 2 (UEES · Eureka). Objetivo: mejorar el sitio de Andrés Barriga (andresbarriga.com) para captar clientes y para SEO, GEO y AEO.
Última actualización: 21 de diciembre de 2026.

## 1. Dónde está cada cosa

| Carpeta | Qué es | ¿Se edita? |
|---|---|---|
| `pagina-andres-barriga-v2/` | **Copia de trabajo. Todos los cambios están aquí.** Repositorio git en esta carpeta (rama principal, sin remoto). | Sí |
| `pagina-andres-barriga-v2/public_html/` | El sitio que se sube al hosting | Sí |
| `pagina-andres-barriga-v2/private/` | PHP del formulario de contacto (fuera de public_html) | Solo con mucho cuidado |
| `pagina-andres-barriga/` | Código original sin tocar. Sirve de respaldo y para comparar. | **No** |
| `Drive andres/` | Información de Andrés: proyectos, fotos, casos y resultados. Es la fuente de los datos. | No |
| `Desarrolladores/` | Fotos originales del equipo del hackatón | No |
| `auditoria/` | Auditoría, planes y registro de cambios (ver la sección 4) | Sí (docs) |
| `00_OBJETIVO_Y_CONTEXTO.md` | Reglas del proyecto | Leer primero |

Historial de commits en `pagina-andres-barriga-v2`:

- `ab225b7`: GEO, SEO y AEO (schema, llms.txt, sitemap, FAQ), página de resultados y trayectoria ampliada.
- `3710816`: rediseño orientado a captar clientes, páginas por servicio, mentores y SEO de IA.
- `bfe3b25`: corrección de la duración de Quick Wins.
- El siguiente commit: nombres del equipo y este resumen.

## 2. Cómo verlo en local

```bash
python3 pagina-andres-barriga-v2/preview.py
```

Abrir http://127.0.0.1:8771/index.html.

La vista previa permite revisar el formulario. El envío de correo requiere PHP y SMTP configurados en el hosting.

## 3. Arquitectura del sitio (importante antes de tocar)

- **HTML estático:** un archivo por página, sin framework. Las rutas son relativas, así que las páginas nuevas van en la raíz de `public_html`, nunca en subcarpetas.
- **Librerías:** Barba.js (transiciones entre páginas), Locomotive Scroll (scroll suave; la instancia se crea en `reference_index_new.js` y cada sección necesita `data-scroll-section`), GSAP + ScrollTrigger y jQuery.
- **CSP estricta en `.htaccess`:**
  - No se permite JS inline (ni `onclick`, ni `<script>` con código); solo archivos .js propios.
  - No modificar el script inline con hash del `<head>`.
  - Imágenes, videos y conexiones solo del mismo dominio.
- **Formulario seguro:**
  - Archivos: `assets/js/modules/contact/form.js`, `api/contact.php` y `private/contact/`.
  - Funciona con token CSRF, honeypot `website` y JSON.
  - El servidor solo acepta `nombre`, `email`, `mensaje` y `privacy=accepted-v1`; el mensaje tiene un máximo de 5000 caracteres.
  - El campo "servicio" del formulario se agrega dentro de `mensaje` antes de enviar. No agregar campos nuevos sin cambiar `private/contact/Contact/Inquiry.php`.
- **CSS nuevo:** todo lo del rediseño está en `assets/css/geo_sections.css`, en la sección "REDISEÑO ORIENTADO A LEADS", con clases que empiezan por `ab-`.
- **JS nuevo:** `assets/js/modules/leads.js`. Lo inicia `reference_index_new.js` con `window.SiteLeads.init()`. Maneja:
  - los botones `[data-cotizar="Servicio"]`, que bajan al formulario `#cotizar` con el servicio ya elegido;
  - los botones `[data-resena="Nombre"]`, que abren el formulario con "Reseña para Nombre:";
  - las animaciones `.ab-reveal`;
  - los carruseles `[data-ab-carousel]`.
- **Caché:** al cambiar CSS o JS, sube el `?v=` en todos los HTML. Los valores actuales son `geo_sections.css?v=20261221h` y `leads.js?v=20261221h`.
- **Imágenes nuevas:** van en `assets/images/ab/` (rediseño) y `assets/images/mentores/` (equipo). Usar JPG de 800 a 1600 px.

## 4. Documentos de la auditoría (`auditoria/`)

- `01_AUDITORIA_GEO_SEO_AEO.md`: diagnóstico.
- `02_PLAN_DE_ACCION.md`: plan inicial.
- `03_PRUEBA_ANTES_DESPUES_IAS.md`: prueba de cómo responden las IAs.
- `04_CAMBIOS_APLICADOS.md`: **registro de todo lo aplicado**. Hay que mantenerlo al día.
- `05_PLAN_REDISENO.md`: plan del rediseño, con la tabla de prensa y las preguntas abiertas.
- Resumen en Claude Docs: https://claude.ai/artifact/VnYq9nwqyyjta5pcfWGDLE

## 5. Lo que ya está hecho

- **Portada (`index.html`):**
  - La portada elegida usa la foto del cartel Guinness, título «Consultoría de IA» y texto completo a la izquierda. El botón «Ver el récord Guinness» enlaza a trayectoria.html#record-guinness. Las cifras aparecen al deslizar.
  - Debajo: carrusel de logos de medios y AI Champions con 6 fotos y el desplegable "¿Qué es un AI Champion?".
  - Los bloques «Para gerentes» y «Para equipos» se retiraron temporalmente.
  - Servicios con "Ver más" y "Cotizar".
  - Siguen «Quién soy», Mentores, retorno de la inversión, carrusel de clientes con 10 logos, cinco videos de cuatro participantes, preguntas frecuentes, galería de cinco fotos y formulario.
- **Páginas de servicio:** `servicio-alfabetizacion-ia.html`, `servicio-curso-ejecutivo-ia.html` y `servicio-aceleracion-ia.html`. Cada una tiene ficha, Cotizar, casos y JSON-LD de Service y BreadcrumbList.
- **`servicios.html`:** botones Cotizar y "Ver programa completo".
- **`asesorias.html`:** banda de fotos y Cotizar por plan. El robot que cae sigue funcionando.
- **`trayectoria.html`:**
  - Guinness en grande, con carrusel de fotos y video.
  - Tabla "En medios" con 10 notas.
  - Publicaciones, con el GEM enlazado a https://gemecuador.org/.
  - Animaciones de entrada.
- **`mentores.html`:**
  - 9 perfiles del equipo del hackatón, distribuidos en filas de cinco y cuatro en escritorio, con foto, rol, proyecto y reseñas.
  - Las reseñas se envían con el formulario y se publican a mano: en cada perfil hay un bloque `<blockquote class="ab-review">` comentado para pegarlas, y hay que actualizar el contador.
- **En todas las páginas:**
  - Formulario de cotización al final, en lugar de "Colaboremos juntos".
  - Foto de fondo en el encabezado de las páginas internas.
  - Menú con 7 enlaces; en pantallas de 1180 px o menos se muestra el botón "Menú".
- **SEO, GEO y AEO:**
  - Títulos y descripciones con "consultoría de IA", "adopción de IA" y "aceleración de IA".
  - Schema con `serviceType`, `knowsAbout` y `subjectOf` (prensa).
  - `sitemap.xml` con las 11 URLs.
  - `llms.txt` actualizado.
  - Redirecciones del GEM viejo a gemecuador.org en `.htaccess`.

## 6. Reglas que hay que respetar

- No inventar cifras, reseñas, testimonios ni proyectos. Los datos salen de `Drive andres/` o de lo que confirme el equipo.
- Datos confirmados:
  - más de 1.500 personas capacitadas;
  - Quick Wins: más de USD 15.000 de valor y más de 1.500 horas al año;
  - la base es Guayaquil;
  - la marca es "Andrés Barriga Consultoría";
  - se pueden publicar los nombres, logos y testimonios de los clientes;
  - el equipo dio permiso para publicar sus fotos.
- Quick Wins dura 2 meses (edición de agosto a septiembre de 2026). La primera edición fue de febrero a abril de 2026; en el sitio se muestran las fechas.
- No romper el formulario ni su seguridad. No agregar JS inline.
- Mantener las animaciones y la identidad visual. Todo el contenido va en español.
- No subir el ZIP, claves ni configuración real al repositorio.

## 7. Pendientes

1. Publicar en el hosting:
   - subir `public_html/` y `private/`;
   - enviar el sitemap a Google Search Console;
   - probar el formulario real.
2. Revisar en Safari e iPhone, sobre todo el robot de Asesorías y el scroll.
3. Agregar reseñas reales a los perfiles cuando lleguen.
4. Opcional: cambiar la foto de Marco Gutiérrez (selfie con el celular tapando la cara).
5. Conflicto de cifras: la página de certificación de la UEES dice "más de 700" capacitados; el sitio usa 1.500 (confirmado por el equipo).
6. Opcional: más notas de Forbes o El Universo si aparecen.

## Academia conectada (21 de diciembre de 2026)

- La academia (app compilada con Vite y React) se copió de `~/Downloads/academia/` a `public_html/academia/`, así que queda en andresbarriga.com/academia/. Ya trae enlaces de vuelta: `../index.html` y `../contacto.html`.
  - Cumple la CSP del sitio: no tiene JS inline ni recursos externos.
  - Tiene `noindex`, por eso no está en el sitemap.
- **Menú:** botón "Academia" después de "Servicios" en todas las páginas (`href="academia/"` con `data-barba-prevent="self"`, porque no es una página de Barba).
  - Con 8 enlaces, hasta 1440 px de ancho se muestra el botón "Menú".
- **Landing:** sección `#academia` (clase `.ab-academy`) entre Servicios y "Quién soy", con las 4 portadas de los minicursos.
- **Clientes:** dos filas (`.ab-clientes-rows`) en sentidos opuestos, sin líneas, con logos que flotan.
  - No se detienen al pasar el mouse ni al hacer clic.
  - Solo se detienen si el sistema tiene activada la opción "reducir movimiento".
- **Para actualizar la academia:** recompila y vuelve a copiar la carpeta completa a `public_html/academia/`.
