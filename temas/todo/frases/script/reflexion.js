const reflexiones = [
  {
    titulo: "El silencio ruidoso",
    texto: `
      A veces, el silencio es el peor enemigo.<br>
      No el que se escucha, sino el que se siente. Ese que invade tu pecho cuando te acuestas en la cama y no sabes qué hacer con tus pensamientos.<br>
      El mismo silencio que te empuja a consumir.<br>
      “Es solo para calmar la mente”, piensas.<br>
      Pero no calla. Solo te envuelve más.<br>
      Cuando el cuerpo ya no reacciona, y la mente sigue ahí, gritando en silencio, lo único que queda es la adicción.<br>
      Un ciclo. Un maldito ciclo que nunca se rompe por sí mismo.<br>
      ¿Vas a seguir huyendo de ti mismo?<br>
      Solo el primer paso, el que más cuesta, puede romper el silencio.
    `,
    audio: "assets/audio1.mp3"
  },
  {
    titulo: "El peso invisible",
    texto: `
      Cargas con algo que no se ve, pero lo sientes cada día.<br>
      Lo llamas tristeza, ansiedad, vacío. Los demás lo llaman exageración.<br>
      Y cada palabra que callas se convierte en una piedra más que llevas dentro.<br>
      Nadie debería cargar tanto solo por no ser comprendido.<br>
      Si hablar duele, no hablar destruye.<br>
      Busca ayuda. No estás solo.
    `,
    audio: "assets/audio2.mp3"
  },
  {
    titulo: "Cicatrices silenciosas",
    texto: `
      Hay heridas que no sangran, pero nunca dejan de doler.<br>
      Insultos, miradas, empujones, burlas…<br>
      Te han dicho que lo ignores, pero tú no puedes ignorarte a ti mismo.<br>
      El bullying no se cura con silencio. Se cura con apoyo.<br>
      Habla, comparte, levanta la voz. Porque tu historia puede salvar otra vida.
    `,
    audio: "assets/audio3.mp3"
  }
];

function cargarReflexionAleatoria() {
  const contenedor = document.getElementById('reflexion-contenido');
  const reflexion = reflexiones[Math.floor(Math.random() * reflexiones.length)];

  contenedor.innerHTML = `
    <h2>"${reflexion.titulo}"</h2>
    <p>${reflexion.texto}</p>
    <audio controls>
      <source src="${reflexion.audio}" type="audio/mpeg" />
      Tu navegador no soporta el elemento de audio.
    </audio>
  `;
}

window.onload = cargarReflexionAleatoria;
