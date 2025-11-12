// consultas.js
(() => {
  // dados de exemplo (fila de solicitações)
  const REQUESTS = [
    {
      id: 'r1',
      pet: 'Rex',
      tutor: 'Wilton Juliano',
      type: 'Check-up',
      datetime: '2025-10-20T10:00',
      local: 'Sala 2',
      obs: 'Revisão anual - vacinação pendente',
      status: 'em_analise'
    },
    {
      id: 'r2',
      pet: 'Mia',
      tutor: 'Wilton Juliano',
      type: 'Vacinação',
      datetime: '2025-10-21T09:30',
      local: 'Clínica Central',
      obs: 'Vacina antirrábica',
      status: 'aguardando'
    }
  ];

  // requests 
  const listEl = document.getElementById('requestsList');
  const modal = document.getElementById('modalDetail');
  const closeDetail = document.getElementById('closeDetail');
  const btnUpdate = document.getElementById('btnUpdateStatus');
  const btnDownload = document.getElementById('btnDownloadReq');
  const btnCancelReq = document.getElementById('btnCancelReq');
  const statusSelect = document.getElementById('statusSelect');

  const modalNew = document.getElementById('modalNew');
  const openNew = document.getElementById('openNewRequest');
  const closeNew = document.getElementById('closeNew');
  const submitNew = document.getElementById('submitNew');
  const cancelNew = document.getElementById('cancelNew');
  const formNew = document.getElementById('formNew');

  let currentReqId = null;

  // render cards
  function renderList(filter = 'all') {
    listEl.innerHTML = '';
    const filtered = REQUESTS.filter(r => filter === 'all' ? true : r.status === filter);
    if (filtered.length === 0) {
      listEl.innerHTML = '<p class="muted">Nenhuma solicitação encontrada.</p>';
      return;
    }
    filtered.forEach(r => {
      const card = document.createElement('article');
      card.className = 'request-card';
      card.dataset.id = r.id;
      card.innerHTML = `
        <div class="request-avatar">${r.pet.charAt(0).toUpperCase()}</div>
        <div class="request-body">
          <h3>${r.pet} — ${r.type}</h3>
          <p>${formatDateTime(r.datetime)} • ${r.local}</p>
          <p class="muted">Tutor: ${r.tutor}</p>
        </div>
        <div class="request-actions">
          <div class="status-badge small ${statusClass(r.status)}">${labelStatus(r.status)}</div>
          <button class="btn-outline" data-action="details">Ver detalhes</button>
        </div>
      `;
      card.querySelector('[data-action="details"]').addEventListener('click', () => openDetail(r.id));
      listEl.appendChild(card);
    });
  }

  
  function formatDateTime(dt) {
    const d = new Date(dt);
    if (isNaN(d)) return 'Data inválida';
    return d.toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' });
  }
  function statusClass(s) {
    return { 'em_analise':'status-em_analise','aguardando':'status-aguardando','confirmada':'status-confirmada','cancelada':'status-cancelada' }[s] || '';
  }
  function labelStatus(s) {
    return { 'em_analise':'Em análise','aguardando':'Aguardando','confirmada':'Confirmada','cancelada':'Cancelada' }[s] || s;
  }


  function openDetail(id) {
    const req = REQUESTS.find(x => x.id === id);
    if (!req) return;
    currentReqId = id;
    document.getElementById('detailAvatar').textContent = req.pet.charAt(0).toUpperCase();
    document.getElementById('detailPet').textContent = `${req.pet} — ${req.type}`;
    document.getElementById('detailType').textContent = req.type;
    document.getElementById('detailTutor').textContent = req.tutor;
    document.getElementById('detailDatetime').textContent = formatDateTime(req.datetime);
    document.getElementById('detailLocal').textContent = req.local || '—';
    document.getElementById('detailObs').textContent = req.obs || '—';
    const badge = document.getElementById('detailStatus');
    badge.textContent = labelStatus(req.status);
    badge.className = `status-badge ${statusClass(req.status)}`;
    statusSelect.value = req.status;
    modal.style.display = 'flex';
  }

  // close detail
  closeDetail.addEventListener('click', () => modal.style.display = 'none');

  // update status
  btnUpdate.addEventListener('click', () => {
    if (!currentReqId) return;
    const newStatus = statusSelect.value;
    const idx = REQUESTS.findIndex(x => x.id === currentReqId);
    if (idx === -1) return;
    REQUESTS[idx].status = newStatus;
    renderList(getActiveFilter());
    modal.style.display = 'none';
  });

  // cancelar request
  btnCancelReq.addEventListener('click', () => {
    if (!currentReqId) return;
    const idx = REQUESTS.findIndex(x => x.id === currentReqId);
    if (idx === -1) return;
    REQUESTS[idx].status = 'cancelada';
    renderList(getActiveFilter());
    modal.style.display = 'none';
  });

  // download PDF 
  btnDownload.addEventListener('click', () => {
    if (!currentReqId) return;
    const req = REQUESTS.find(x => x.id === currentReqId);
    if (!req) return;
    gerarPDFReq(req);
  });

  // filtros
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      renderList(btn.dataset.filter);
    });
  });

  function getActiveFilter(){
    const act = document.querySelector('.filter-btn.active');
    return act ? act.dataset.filter : 'all';
  }

  // new request modal
  openNew.addEventListener('click', ()=> {
    modalNew.style.display = 'flex';
  });
  closeNew.addEventListener('click', ()=> modalNew.style.display = 'none');
  cancelNew.addEventListener('click', ()=> modalNew.style.display = 'none');

  submitNew.addEventListener('click', () => {
    const pet = document.getElementById('newPet').value.trim();
    const tutor = document.getElementById('newTutor').value.trim();
    const type = document.getElementById('newType').value;
    const datetime = document.getElementById('newDatetime').value;
    const local = document.getElementById('newLocal').value.trim();
    const obs = document.getElementById('newObs').value.trim();
    if (!pet || !tutor || !datetime) {
      alert('Preencha pet, tutor e data/hora.');
      return;
    }
    const id = 'r' + Date.now();
    REQUESTS.unshift({ id, pet, tutor, type, datetime, local, obs, status: 'em_analise' });
    modalNew.style.display = 'none';
    formNew.reset();
    renderList(getActiveFilter());
    // opcional: abrir modal de confirmação
    alert('Solicitação enviada. Status: Em análise.');
  });

  // generate PDF (clean)
  function gerarPDFReq(req) {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ unit: 'pt', format: 'a4' });
    const left = 40;
    let y = 40;
    doc.setFontSize(16);
    doc.setFont('helvetica','bold');
    doc.text(`Ficha de Solicitação - ${req.pet}`, left, y);
    y += 24;
    doc.setFontSize(11);
    doc.setFont('helvetica','normal');
    doc.text(`Tutor: ${req.tutor}`, left, y); y += 16;
    doc.text(`Tipo de Consulta: ${req.type}`, left, y); y += 16;
    doc.text(`Data / Hora sugerida: ${formatDateTime(req.datetime)}`, left, y); y += 16;
    doc.text(`Local: ${req.local || '—'}`, left, y); y += 16;
    doc.text(`Status: ${labelStatus(req.status)}`, left, y); y += 20;
    doc.setFont('helvetica','bold'); doc.text('Observações:', left, y); y += 14;
    doc.setFont('helvetica','normal');
    const obsLines = doc.splitTextToSize(req.obs || '—', 500);
    doc.text(obsLines, left, y); y += obsLines.length * 12 + 12;
    const filename = `solicitacao_${req.pet.replace(/\s+/g,'_')}.pdf`;
    doc.save(filename);
  }

  // initial render
  renderList();

})();
