const firstInput = document.getElementById("number1");
const secondInput = document.getElementById("number2");
const result = document.getElementById("result");

function calculate(operation) {
  const firstText = firstInput.value.trim();
  const secondText = secondInput.value.trim();

  if (firstText === "" || secondText === "") {
    result.textContent = "Please enter both numbers.";
    return;
  }

  const first = Number(firstText);
  const second = Number(secondText);
  let answer;

  if (!Number.isFinite(first) || !Number.isFinite(second)) {
    result.textContent = "Please enter valid numbers.";
    return;
  }

  switch (operation) {
    case "add": answer = first + second; break;
    case "subtract": answer = first - second; break;
    case "multiply": answer = first * second; break;
    case "divide":
      if (second === 0) {
        result.textContent = "Cannot divide by zero.";
        return;
      }
      answer = first / second;
      break;
    default:
      result.textContent = "Choose a valid operation.";
      return;
  }

  result.textContent = Number.isFinite(answer) ? String(Number(answer.toFixed(10))) : "Result is too large.";
}

document.querySelectorAll("[data-operation]").forEach((button) => {
  button.addEventListener("click", () => calculate(button.dataset.operation));
});

document.getElementById("clear").addEventListener("click", () => {
  firstInput.value = "";
  secondInput.value = "";
  result.textContent = "Your answer will appear here";
  firstInput.focus();
});
