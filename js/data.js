/* =========================================================
   RV EQUIPO DE MONTAÑA · DATOS EDITABLES
   Todo lo que está acá se cambia sin tocar el diseño.
   Lo que dice "" (vacío) o "a completar" todavía falta
   que lo mande Raúl.
   ========================================================= */
window.RV = {
  fundado: 2015,
  ciudad: "La Rioja capital",

  // Contacto. Mientras estén vacíos, los botones muestran "a completar".
  whatsapp: "5493804592633",          // Raúl. Solo números, con código de país
  whatsappVisible: "+54 9 3804 59-2633",
  instagram: "rvequipodemontana",      // el equipo (sin @)
  instagramEntrenamientos: "rventrenamientos",
  email: "equipo.rv.trailruning@gmail.com",

  // Web de la carrera (ya publicada)
  talampayaUrl: "https://luckymc709.github.io/talampaya-trail-run/",

  // Niveles: Raúl confirmó principiantes, intermedios y avanzados, todas las edades.
  // Los textos de cada nivel son un borrador para que Raúl los corrija.
  niveles: [
    {
      id: "principiante", tab: "Principiante",
      titulo: "Arrancás de cero",
      texto: "Empezás con running suave y trabajo de fuerza adaptado. Aprendés a moverte en la montaña y a manejar el ritmo. Nadie queda atrás.",
      puntos: ["Base de running y técnica", "Fuerza con sobrecarga adaptada", "Primeras salidas al Circuito de Montaña"],
      meta: "Meta posible: los 7K de Talampaya"
    },
    {
      id: "intermedio", tab: "Intermedio",
      titulo: "Ya corrés y querés más",
      texto: "Sumás fuerza, resistencia y kilómetros para dar el salto a distancias más largas y a la montaña.",
      puntos: ["Cuestas y trabajo de fuerza", "Fondos de los sábados", "Preparación hacia una carrera objetivo"],
      meta: "Meta posible: 12K o 21K"
    },
    {
      id: "avanzado", tab: "Avanzado",
      titulo: "Competís y vas por más",
      texto: "Preparación integral para carreras: volumen, fuerza y resistencia ordenados para llegar al día justo en tu mejor forma.",
      puntos: ["Preparación integral por objetivos", "Sobrecarga y resistencia específicas", "Maratones de montaña y ultras"],
      meta: "Meta posible: 42K y más"
    }
  ],

  // Horarios primavera-verano (mandados por Raúl). dia: 0 = lunes ... 6 = domingo
  temporada: "Primavera y verano",
  lugares: {
    montana: "Circuito de Montaña",
    parque: "Parque de la Ciudad"
  },
  semana: [
    { dia: 0, hora: "06:00", lugar: "montana" },
    { dia: 2, hora: "06:00", lugar: "montana" },
    { dia: 4, hora: "06:00", lugar: "montana" },
    { dia: 1, hora: "17:30", lugar: "montana" },
    { dia: 3, hora: "17:30", lugar: "montana" },
    { dia: 0, hora: "20:00", lugar: "parque" },
    { dia: 1, hora: "20:00", lugar: "parque" },
    { dia: 2, hora: "20:00", lugar: "parque" },
    { dia: 3, hora: "20:00", lugar: "parque" },
    { dia: 0, hora: "21:15", lugar: "parque" },
    { dia: 2, hora: "21:15", lugar: "parque" },
    { dia: 5, hora: "", lugar: "", que: "Fondos" }
  ],

  // Calendario. fecha en formato AAAA-MM-DD. confirmado: true/false
  calendario: [
    {
      fecha: "2027-04-11", nombre: "Talampaya Trail Run",
      lugar: "Parque Nacional Talampaya, La Rioja",
      detalle: "42K · 21K · 12K · 7K. Organiza la Fundación Equipo de Montaña. El equipo va con todo.",
      link: "https://luckymc709.github.io/talampaya-trail-run/", confirmado: true, destacado: true
    },
    { fecha: "", nombre: "Próxima salida del equipo", lugar: "A completar", detalle: "Fecha, lugar y nivel a completar.", confirmado: false },
    { fecha: "", nombre: "Otra carrera del calendario", lugar: "A completar", detalle: "Carreras a las que va el equipo, a completar.", confirmado: false }
  ],

  // Testimonios. Texto vacío = se muestra como "a completar".
  testimonios: [
    { nombre: "Lauti", rol: "Integrante del equipo", texto: "" },
    { nombre: "Nombre", rol: "Integrante del equipo", texto: "" },
    { nombre: "Nombre", rol: "Integrante del equipo", texto: "" }
  ]
};
