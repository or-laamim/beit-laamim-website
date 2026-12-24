# Sistema de diseño · Beit LaAmim

Editorial, sobrio y cálido. Se refina lo existente; no se rediseña desde cero.

## Tokens

Definidos en `src/index.css`, en tres capas.

1. **Primitivos** (`@theme`): ivory, warmwhite, navy, charcoal, gold, ocre, sand, elegantgray, cinematicblue. Ningún componente nuevo escribe un hex propio.
2. **Semánticos**: `text-oro` es el dorado para texto. Se vuelve ocre (#7D5C1F) sobre claro y dorado (#C8A85A) sobre oscuro. `gold` queda para fondos, bordes e iconos decorativos.
3. **De componente**: por ejemplo `--sala-*` en `src/sala.css`; el tema nocturno solo cambia esos valores.

Una sección con fotografía oscura lleva la clase `superficie-oscura`. Una superficie clara dentro de ella usa `bg-warmwhite`, `bg-ivory` o `superficie-clara`.

## Tipografía

| Uso | Familia |
| --- | --- |
| Títulos | Cormorant Garamond, con su cursiva real |
| Interfaz y lectura en español | Inter, 16 px o más en textos largos |
| Rótulos e interfaz en hebreo | Alef |
| Fuentes con nikud y teamim | Noto Serif Hebrew |

`text-rotulo` (12 px) es el tamaño mínimo del sitio.

## Reglas

- Contraste de 4.5:1 en texto normal y 3:1 en texto grande.
- Objetivos táctiles de 44 px en teléfono y tableta.
- Velo sobre fotografías entre 45 y 55 % cuando el texto lo permita: la imagen debe verse.
- Pie de página con una sola esquina redondeada, arriba a la derecha.
- Se anima solo `transform` y `opacity`, y se respeta la preferencia de movimiento reducido.
- Los elementos fijos inferiores se apoyan en `--barra-inferior`.
- Antes de nombrar una clase nueva, buscarla en todas las hojas: los estilos son globales.
