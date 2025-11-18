document.addEventListener('DOMContentLoaded', function(){
  const osTBody = document.getElementById('osTBody');
  const searchPlate = document.getElementById('searchPlate');
  const searchBtn = document.getElementById('searchBtn');
  const resetBtn = document.getElementById('resetBtn');
  const detailModal = document.getElementById('detailModal');
  const closeDetail = document.getElementById('closeDetail');
  const detailId = document.getElementById('detailId');
  const detailBody = document.getElementById('detailBody');

  // Mock de OS (substituir por chamada API)
  const osData = [
    { id: 'OS-001', vehicle: 'ABC-1234 - Corolla', mechanic: 'João Silva', start: '2025-11-01', end: '2025-11-02', status: 'Fechada', total: 350.00,
      items: [ {type:'peca', description:'Filtro de óleo', quantity:1, unitPrice:50, subtotal:50}, {type:'servico', description:'Troca de óleo', quantity:1, unitPrice:100, subtotal:100}, {type:'peca', description:'Óleo 5W30', quantity:2, unitPrice:100, subtotal:200} ] },
    { id: 'OS-002', vehicle: 'XYZ-9999 - Onix', mechanic: 'Maria Souza', start: '2025-10-15', end: '2025-10-15', status: 'Fechada', total: 120.00,
      items: [ {type:'servico', description:'Alinhamento', quantity:1, unitPrice:120, subtotal:120} ] }
  ];

  function renderTable(data){
    osTBody.innerHTML = '';
    data.forEach(os=>{
      const tr = document.createElement('tr');
      tr.innerHTML = `<td>${os.id}</td><td>${os.vehicle}</td><td>${os.mechanic}</td><td>${os.start||''}</td><td>${os.end||''}</td><td>${os.status}</td><td>R$ ${os.total.toFixed(2)}</td><td><button class=\"btn\" data-id=\"${os.id}\">Ver</button></td>`;
      osTBody.appendChild(tr);
    });
  }

  function openDetail(os){
    detailId.textContent = os.id;
    detailBody.innerHTML = `
      <div><strong>Veículo:</strong> ${os.vehicle}</div>
      <div><strong>Mecânico:</strong> ${os.mechanic}</div>
      <div><strong>Período:</strong> ${os.start || '-'} até ${os.end || '-'}</div>
      <h4>Itens</h4>
      <div class=\"detail-list\">` + os.items.map(i=>`<div>${i.description}</div><div style=\"text-align:right\">${i.quantity}</div><div style=\"text-align:right\">R$ ${i.subtotal.toFixed(2)}</div>`).join('') + `</div>
      <div style=\"margin-top:12px;font-weight:700\">Total: R$ ${os.total.toFixed(2)}</div>
    `;
    detailModal.setAttribute('aria-hidden','false');
  }

  document.getElementById('osTable').addEventListener('click', function(e){
    if(e.target.matches('button[data-id]')){
      const id = e.target.dataset.id;
      const os = osData.find(o=>o.id===id);
      if(os) openDetail(os);
    }
  });

  searchBtn.addEventListener('click', ()=>{
    const q = searchPlate.value.trim().toLowerCase();
    if(!q){ renderTable(osData); return }
    const filtered = osData.filter(o=>o.vehicle.toLowerCase().includes(q));
    renderTable(filtered);
  });
  resetBtn.addEventListener('click', ()=>{ searchPlate.value=''; renderTable(osData); });
  closeDetail.addEventListener('click', ()=>{ detailModal.setAttribute('aria-hidden','true'); });

  // render inicial
  renderTable(osData);
});