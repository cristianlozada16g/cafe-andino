/* ==========================================================
   portada.js - Activa el plugin de jQuery bxSlider en la portada
   Plugin: bxSlider 4.2.17 (https://bxslider.com)
   jQuery y el plugin se cargan ANTES de este archivo (ver index.html)
   ========================================================== */

// Esperamos a que el DOM esté listo antes de activar el plugin
$(document).ready(function () {

  // Seleccionamos la lista con la clase .slider-portada y la convertimos en slider
  $('.slider-portada').bxSlider({
    mode: 'fade',          // transición con desvanecido
    auto: true,            // avance automático
    pause: 4500,           // tiempo entre diapositivas (ms)
    speed: 800,            // duración de la transición (ms)
    pager: true,           // puntos de navegación
    controls: true,        // flechas anterior / siguiente
    adaptiveHeight: true   // ajusta la altura al tamaño de la imagen
  });

});
