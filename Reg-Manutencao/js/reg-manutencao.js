document.addEventListener('DOMContentLoaded', function () {
  const osForm = document.getElementById('osForm');
  const itemsContainer = document.getElementById('itemsContainer');
  const addItemBtn = document.getElementById('addItemBtn');
  const calcTotalBtn = document.getElementById('calcTotalBtn');
  const totalValue = document.getElementById('totalValue');
  const formMessages = document.getElementById('formMessages');
  const cancelBtn = document.getElementById('cancelBtn');

  // Mock de veículos e mecânicos (substituir por API posteriormente)
  const veiculos = [ { placa: 'ABC-1234', label: 'ABC-1234 - Corolla' }, { placa: 'XYZ-9999', label: 'XYZ-9999 - Onix' } ];
  const mecanicos = [ { id: 'M1', name: 'João Silva' }, { id: 'M2', name: 'Maria Souza' } ];

  const veiculosList = document.getElementById('veiculosList');
  const mecanicosList = document.getElementById('mecanicosList');
  function populateLists() {
    veiculosList.innerHTML = '';
    veiculos.forEach(v=>{ const o=document.createElement('option'); o.value=v.label; o.dataset.placa=v.placa; veiculosList.appendChild(o); });
    mecanicosList.innerHTML = '';
    mecanicos.forEach(m=>{ const o=document.createElement('option'); o.value=m.name; o.dataset.id=m.id; mecanicosList.appendChild(o); });
  }
  populateLists();

  function setFormMessage(msg, type){ formMessages.innerHTML = `<div class="form-message ${type}">${msg}</div>`; }
  function clearMessages(){ formMessages.innerHTML=''; }

  function createItemRow(){
    const wrapper = document.createElement('div');
    wrapper.className = 'item-row';
    wrapper.style.display='grid';
    wrapper.style.gridTemplateColumns='1fr 1fr 120px 120px 80px';
    wrapper.style.gap='8px';
    wrapper.style.alignItems='center';

    const typeSel = document.createElement('select');
    typeSel.innerHTML = '<option value="peca">Peça</option><option value="servico">Serviço</option>';

    const desc = document.createElement('input'); desc.type='text'; desc.placeholder='Descrição/Peça/Serviço';
    const qty = document.createElement('input'); qty.type='number'; qty.min='1'; qty.value='1';
    const unit = document.createElement('input'); unit.type='number'; unit.min='0'; unit.step='0.01'; unit.value='0.00';
    const subtotal = document.createElement('div'); subtotal.textContent='R$ 0.00';

    const removeBtn = document.createElement('button'); removeBtn.type='button'; removeBtn.className='btn secondary'; removeBtn.textContent='Remover';

    function updateSubtotal(){
      const q = Number(qty.value) || 0; const u = Number(unit.value) || 0; const sub = q*u; subtotal.textContent = 'R$ ' + sub.toFixed(2);
    }
    qty.addEventListener('input', updateSubtotal);
    unit.addEventListener('input', updateSubtotal);

    removeBtn.addEventListener('click', ()=>{ wrapper.remove(); calcTotal(); });

    wrapper.appendChild(typeSel); wrapper.appendChild(desc); wrapper.appendChild(qty); wrapper.appendChild(unit); wrapper.appendChild(subtotal);
    return wrapper;
  }

  addItemBtn.addEventListener('click', ()=>{ itemsContainer.appendChild(createItemRow()); });

  function calcTotal(){
    const rows = Array.from(itemsContainer.querySelectorAll('.item-row'));
    let total = 0;
    rows.forEach(r=>{
      const q = Number(r.children[2].value) || 0; const u = Number(r.children[3].value) || 0; total += q*u;
    });
    totalValue.textContent = total.toFixed(2);
    return total;
  }
  calcTotalBtn.addEventListener('click', ()=>{ const t = calcTotal(); setFormMessage('Total calculado: R$ '+t.toFixed(2), 'success'); setTimeout(()=>clearMessages(),3000); });

  cancelBtn.addEventListener('click', ()=>{ osForm.reset(); itemsContainer.innerHTML=''; totalValue.textContent='0.00'; clearMessages(); });

  osForm.addEventListener('submit', function(e){
    e.preventDefault(); clearMessages();
    // coletar dados
    const data = {
      idOS: osForm.idOS.value.trim() || null,
      vehicle: osForm.vehicle.value.trim() || null,
      mechanic: osForm.mechanic.value.trim() || null,
      startDate: osForm.startDate.value || null,
      endDate: osForm.endDate.value || null,
      status: osForm.status.value,
      observations: osForm.observations.value.trim(),
      items: []
    };
    const rows = Array.from(itemsContainer.querySelectorAll('.item-row'));
    rows.forEach(r=>{
      const tipo = r.children[0].value; const desc = r.children[1].value.trim(); const q = Number(r.children[2].value)||0; const u = Number(r.children[3].value)||0;
      data.items.push({type: tipo, description: desc, quantity: q, unitPrice: u, subtotal: q*u});
    });
    data.total = calcTotal();

    // validações básicas
    if(!data.vehicle){ setFormMessage('Selecione o veículo (campo obrigatório).', 'error'); return }
    if(!data.mechanic){ setFormMessage('Selecione o mecânico (campo obrigatório).', 'error'); return }
    if(data.items.length===0){ setFormMessage('Adicione ao menos 1 item à manutenção.', 'error'); return }

    // simular envio
    console.log('Salvar OS (simulação):', data);
    setFormMessage('Ordem de Serviço salva (simulação). Total: R$ '+data.total.toFixed(2), 'success');

    // manter formulário para revisão — opcional: reset após salvar
  });

});
