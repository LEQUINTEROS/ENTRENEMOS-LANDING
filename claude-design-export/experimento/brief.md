# Versión 2 — La anti-landing (`/experimento`)

**Intent:** auto-consciente, con humor seco y muchas micro-interacciones. Parodia los tropos de apps fitness (promesas tachadas, notificaciones que gritan, rachas rotas) y después revela la versión Entrenemos: calma. Pensada para captar a gente con fatiga fitness.

## Secciones (en orden)

1. **NavMini** — sticky discreto con "← landing formal" para volver.
2. **Hero tachado** — typewriter escribe 5 promesas clásicas ("Transforma tu cuerpo en 30 días" · "Conviértete en tu mejor versión" · "No pain, no gain"…) y una coral line las tacha una por una, hasta "otra cosa". Blobs cálidos respiran de fondo. Cursor-follower sutil.
3. **Marquee coral** — tira infinita con mantras: "moverse 10 minutos cuenta · sin culpa · acumulación · ya sos esto".
4. **Apps ruidosas vs. Entrenemos** — dos teléfonos.
   - Izquierdo: hover → tiembla, notificaciones rojas ("¡ROMPISTE TU RACHA DE 47 DÍAS! 🔥", "680 kcal restantes", "Sofia (+47kg) lo logró. ¿y tú?"). Emoji de fuego es INTENCIONAL (la parodia).
   - Derecho: hover → respira, los dots pulsan suaves, la barra de progreso ondula.
5. **Rueda de excusas** — slot machine. Click GIRAR → cae una excusa ("Mañana empiezo", "Me da vergüenza", "No soy deportista") → respuesta honesta sin sermón ("Tenés 10 minutos. Los usaste leyendo esto.").
6. **Lo que NO vas a encontrar** — 12 ítems que se tachan solos con scroll ("Antes y después", "No pain, no gain", "Emojis de fuego", "Playlists de trap motivacional"…). Cierra: `¿Qué queda entonces? Vos moviéndote, un poco, hoy. Eso alcanza.`
7. **Timeline real** — 8 hitos de 6 meses, sin montaje antes/después. Línea gradient (coral→arena→salvia) se dibuja con scroll. Cada hito aparece con fade-up.
8. **CTA final** — `Pruébalo gratis ocho semanas.` con underline coral que se dibuja. Círculos rotando de fondo. Tres stats: `10.0 min` (count-up), `0 €`, `∞ días malos`. Closer: `Si después de eso pensás que no cambió nada, no pasa nada.`

## Voz

- Humor seco, nunca memético ni bro-culture.
- Se burla del fitness tóxico, no del usuario.
- Sigue sin exclamaciones acumuladas **excepto dentro de la parodia** (ahí sí, para que el contraste funcione).

## Arquitectura de código

- `app/experimento/page.tsx` ensambla.
- Componentes en `components/experimento/` (9 archivos).
- Usa **framer-motion** para motion avanzado (parallax, scroll-linked, typewriter).
- Paleta idéntica a la formal (tokens compartidos).

## Prompts sugeridos para Claude Design

- "Convertir la rueda de excusas en un formato tipo tarot con cartas físicas arrastrables."
- "Reemplazar el timeline real por una línea temporal horizontal con scroll infinito horizontal."
- "Agregar una sección antes del CTA con tres micro-testimonios en voz de las cuatro etapas (Empezando/Moviéndome/Constante/Parte de mí) — uno por tarjeta."
- "Rediseñar la parodia de Apps Ruidosas manteniendo los dos teléfonos pero con un efecto físico: cuando la izquierda grita, la derecha se aparta ligeramente."
- "Proponer una versión más seria de la anti-landing que conserve el humor pero quite la parodia visual explícita."
