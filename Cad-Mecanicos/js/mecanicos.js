document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('mechanicForm');
  const cancelBtn = document.getElementById('cancelBtn');
  const formMessages = document.getElementById('formMessages');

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
    form.reset(); clearErrors();
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    clearErrors();

    const data = {
      idFuncional: form.idFuncional.value.trim(),
      name: form.name.value.trim(),
      specialty: form.specialty.value.trim(),
      phone: form.phone.value.trim(),
      notes: form.notes.value.trim()
    };

    let hasError = false;
    if (!data.idFuncional) { showFieldError('idFuncional', 'Campo obrigatório'); hasError = true; }
    if (!data.name) { showFieldError('name', 'Campo obrigatório'); hasError = true; }

    if (hasError) { setFormMessage('Existem erros no formulário. Corrija antes de salvar.', 'error'); return }

    // Simular envio - neste projeto real aqui você chamaria um endpoint
    console.log('Salvar mecânico (simulação):', data);
    setFormMessage('Mecânico salvo (simulação). Veja console para o payload JSON.', 'success');
    form.reset();
  });
});