const pets = {
  rex: {
    nome: "Rex",
    especie: "Canino / SRD",
    historico: "Check-up geral e vacinação anual.",
    exames: [
      ["10/04/2025", "Hemograma", "Normal"],
      ["02/03/2025", "Raio-X", "Sem anomalias"]
    ],
    meds: [
      ["Vermífugo", "1x", "Mensal", "6 meses"]
    ],
    obs: "Animal saudável e ativo."
  },
  mia: {
    nome: "Mia",
    especie: "Felino / SRD",
    historico: "Consulta de rotina e exames laboratoriais.",
    exames: [
      ["12/06/2025", "Urina", "Normal"],
      ["15/07/2025", "Sangue", "Leve anemia"]
    ],
    meds: [
      ["Suplemento B12", "1ml", "Diário", "10 dias"]
    ],
    obs: "Reavaliar em 15 dias."
  }
};

const modal = document.getElementById("modal");
const closeModal = document.getElementById("closeModal");
const closeBtn = document.getElementById("closeBtn");
const downloadBtn = document.getElementById("downloadPdf");

document.querySelectorAll(".pet-card").forEach(card => {
  card.addEventListener("click", () => openModal(card.dataset.key));
});

closeModal.addEventListener("click", () => modal.style.display = "none");
closeBtn.addEventListener("click", () => modal.style.display = "none");

function openModal(key) {
  const pet = pets[key];
  if (!pet) return;

  document.getElementById("modalAvatar").textContent = pet.nome[0];
  document.getElementById("modalName").textContent = pet.nome;
  document.getElementById("modalSub").textContent = pet.especie;
  document.getElementById("histClinico").textContent = pet.historico;
  document.getElementById("observacoes").textContent = pet.obs;

  const examsTbody = document.querySelector("#examsTable tbody");
  examsTbody.innerHTML = pet.exames.map(e => `<tr><td>${e[0]}</td><td>${e[1]}</td><td>${e[2]}</td></tr>`).join("");

  const medsTbody = document.querySelector("#medsTable tbody");
  medsTbody.innerHTML = pet.meds.map(m => `<tr><td>${m[0]}</td><td>${m[1]}</td><td>${m[2]}</td><td>${m[3]}</td></tr>`).join("");

  modal.style.display = "flex";
  downloadBtn.onclick = () => gerarPDF(pet);
}

function gerarPDF(pet) {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  doc.setFont("helvetica", "bold");
  doc.setFontSize(16);
  doc.text(`Histórico Médico - ${pet.nome}`, 14, 20);

  doc.setFontSize(12);
  doc.text(`Espécie: ${pet.especie}`, 14, 30);
  doc.text(`Histórico Clínico:`, 14, 40);
  doc.setFont("helvetica", "normal");
  doc.text(pet.historico, 14, 47);

  doc.autoTable({
    startY: 60,
    head: [["Data", "Exame", "Resultado"]],
    body: pet.exames
  });

  doc.autoTable({
    startY: doc.lastAutoTable.finalY + 10,
    head: [["Medicação", "Dose", "Frequência", "Duração"]],
    body: pet.meds
  });

  doc.text(`Observações: ${pet.obs}`, 14, doc.lastAutoTable.finalY + 20);
  doc.save(`exames_${pet.nome}.pdf`);
}
