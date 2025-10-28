// Presentación
const iniciar = document.getElementById("iniciar");
iniciar.addEventListener("click", () => {
  document.getElementById("presentacion").style.display = "none";
  document.getElementById("slide1").style.display = "flex";
});

// Navegación
const nextButtons = document.querySelectorAll(".next");
nextButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const actual = btn.parentElement;
    const siguiente = document.getElementById(btn.dataset.next);
    actual.style.display = "none";
    siguiente.style.display = "flex";
  });
});

// Juego
const preguntas = [
  { pregunta: "¿Qué sistema transporta sangre y oxígeno?", opciones: ["Digestivo", "Circulatorio", "Nervioso"], respuesta: "Circulatorio" },
  { pregunta: "¿Qué sistema controla los movimientos y pensamientos?", opciones: ["Nervioso", "Óseo", "Respiratorio"], respuesta: "Nervioso" },
  { pregunta: "¿Qué sistema transforma los alimentos en energía?", opciones: ["Digestivo", "Muscular", "Circulatorio"], respuesta: "Digestivo" }
];

let indice = 0;
const quiz = document.getElementById("quiz");
const siguienteBtn = document.getElementById("siguiente");
const resultado = document.getElementById("resultado");

function mostrarPregunta() {
  const actual = preguntas[indice];
  let html = `<h3>${actual.pregunta}</h3>`;
  actual.opciones.forEach(op => {
    html += `<button class="opcion" onclick="verificar('${op}', this)">${op}</button><br>`;
  });
  quiz.innerHTML = html;
  resultado.innerText = "";
}
mostrarPregunta();

siguienteBtn.addEventListener("click", () => {
  indice++;
  if (indice < preguntas.length) {
    mostrarPregunta();
  } else {
    quiz.innerHTML = "<h3>¡Excelente! Has completado el recorrido biológico.</h3>";
    siguienteBtn.style.display = "none";
  }
});

function verificar(opcion, boton) {
  const botones = document.querySelectorAll(".opcion");
  botones.forEach(b => b.disabled = true);
  if (opcion === preguntas[indice].respuesta) {
    boton.style.background = "#00ff99";
    resultado.innerText = "Correcto ✅";
  } else {
    boton.style.background = "#ff6666";
    resultado.innerText = "Incorrecto ❌";
  }
}
