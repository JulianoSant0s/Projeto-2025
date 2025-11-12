function toggleDose(btn) {
  btn.classList.toggle("checked");
  btn.textContent = btn.classList.contains("checked") ? "Tomado ✓" : "Tomado";
}

function calcularDosagem() {
  const peso = parseFloat(document.getElementById("peso").value);
  const dose = parseFloat(document.getElementById("dose").value);
  const result = document.getElementById("resultado");

  if (!peso || !dose) {
    result.textContent = "Preencha os campos corretamente.";
    result.style.color = "#d63031";
    return;
  }

  const total = (peso * dose).toFixed(2);
  result.textContent = `💧 Dosagem total: ${total} mg`;
  result.style.color = "#2d3436";
}
