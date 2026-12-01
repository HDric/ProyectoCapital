document.addEventListener("DOMContentLoaded", () => {
  const quizForm = document.querySelector("#quiz-form");
  const quizResult = document.querySelector("#quiz-result");

  if (quizForm && quizResult) {
    quizForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const answers = {
        rio: new FormData(quizForm).get("rio"),
        dinastia: new FormData(quizForm).get("dinastia"),
        barrio: new FormData(quizForm).get("barrio"),
        palacio: new FormData(quizForm).get("palacio"),
        montana: new FormData(quizForm).get("montana")
      };
      let score = 0;
      if (answers.rio === "han") score++;
      if (answers.dinastia === "joseon") score++;
      if (answers.barrio === "bukchon") score++;
      if (answers.palacio === "gyeongbokgung") score++;
      if (answers.montana === "bukhansan") score++;

      if (!answers.rio || !answers.dinastia || !answers.barrio || !answers.palacio || !answers.montana) {
        quizResult.textContent = "Responde las cinco preguntas antes de comprobar.";
        quizResult.style.color = "#b34f43";
        quizForm.querySelectorAll("fieldset").forEach((fieldset) => {
          const hasAnswer = fieldset.querySelector("input:checked");
          fieldset.querySelectorAll("input").forEach((input) => {
            input.setAttribute("aria-invalid", hasAnswer ? "false" : "true");
          });
        });
        const unansweredFieldset = Array.from(quizForm.querySelectorAll("fieldset"))
          .find((fieldset) => !fieldset.querySelector("input:checked"));
        if (unansweredFieldset) {
          unansweredFieldset.querySelector("input")?.focus();
        }
      } else {
        quizForm.querySelectorAll("input").forEach((input) => {
          input.removeAttribute("aria-invalid");
        });
        const message = score === 5
          ? " ¡Excelente! Reconoces los principales símbolos históricos y naturales de Seúl."
          : score >= 3
            ? " Buen resultado. Repasa los palacios, barrios tradicionales y el entorno natural."
            : " Sigue explorando: consulta la información de la página principal y vuelve a intentarlo.";
        quizResult.textContent = `Resultado: ${score} de 5 respuestas correctas.${message}`;
        quizResult.style.color = score >= 3 ? "#27704f" : "#b34f43";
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
