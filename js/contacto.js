/* ==========================================================
   contacto.js - Validación del formulario con jQuery y avisos
   con el plugin SweetAlert2 (https://sweetalert2.github.io)
   jQuery y SweetAlert2 se cargan ANTES de este archivo.
   ========================================================== */

$(document).ready(function () {

  // Al enviar el formulario evitamos el envío real y validamos
  $('#form-contacto').on('submit', function (evento) {
    evento.preventDefault();

    var nombre  = $.trim($('#nombre').val());
    var correo  = $.trim($('#correo').val());
    var asunto  = $('#asunto').val();
    var mensaje = $.trim($('#mensaje').val());

    // Expresión regular sencilla para comprobar el formato del correo
    var correoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);

    // Si falta algún dato, mostramos una alerta de advertencia
    if (nombre === '' || !correoValido || asunto === '' || mensaje === '') {
      Swal.fire({
        icon: 'warning',
        title: 'Revisa tus datos',
        text: 'Completa todos los campos y escribe un correo válido.',
        confirmButtonColor: '#6f4e37'
      });
      return;
    }

    // Si todo está bien, mostramos la confirmación y limpiamos el formulario
    Swal.fire({
      icon: 'success',
      title: '¡Mensaje enviado!',
      text: 'Gracias, ' + nombre + '. Te responderemos pronto a ' + correo + '.',
      confirmButtonColor: '#6f4e37'
    });
    this.reset();
  });

});
