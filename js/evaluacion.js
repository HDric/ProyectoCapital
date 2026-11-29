document.addEventListener("DOMContentLoaded", () => {
  const quizForm = document.querySelector("#quiz-form");
  const quizResult = document.querySelector("#quiz-result");

  if (quizForm && quizResult) {
    quizForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const answers = {
        rio: new FormData(quizForm).get("rio"),
        moneda: new FormData(quizForm).get("moneda"),
        barrio: new FormData(quizForm).get("barrio")
      };
      let score = 0;
      if (answers.rio === "han") score++;
      if (answers.moneda === "won") score++;
      if (answers.barrio === "bukchon") score++;

      if (!answers.rio || !answers.moneda || !answers.barrio) {
        quizResult.textContent = "Responde las tres preguntas antes de comprobar.";
        quizResult.style.color = "#b34f43";
      } else {
        quizResult.textContent = `Resultado: ${score} de 3 respuestas correctas.`;
        quizResult.style.color = score === 3 ? "#27704f" : "#b34f43";
      }
    });
  }

  const routeForm = document.querySelector("#route-form");
  const routeResult = document.querySelector("#route-result");
  const routeMessage = document.querySelector("#route-message");

  if (routeForm && routeResult && routeMessage) {
    routeForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const formData = new FormData(routeForm);
      const name = String(formData.get("nombre") || "").trim();
      const interest = String(formData.get("interes"));
      const duration = String(formData.get("duracion"));

      if (!name) {
        routeMessage.textContent = "Escribe tu nombre para personalizar la ruta.";
        routeResult.hidden = false;
        document.querySelector("#nombre").focus();
        return;
      }

      const suggestions = {
        "Palacios y tradición": "Gyeongbokgung, Bukchon Hanok Village y el río Cheonggyecheon.",
        "Gastronomía local": "Gwangjang Market, Myeongdong y una cena típica en Jongno.",
        "Arte y tecnología": "Dongdaemun Design Plaza, museos de arte y galerías de Hongdae.",
        "Naturaleza": "Namsan, el río Han y senderos de Bukhansan."
      };
      routeMessage.textContent = `${name}, tu ruta de ${duration.toLowerCase()} estará centrada en ${interest.toLowerCase()}: ${suggestions[interest]}`;
      routeResult.hidden = false;
    });

    routeForm.querySelectorAll("input, select").forEach((field) => {
      field.addEventListener("input", () => {
        if (!routeResult.hidden) routeResult.hidden = true;
      });
    });
  }
});
