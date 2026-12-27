# Publicaciones para @mequieroir

5 carruseles listos para subir. Cada carpeta tiene las imágenes en orden (`01.png`, `02.png`…), en formato 4:5 (1080 × 1350 px).

**Cómo subirlos:** en Instagram, toca **+ → Publicación**, selecciona varias imágenes en orden, elige el formato 4:5 y pega el texto de abajo.

**Orden sugerido:** 2 o 3 por semana, por ejemplo lunes, miércoles y viernes, en este orden: 1 → 5 → 2 → 3 → 4. El de la asesoría va al final, cuando ya hay más confianza.

> **Importante:** cada carrusel pide comentar una palabra clave. Hasta que la automatización del webhook esté activa, responde tú esos comentarios por DM. Puedes usar las respuestas de `instagram-bot.js` como plantilla.

---

## 1. Tres errores antes de emigrar

Carpeta: `01-errores-antes-de-emigrar/` · Palabra clave: **INFO**

```
Emigrar bien empieza por elegir bien ✈️

Antes de gastar tiempo y dinero, revisa si tu camino encaja con tu perfil real:

1️⃣ No elijas país solo por lo que ves en redes
2️⃣ No pagues trámites sin confirmar tu vía
3️⃣ No te fíes de foros: la referencia es siempre la web oficial

¿No sabes por dónde empezar? Comenta INFO y te escribimos por privado 📩

Información orientativa. No sustituye asesoramiento legal oficial.

#emigrar #mequieroir #vivirenelextranjero #migracion #visados #planificatuviaje
```

**Texto alternativo (accesibilidad):** Carrusel con tres errores comunes antes de emigrar: elegir país por redes sociales, pagar trámites sin confirmar la vía y usar foros en vez de fuentes oficiales.

---

## 2. ¿Australia o Nueva Zelanda?

Carpeta: `02-australia-o-nueva-zelanda/` · Palabras clave: **AUSTRALIA** o **NZ**

```
¿Australia o Nueva Zelanda? 🇦🇺🇳🇿

La respuesta depende de 3 cosas:
👉 tu nacionalidad
👉 tu edad
👉 tu objetivo (una experiencia temporal o quedarte a largo plazo)

Sin esos datos, cualquier comparación es genérica.

Comenta AUSTRALIA o NZ y te decimos qué mirar primero según tu caso 📩

Información orientativa. Confirma siempre los requisitos en las webs oficiales de inmigración.

#australia #nuevazelanda #workingholiday #emigrar #mequieroir #viajarytrabajar
```

**Texto alternativo:** Carrusel que explica que elegir entre Australia y Nueva Zelanda depende de la nacionalidad, la edad y el objetivo de cada persona.

---

## 3. España: no hay una sola vía

Carpeta: `03-espana-no-hay-una-sola-via/` · Palabra clave: **ESPAÑA**

```
¿Quieres emigrar a España? 🇪🇸

No hay una sola vía. Antes de empezar, responde esto:
✔️ ¿Vas a estudiar, trabajar o residir?
✔️ ¿Cuál es tu nacionalidad?
✔️ ¿Dónde vives ahora?

Con esas 3 respuestas se descartan los caminos que no encajan y quedan 2 o 3 opciones realistas.

Comenta ESPAÑA y te pasamos los primeros pasos por privado 📩

Información orientativa. No sustituye asesoramiento legal oficial.

#españa #emigraraespaña #vivirenespaña #emigrar #mequieroir #migracion
```

**Texto alternativo:** Carrusel con tres preguntas clave antes de emigrar a España: objetivo, nacionalidad y lugar de residencia actual.

---

## 4. Qué hacemos en 30 minutos

Carpeta: `04-asesoria-30-minutos/` · Palabra clave: **ASESORIA**

```
Esto es lo que hacemos en 30 minutos 👇

✅ Analizamos tu perfil
✅ Comparamos 2 o 3 caminos realistas
✅ Te llevas los próximos pasos claros

Asesoría 1 a 1 por videollamada · 29 €

No prometemos visados ni resultados: te ayudamos a decidir con información clara y fuentes oficiales.

Comenta ASESORIA y te pasamos el enlace para reservar 📩
O reserva directamente en mequieroir.com (enlace en la bio)

#asesoriamigratoria #emigrar #mequieroir #vivirenelextranjero #visados
```

**Texto alternativo:** Carrusel que describe la asesoría migratoria de 30 minutos por videollamada: análisis del perfil, comparación de caminos y próximos pasos.

---

## 5. Mito vs realidad

Carpeta: `05-mito-vs-realidad/` · Palabra clave: **INFO**

```
Mito vs realidad de emigrar 🤔

❌ "Con ahorrar suficiente ya está"
✅ El presupuesto importa, pero tu perfil decide qué vías tienes

❌ "Si a mi amigo le funcionó, a mí también"
✅ Otra nacionalidad, edad u objetivo cambian todo

❌ "Lo leí en un grupo, así que es así"
✅ Lo único fiable es la web oficial del país

❌ "Primero viajo y después veo"
✅ Planificar antes evita perder tiempo y dinero

¿Cuál te creíste? 👇 Comenta INFO y revisamos tu caso por privado

#emigrar #mequieroir #mitosyrealidades #vivirenelextranjero #migracion
```

**Texto alternativo:** Carrusel con cuatro mitos sobre emigrar y la realidad de cada uno.

---

## Consejos al publicar

- En la bio, pon el enlace a `mequieroir.com` y una línea como: *"Comenta INFO en cualquier post y te orientamos"*.
- Responde los comentarios en la primera hora: ayuda al alcance.
- Comparte cada carrusel en tus historias con un sticker de pregunta ("¿A qué país quieres ir?").
- Los carruseles se pueden convertir en reels: sube las imágenes como reel, unos 3 segundos por imagen, con música de la biblioteca de Instagram.

## Editar las imágenes

Los textos de las diapositivas están en `generador/posts.mjs`. Para regenerarlas después de cambiar algo:

```bash
node contenido-instagram/generador/render.mjs . contenido-instagram
```

(Necesita Node y Playwright con Chromium instalado.)
