# andresbarriga.com: plan y resultados

**Hackatón Mentorías 2 · UEES · Eureka · Grupo 1**
Diciembre de 2026

**Equipo:** Anthony Asanza, Daniel Intriago, Elijah Moshe Frank Daza, Gabriela Gallardo, Jinkun Chen, José Nuques, Lolita Ordóñez, Marco Gutiérrez y Sebastián Rodas.

**Repositorio:** https://github.com/MENTORIAS-IA-HACKATHON-CHALLENGE/Grupo-1--Winners

---

## 1. El reto

Mejorar el sitio web de Andrés Barriga, consultor de IA en Guayaquil, con dos objetivos:

1. **Que las IAs y los buscadores lo encuentren y lo citen** (SEO, GEO y AEO).
2. **Que el sitio convierta visitas en clientes**: que una empresa interesada pueda pedir una cotización en pocos clics.

---

## 2. Punto de partida: qué encontramos

Auditamos las 6 páginas publicadas, el micrositio del GEM, las cabeceras, el acceso de los bots de IA y cómo aparece Andrés en búsquedas con IA.

| Área | Estado inicial |
|---|---|
| Puntaje geo-check (preparación para IAs) | **49/100** |
| `robots.txt`, `sitemap.xml`, `llms.txt` | No existían (error 404) |
| Datos estructurados (JSON-LD) | Ninguno en ninguna página |
| Idioma de la portada | Declarado en inglés |
| Contenido citable | 419 palabras en la portada, sin preguntas frecuentes |
| Evidencia (Guinness, GEM, casos con horas liberadas) | Casi no aparecía en la web; cifras que se veían como "0+" |
| Andrés en búsquedas con IA | Lo confundían con otros Andrés Barriga de Chile; el dominio no aparecía |
| Conversión | Un solo formulario, en Contacto; ningún botón de cotizar en los servicios |

**Hallazgo principal:** las IAs sí podían entrar al sitio, pero **no sabían quién es Andrés**. El problema no era técnico de acceso, sino de identidad y evidencia.

---

## 3. El plan

### Objetivos medibles

- Subir de **49/100 a 85 o más** en geo-check.
- Que al menos **2 de 4 IAs** (ChatGPT, Perplexity, Claude y Gemini) mencionen a Andrés en una prueba fija de 6 preguntas.
- Que **cada página tenga un camino directo a la cotización**.

### Principios que seguimos

- **No inventar nada:** cifras, testimonios y casos salen solo de los documentos de Andrés o de lo que él confirmó.
- **No romper lo que funcionaba:** las animaciones, la identidad visual y la seguridad del formulario se conservaron.
- **Trabajar sobre una copia:** el código original quedó intacto como respaldo, y cada cambio se registró en git.
- **Todo en español** y pensado para Guayaquil y el resto de Ecuador.

### Fases

| Fase | Qué hicimos | Para qué |
|---|---|---|
| 1. Auditoría | Diagnóstico técnico, de datos estructurados, de contenido, GEO y visual | Saber qué arreglar primero |
| 2. Base técnica de GEO y SEO | `robots.txt`, `sitemap.xml`, `llms.txt`, JSON-LD, idioma, canonical y Open Graph | Que buscadores e IAs entiendan el sitio |
| 3. Identidad y evidencia | Datos estructurados de Andrés y su consultoría, prensa y cifras verificadas | Que las IAs sepan quién es y lo puedan citar |
| 4. Rediseño para conversión | Nueva portada, una página por servicio, botones Cotizar y formulario al final de cada página | Convertir visitas en solicitudes |
| 5. Contenido nuevo | Trayectoria con el Guinness, prensa, Mentores y Academia | Mostrar la evidencia y el ecosistema |
| 6. Pruebas y entrega | Escritorio y celular, enlaces, consola, documentación y repositorio | Entregar algo estable |

---

## 4. Lo que construimos

### 4.1 SEO, GEO y AEO

- **Palabras clave prioritarias** en títulos, descripciones y metadatos de todas las páginas: *consultoría de IA*, *adopción de IA* y *aceleración de IA*.
- **Datos estructurados (JSON-LD):**
  - ficha de Andrés (Person), con su prensa (`subjectOf`) y temas de experiencia;
  - ficha de la consultoría (ProfessionalService), con los tipos de servicio;
  - una ficha por servicio (Service);
  - rutas de navegación (BreadcrumbList);
  - preguntas frecuentes (FAQPage).
  - Los nombres de los tipos van en inglés porque así lo exige el estándar Schema.org; el contenido está en español.
- **Archivos para buscadores e IAs:**
  - `sitemap.xml` con las 11 páginas indexables;
  - `llms.txt` con un resumen del sitio pensado para IAs;
  - `robots.txt`.
- **Una URL por tema:** cada servicio tiene su propia página, sin URLs duplicadas.
- **GEM Ecuador** enlazado a https://gemecuador.org/, con redirección de las rutas antiguas.

### 4.2 Rediseño orientado a captar clientes

**Portada nueva, en este orden:**

1. Foto del récord Guinness de fondo, Andrés, el título "Consultoría de IA", los botones Cotizar y Ver resultados, y las cifras +1.500 capacitados, 495 participantes, 17 soluciones y 30–60 % menos tiempo.
2. Franja "En medios": Guinness, El Universo, Expreso, Forbes Ecuador, RCN y La República.
3. AI Champions rodeado de fotos de programas, con "¿Qué es un AI Champion?".
4. "Para gerentes" y "Para equipos", cada uno con su proceso paso a paso.
5. Servicios.
6. Portada de acceso a la Academia.
7. Quién soy, Mentores, retorno de la inversión, clientes en dos filas en movimiento, testimonios en video, preguntas frecuentes y galería.

**Conversión:**

- Botón **Cotizar** en cada servicio y en cada plan de asesoría. Baja al formulario con el servicio ya elegido.
- **Formulario de cotización al final de cada página**, en lugar del antiguo "Colaboremos juntos".
- **Páginas propias por servicio:** Alfabetización en IA, Curso ejecutivo y Aceleración de IA, cada una con ficha, casos y su botón Cotizar.

**Páginas internas:**

- Foto de fondo con texto sombreado en el encabezado.
- **Trayectoria:** el récord Guinness en grande, carrusel de fotos y video, y una tabla de 10 notas de prensa.
- **Asesorías:** fotos y Cotizar por plan; el robot animado sigue funcionando.
- **Mentores:** perfiles de los 9 desarrolladores, con foto, rol, proyecto y reseñas.

### 4.3 Academia conectada

- La academia de cursos de IA quedó dentro del mismo sitio, en **andresbarriga.com/academia/**.
- Tiene botón propio en el menú de todas las páginas y una portada de acceso en la landing.
- La academia también enlaza de vuelta al sitio principal y a contacto.

### 4.4 Navegación

- Menú superior con 8 secciones: Trayectoria, Servicios, Academia, Resultados, Mentores, Asesorías, Contacto y el enlace al GEM.
- Menú desplegable con íconos para cada sección.

---

## 5. Resultados

### Lo que cambió (verificado en el código)

| Indicador | Antes | Después |
|---|---|---|
| Páginas del sitio | 6 | 12, más la Academia |
| Páginas con datos estructurados | 0 | Todas |
| `sitemap.xml`, `robots.txt`, `llms.txt` | No existían | Creados y actualizados |
| Páginas con formulario de cotización | 1 | Todas las páginas comerciales |
| Botones "Cotizar" con servicio preseleccionado | 0 | En cada servicio, cada plan y la portada |
| URLs propias por servicio | 0 | 3 |
| Enlaces de prensa visibles | 0 | 10 en Trayectoria y 6 en la portada |
| Idioma de la portada | Inglés | Español |
| Cifra de capacitados | "500" o "0+" | +1.500 (confirmada) |

### Calidad

- Revisado en escritorio (1024 y 1280 px) y celular (375 px): no hay desbordes ni enlaces rotos en las 12 páginas, y la consola no muestra errores.
- La seguridad del formulario se mantuvo (CSRF, honeypot y política de contenido estricta), y no se agregó código dentro del HTML.

### Lo que todavía falta medir

Estos resultados dependen de que el sitio esté **publicado** y de que Google y las IAs lo vuelvan a leer. Por eso aún no están medidos:

- **geo-check:** volver a correrlo sobre el sitio publicado; la meta es 85 o más.
- **Prueba en IAs:** repetir las 6 preguntas en ChatGPT, Perplexity, Claude y Gemini 4 a 8 semanas después de publicar. La plantilla está en `auditoria/03_PRUEBA_ANTES_DESPUES_IAS.md`.
- **Conversión:** contar las solicitudes de cotización recibidas por el formulario.

---

## 6. Próximos pasos

1. Subir `public_html/` y `private/` al hosting de andresbarriga.com y probar el formulario real.
2. Enviar el sitemap a Google Search Console.
3. Medir geo-check y hacer la prueba en IAs (sección 5).
4. Publicar reseñas reales en los perfiles del equipo a medida que lleguen.
5. Revisar en iPhone y Safari.

---

## 7. Dónde está cada cosa

| Qué | Dónde |
|---|---|
| Sitio final | `pagina-andres-barriga-v2/public_html/` y el repositorio de GitHub |
| Código original (respaldo) | `pagina-andres-barriga/` |
| Auditoría completa | `auditoria/01_AUDITORIA_GEO_SEO_AEO.md` |
| Plan de acción y plan de rediseño | `auditoria/02_PLAN_DE_ACCION.md` y `auditoria/05_PLAN_REDISENO.md` |
| Registro de cambios | `auditoria/04_CAMBIOS_APLICADOS.md` |
| Guía técnica para seguir el trabajo | `RESUMEN_PARA_CODEX.md` |
