/* ==========================================================================
   GRUPO 3 · ARCHIVO DE CONTENIDO
   --------------------------------------------------------------------------
   Este es el ÚNICO archivo que necesitas editar para montar los entregables.

   Para subir un documento:
     1. Copia el PDF en la carpeta  entregables/emoscope/  o  entregables/neumonia/
     2. Escribe aquí la ruta en el campo  archivo  del documento correspondiente,
        por ejemplo:  archivo: "entregables/emoscope/informe-propuesta.pdf"
     3. Guarda y sube los cambios a GitHub. La página se actualiza sola.

   Si un documento vive en otro sitio (Google Drive, Canva, OneDrive),
   pega su enlace completo en  archivo  (https://...).

   Mientras  archivo  esté vacío, el documento aparece como "Por publicar".
   ========================================================================== */

window.GRUPO3 = {
  programa: "Especialización en Inteligencia Artificial",
  curso: "Desarrollo de Proyectos de Inteligencia Artificial",
  cohorte: "2026-6B",
  docente: "Jan Polanco Velasco",
  ciudad: "Santiago de Cali",
  fecha: "Diciembre de 2026",

  equipo: [
    { nombre: "Javier Henao Hernández",        codigo: "22601329", rol: "Product Owner",  foco: "Backend e integración continua" },
    { nombre: "Daniela Olave Alarcón",         codigo: "2200630",  rol: "Scrum Master",   foco: "Experiencia de usuario (UX/UI)" },
    { nombre: "Jorge Enrique Gutiérrez Ramírez", codigo: "22601355", rol: "ML / Data · Code Reviewer", foco: "Modelado, datos y revisión de código" }
  ],

  entregas: [
    {
      id: "emoscope",
      numero: "01",
      etiqueta: "Proyecto del curso · Módulos 2, 3 y 4",
      titulo: "EmoScope",
      lema: "El termómetro emocional de tus clientes",
      descripcion:
        "Clasifica sentimiento y emoción en comentarios escritos en español y ordena primero las quejas urgentes para que una persona las revise. Usa dos modelos preentrenados de la familia RoBERTuito (pysentimiento), expuestos con una API en FastAPI y empaquetados en Docker.",
      modulos: [
        { codigo: "M2", nombre: "Formulación" },
        { codigo: "M3", nombre: "Construcción y experimentación" },
        { codigo: "M4", nombre: "Despliegue y sustentación" }
      ],
      cifras: [
        { valor: "746",    etiqueta: "pruebas automatizadas" },
        { valor: "2",      etiqueta: "modelos preentrenados" },
        { valor: "≥ 0,85", etiqueta: "meta de recall en urgentes" },
        { valor: "≤ 1,5 s", etiqueta: "meta de latencia p95 en CPU" }
      ],
      app:  "https://emoscope.javierhenao.com/",
      repo: "https://github.com/javier-henao/emoscope",
      documentos: [
        { titulo: "Informe final del proyecto",                      tipo: "Informe", archivo: "https://drive.google.com/file/d/1xXaY6O1Lmx3z4tFbl7TPTa5Unj1J6IsN/view" },
        { titulo: "Mapa 1 · Desarrollo de software y metodología ágil", tipo: "Mapa",    archivo: "https://drive.google.com/file/d/1xXTjimCw-DASp5i7BlHHDQLaqlfXBY00/view" },
        { titulo: "Mapa 2 · Pipeline y etapas de despliegue",        tipo: "Mapa",    archivo: "https://drive.google.com/file/d/1psiwVYS5ESN11ekKy91kAla70kmHaX0U/view" }
      ]
    },

    {
      id: "neumonia",
      numero: "02",
      etiqueta: "Entrega adicional · Respuesta a la retroalimentación",
      titulo: "UAO Neumonía",
      lema: "Una segunda lectura para cada radiografía",
      descripcion:
        "Tomamos sus observaciones sobre el Proyecto Neumonía como punto de partida para una nueva versión. No nos quedamos en corregir: rehicimos el flujo completo, desde la carga del estudio hasta el informe, con trazabilidad y revisión profesional en cada paso.",
      /* Cada mejora puede llevar la observación que la originó.
         Si  observacion  está vacía, solo se muestra la mejora. */
      mejoras: [
        { observacion: "", cambio: "Trazabilidad de extremo a extremo: cada estudio queda registrado desde la carga hasta la entrega." },
        { observacion: "", cambio: "Huella SHA-256 de cada imagen al cargarla (DICOM, JPEG o PNG)." },
        { observacion: "", cambio: "Inferencia con clase, probabilidad, mapa de calor y versión del modelo registrada." },
        { observacion: "", cambio: "Revisión del profesional antes de publicar: el criterio clínico sigue siendo humano." },
        { observacion: "", cambio: "Informe en PDF titulado con el documento del paciente y opción de reimpresión." },
        { observacion: "", cambio: "Vista del paciente limitada a los estudios ya publicados." },
        { observacion: "", cambio: "Bitácora de auditoría y aplicación desplegada en la nube (Railway)." }
      ],
      app:  "https://uao-neumonia-production.up.railway.app/",
      repo: "https://github.com/javier-henao/UAO-Neumonia",
      documentos: [
        { titulo: "Informe de la versión 2", tipo: "Informe", archivo: "" }
      ]
    }
  ]
};
