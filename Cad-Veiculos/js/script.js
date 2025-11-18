// Comportamento aprimorado: preview de imagem, validação inline, máscara de placa e cadastro rápido de cliente
document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('vehicleForm');
  const photo = document.getElementById('photo');
  const preview = document.getElementById('preview');
  const cancelBtn = document.getElementById('cancelBtn');
  const plateInput = document.getElementById('plate');
  const ownerInput = document.getElementById('owner');
  const ownerIdInput = document.getElementById('ownerId');
  const formMessages = document.getElementById('formMessages');

  // Mock inicial de clientes (poderia vir de API)
  const clients = [
    { id: 'C1', name: 'João Silva', phone: '(11) 99999-0000', cpf: '111.111.111-11' },
    { id: 'C2', name: 'Maria Souza', phone: '(21) 98888-7777', cpf: '222.222.222-22' }
  ];

  const clientsList = document.getElementById('clientsList');
  function populateClientsDatalist() {
    clientsList.innerHTML = '';
    clients.forEach(c => {
      const opt = document.createElement('option');
      opt.value = c.name;
      opt.dataset.id = c.id;
      clientsList.appendChild(opt);
    });
  }
  populateClientsDatalist();

  // Sincroniza ownerId quando o usuário escolhe um nome existente
  ownerInput.addEventListener('input', function () {
    const val = ownerInput.value;
    const opts = Array.from(clientsList.options);
    const match = opts.find(o => o.value === val);
    if (match) ownerIdInput.value = match.dataset.id;
    else ownerIdInput.value = '';
  });

  // Modal / cadastro rápido de cliente
  const newClientBtn = document.getElementById('newClientBtn');
  const clientModal = document.getElementById('clientModal');
  const clientForm = document.getElementById('clientForm');
  const closeClientModal = document.getElementById('closeClientModal');

  function showClientModal() { clientModal.setAttribute('aria-hidden', 'false'); }
  function hideClientModal() { clientModal.setAttribute('aria-hidden', 'true'); }

  newClientBtn.addEventListener('click', () => {
    clientForm.reset();
    showClientModal();
    document.getElementById('clientName').focus();
  });
  closeClientModal.addEventListener('click', hideClientModal);

  clientForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const name = document.getElementById('clientName').value.trim();
    const phone = document.getElementById('clientPhone').value.trim();
    const cpf = document.getElementById('clientCpf').value.trim();
    if (!name) return; // required by html but double-check
    const id = 'C' + Date.now();
    const newClient = { id, name, phone, cpf };
    clients.push(newClient);
    populateClientsDatalist();
    ownerInput.value = name;
    ownerIdInput.value = id;
    hideClientModal();
    setFormMessage('Cliente cadastrado e selecionado: ' + name, 'success');
  });

  // Preview de imagem
  photo.addEventListener('change', function (e) {
    const file = e.target.files && e.target.files[0];
    if (!file) { preview.textContent = 'Nenhuma imagem'; preview.innerHTML = 'Nenhuma imagem'; return }
    const img = document.createElement('img');
    img.src = URL.createObjectURL(file);
    img.onload = () => URL.revokeObjectURL(img.src);
    preview.innerHTML = '';
    preview.appendChild(img);
  });

  // Máscara/formatador simples para placa (AAA-9999)
  plateInput.addEventListener('input', function (e) {
    const raw = plateInput.value.toUpperCase().replace(/[^A-Z0-9]/g, '');
    let letters = raw.replace(/[^A-Z]/g, '').slice(0, 3);
    let numbers = raw.replace(/[^0-9]/g, '').slice(0, 4);
    let formatted = letters;
    if (letters.length === 3 && numbers.length) formatted += '-';
    formatted += numbers;
    plateInput.value = formatted;
  });

  function clearErrors() {
    document.querySelectorAll('.error').forEach(el => el.textContent = '');
    formMessages.innerHTML = '';
  }

  function showFieldError(fieldId, msg) {
    const el = document.getElementById(fieldId + 'Error');
    if (el) el.textContent = msg;
  }

  function setFormMessage(msg, type) {
    formMessages.innerHTML = `<div class="form-message ${type}">${msg}</div>`;
  }

  cancelBtn.addEventListener('click', () => {
    form.reset(); preview.textContent = 'Nenhuma imagem'; preview.innerHTML = 'Nenhuma imagem';
    ownerIdInput.value = '';
    clearErrors();
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    clearErrors();

    const data = {
      plate: form.plate.value.trim(),
      brand: form.brand.value.trim(),
      model: form.model.value.trim(),
      year: form.year.value ? Number(form.year.value) : null,
      color: form.color.value.trim(),
      mileage: form.mileage.value ? Number(form.mileage.value) : null,
      ownerName: form.owner.value.trim(),
      ownerId: form.ownerId.value || null,
      notes: form.notes.value.trim(),
      photo: form.photo.files && form.photo.files[0] ? form.photo.files[0].name : null
    };

    // Validação inline
    const required = ['plate', 'brand', 'model', 'year'];
    let hasError = false;
    required.forEach(k => {
      if (!data[k]) { showFieldError(k, 'Campo obrigatório'); hasError = true; }
    });

    // Validação de placa (padrão AAA-9999)
    const plateRegex = /^[A-Z]{3}-\d{4}$/;
    if (data.plate && !plateRegex.test(data.plate)) {
      showFieldError('plate', 'Placa inválida (formato esperado: AAA-1234)');
      hasError = true;
    }

    if (hasError) { setFormMessage('Existem erros no formulário. Verifique os campos destacados.', 'error'); return }

    // Simular envio: mostrar JSON no console e mensagem de sucesso
    console.log('Simulação de envio', data);
    setFormMessage('Veículo salvo (simulação). Veja console para o payload JSON.', 'success');
  });
});