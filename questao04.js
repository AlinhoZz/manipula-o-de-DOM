function validarFormulario() {
  const nome = document.getElementById('nome').value.trim();
  const dataNasc = document.getElementById('dataNasc').value.trim();
  const cpf = document.getElementById('cpf').value.trim();
  const email = document.getElementById('email').value.trim();
  const telefone = document.getElementById('telefone').value.trim();

  const mensagem = document.getElementById('mensagem');

  if (nome === '' || cpf === '') {
    mensagem.style.color = 'red';
    mensagem.innerText = 'Os campos Nome e CPF são obrigatórios.';
    return;
  }

  const cpfValido = /^\d{3}\.\d{3}\.\d{3}\-\d{2}$/;

  if (!cpfValido.test(cpf)) {
    mensagem.style.color = 'red';
    mensagem.innerText = 'CPF inválido! Use o formato 000.000.000-00.';
    return;
  }

  mensagem.style.color = 'green';
  mensagem.innerText = 'Cadastro validado com sucesso!';
}
