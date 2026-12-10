# Pasaporte de idiomas

Plataforma personal para aprender inglés y alemán por escenas de viaje, con el estilo de una mesa de verano.

## Qué tiene

- **Mesa**: postales con la siguiente escena de cada idioma, plato de naranjas (escenas selladas), frasco de minutos del día, plan de hoy, racha y objetos con los que se puede jugar (fichas que pronuncian, concha con la frase del día).
- **Plan**: plan semanal desde el 14 de diciembre de 2026 hasta diciembre de 2028 (inglés B2 y alemán B1), con fases, veranos intensivos, semanas de exámenes ligeras y avance de horas. Se edita en `PLAN` dentro de `js/datos.js`.
- **Historias**: historias cortas graduadas (input comprensible) con audio por frase, velocidad lenta, modo «solo escuchar», palabras tocables, preguntas de comprensión y creación de historias nuevas con IA que reciclan tus tarjetas. Se agregan en `HIST` dentro de `js/datos.js`.
- **Recorrido diario**: 1 Escuchar (historia), 2 Hablar (escena + conversar), 3 Alemán, 4 Repasar. Las correcciones de Conversar se guardan solas como tarjetas (banco de errores).
- **Postales**: todas las escenas, con diálogo, audio, frases para repetir y un truco de conversación.
- **Conversar**: la IA hace el otro papel, corrige y muestra cómo lo diría un nativo.
- **Tarjetas**: repetición espaciada (cajas 0 a 5).
- **Series**: preparación antes de ver un episodio y explicación de las frases anotadas.

## Archivos

- `index.html`: estructura de la página.
- `css/estilo.css`: diseño y animaciones.
- `js/datos.js`: escenas, frases y ciudades. **Para agregar escenas se edita solo este archivo.**
- `js/app.js`: lógica de la plataforma.
- `api/gemini.js`: función de Vercel que conecta con Gemini para conversar y para series.

## Publicar en Vercel

1. En Vercel, importa este repositorio (Add New → Project → `PASAPORTE`). No necesita configuración de build.
2. En Settings → Environment Variables agrega `GEMINI_API_KEY` con tu clave de Google AI Studio. Opcional: `GEMINI_MODEL` para elegir el modelo (por defecto `gemini-flash-latest`).
3. Vuelve a desplegar. En Chrome puedes instalarla como app desde la barra de direcciones.

## Guardado

Fuera de claude.ai el progreso se guarda en el navegador. Usa **Descargar respaldo** en la barra lateral de vez en cuando y **Cargar respaldo** para pasarlo a otra computadora.

El audio y el micrófono usan las voces y el reconocimiento de voz de Chrome.

## Chequeo de nivel

Un chequeo inicial (14/12/2026) y uno al cierre de cada fase del plan. Son 4 pasos (escuchar, leer, hablar, escribir) generados por Gemini en tres niveles; hablar y escribir los evalúa la IA. El resultado ajusta solo el nivel de Conversar e Historias, queda en la gráfica de evolución y aparece en el Plan y en la Mesa cuando toca.
