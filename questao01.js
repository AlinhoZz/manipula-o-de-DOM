function inserirTitulo() {
  const campo = document.getElementById('txt-titulo');
  const cabecalho = document.getElementById('titulo');

  const texto = campo.value;

  cabecalho.innerText = texto;
  cabecalho.style.color = 'blue';
}
