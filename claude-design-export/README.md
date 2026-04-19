# Entrenemos — hand-off para Claude Design

Tres landings listas para iterar. Usa las capturas como referencia visual y enlaza el repo (`C:/Users/quint/Desktop/entrenemos-landing`) como contexto de código.

## Contexto de marca (pega esto en el chat al empezar)

> Entrenemos es una app de entrenamiento para personas que nunca se sintieron
> parte del mundo fitness. Audiencia: hispanohablantes adultos sedentarios
> en España, Argentina y México. Voz cálida, sin culpa, sin exclamaciones
> acumuladas, sin emojis de fuego. Diferenciadores únicos:
>
> 1. **Decide por vos** — no hay catálogo; la app asigna un trayecto.
> 2. **Identidad emergente** — voz interna que evoluciona (Empezando →
>    Moviéndome → Constante → Parte de mí).
> 3. **Acumulación, nunca castigo** — rachas de semanas, no de días.
>
> Paleta: crema #F4EDE4, papel #FAF6F0, coral #E2734A (acento), salvia
> #7BAE8E (éxito), arena #E8C468 (hitos), tinta #2A241F (texto).
> Tipografía: Nunito (display) + Nunito Sans (body).
>
> Filtro triple de marca: ¿Le habla a alguien que nunca se sintió parte del
> fitness? ¿Alimenta autonomía, competencia o conexión? ¿Si lo uso después
> del peor día, me hace sentir mejor o peor?

## Archivos

- `formal/` — versión 1 (calmada, editorial) · capturas + `brief.md`
- `experimento/` — versión 2 (la "anti-landing" con humor seco, Fraunces serif) · capturas + `brief.md`
- `combinada/` — versión 3 (formal + interactivo + evidencia científica real) · capturas + `brief.md`
- `shared-tokens.md` — paleta, tipografía y motion tokens idénticos entre versiones

## Cómo generar las capturas full-page

Con el dev server corriendo (`npm run dev`):

1. Abrí `http://localhost:PORT/` en Chrome (landing formal).
2. `Cmd/Ctrl + Shift + P` → escribí `full size screenshot` → Enter.
3. Chrome genera un PNG de toda la página y lo descarga.
4. Guardalo en `claude-design-export/formal/full-page.png`.
5. Repetí en `/experimento` y guardá en `claude-design-export/experimento/full-page.png`.
6. Repetí en `/combinada` y guardá en `claude-design-export/combinada/full-page.png`.

Para secciones individuales podés usar la misma captura y recortar, o el
comando "capture node screenshot" sobre cada `<section>`.

Resolución recomendada para Claude Design: desktop 1440 × altura completa.
También podés capturar en mobile (375px) para variantes responsive.

## Cómo iterar en Claude Design

1. Crea un nuevo proyecto en Claude Design.
2. Pega el contexto de marca (de arriba).
3. Sube las capturas de la versión que quieras iterar.
4. Opcional: enlaza el subdirectorio `components/landing/` o `components/experimento/` para contexto de código.
5. Describí el cambio en plano: "Quiero probar una variante del hero con…"
