// Alternar tipo de endereço
const houseBtn = document.getElementById('houseBtn');
const buildingBtn = document.getElementById('buildingBtn');
const buildingFields = document.getElementById('buildingFields');

houseBtn.addEventListener('click', () => {
  houseBtn.classList.add('active');
  buildingBtn.classList.remove('active');
  buildingFields.classList.add('hidden');
});
buildingBtn.addEventListener('click', () => {
  buildingBtn.classList.add('active');
  houseBtn.classList.remove('active');
  buildingFields.classList.remove('hidden');
});

// Editar informações
const editBtn = document.getElementById('editBtn');
const inputs = document.querySelectorAll('.user-info input');

editBtn.addEventListener('click', () => {
  const isEditing = editBtn.textContent === "Salvar Alterações";
  inputs.forEach(i => i.disabled = isEditing);
  editBtn.textContent = isEditing ? "Editar Informações" : "Salvar Alterações";
});

// Modal de pets
const petModal = document.getElementById('petModal');
const closeModal = document.querySelector('.close-modal');
const petCards = document.querySelectorAll('.pet-card');

petCards.forEach(card => {
  card.addEventListener('click', () => {
    document.getElementById('petName').textContent = card.dataset.name;
    document.getElementById('petAge').textContent = card.dataset.age;
    document.getElementById('petSpecies').textContent = card.dataset.species;
    document.getElementById('petColor').textContent = card.dataset.color;
    petModal.style.display = 'flex';
  });
});

closeModal.addEventListener('click', () => petModal.style.display = 'none');
window.addEventListener('click', e => {
  if (e.target === petModal) petModal.style.display = 'none';
});
