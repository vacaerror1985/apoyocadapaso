const textos = [
  "Reflexiona sobre cómo el bullying puede afectar no solo a la víctima, sino también al agresor. ¿Qué puedes hacer tú para romper ese ciclo?",
  "El consumo de drogas a menudo comienza por presión social. ¿Cómo puedes decir no y mantener tu bienestar mental y físico?",
  "El silencio puede hacer más daño que el insulto. Si ves acoso escolar, no te quedes callado. Tu voz puede salvar a alguien.",
  "Habla con alguien de confianza si te sientes mal o solo. Las emociones negativas se hacen más ligeras cuando se comparten.",
  "Las drogas pueden prometer escape, pero roban tu futuro. Busca ayuda, mereces una vida plena."
];

function mostrarContenido(tipo) {
  const area = document.getElementById('contenido');
  let contenido = '';

  switch (tipo) {
    case 'concepto':
      contenido = 'El acoso escolar es una forma de violencia entre estudiantes que puede ser física, verbal o psicológica. Las drogas, por su parte, son sustancias que alteran el funcionamiento del cuerpo y la mente, muchas veces usadas como una vía de escape.';
      break;
    case 'caracteristicas':
      contenido = 'El bullying se caracteriza por repetición, intención de dañar y desequilibrio de poder. El consumo de drogas suele iniciar con curiosidad, presión social o problemas emocionales.';
      break;
    case 'diario':
      contenido = 'Escribe cómo te sentiste hoy. ¿Tuviste alguna situación difícil en la escuela? ¿Cómo la enfrentaste? ¿Qué aprendiste de ti mismo hoy?';
      break;
    case 'juegos':
      contenido = 'Te recomendamos aplicaciones como Headspace (meditación), juegos como Sudoku o rompecabezas que te ayuden a relajarte y enfocarte en lo positivo.';
      break;
  }

  area.innerHTML = contenido;
  area.style.display = 'block';
}

function generarTexto() {
  const area = document.getElementById('contenido');
  const aleatorio = textos[Math.floor(Math.random() * textos.length)];
  area.innerHTML = `<strong>Reflexión del día:</strong><br>${aleatorio}`;
  area.style.display = 'block';
}
