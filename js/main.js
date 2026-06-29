function alternarTema() {
  document.body.classList.toggle('dark');
}

function enviarFormulario(evento) {
  evento.preventDefault();

  var nome = document.getElementById('nome').value;
  var feedback = document.getElementById('form-feedback');

  if (!nome) {
    feedback.textContent = 'Preencha todos os campos.';
    feedback.style.display = 'block';
    return;
  }

  feedback.textContent = 'Mensagem enviada! Obrigado, ' + nome + '.';
  feedback.style.display = 'block';
  evento.target.reset();
}