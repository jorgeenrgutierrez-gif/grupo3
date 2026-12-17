# Grupo 3 · Desarrollo de Proyectos de Inteligencia Artificial

Página de entregables del Grupo 3 (Especialización en IA · UAO · cohorte 2026-6B):
**https://jorgeenrgutierrez-gif.github.io/grupo3/**

- **01 · EmoScope**: Módulos 2, 3 y 4.
- **02 · UAO Neumonía**: entrega adicional en respuesta a la retroalimentación del docente.

## Estructura

```
index.html          Diseño de la página (no hace falta tocarlo)
entregables.js      CONTENIDO: equipo, textos, enlaces y documentos  ← se edita aquí
assets/             Logo de la UAO (SVG)
entregables/
  emoscope/         PDF de EmoScope (informe y mapas)
  neumonia/         PDF de Neumonía (informe v2)
```

## Montar un entregable

1. Entra a la carpeta `entregables/emoscope/` o `entregables/neumonia/` → **Add file → Upload files**, arrastra el PDF y pulsa **Commit changes**.
2. Abre `entregables.js` (icono del lápiz) y escribe la ruta en el campo `archivo` del documento, por ejemplo:

   ```js
   { titulo: "Informe de propuesta de proyecto", tipo: "Informe", archivo: "entregables/emoscope/informe-propuesta.pdf" },
   ```

3. **Commit changes**. La página se actualiza sola en uno o dos minutos.

Si el archivo vive en Google Drive o Canva, pega su enlace completo (`https://...`) en `archivo` y compártelo como "Cualquier persona con el enlace".

Mientras `archivo` esté vacío, el documento aparece como **Por publicar**.

## Observaciones del docente (opcional)

En la entrega de Neumonía, cada mejora tiene un campo `observacion`. Si lo llenas con el comentario del profesor que la originó, la página lo muestra en rojo (−) justo encima del cambio en verde (+).

## Nombres de archivo

Usa nombres sin tildes, espacios ni caracteres especiales (`informe-propuesta.pdf`, no `Informe Propuesta (final).pdf`). GitHub Pages distingue mayúsculas de minúsculas.
