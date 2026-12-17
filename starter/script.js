const formulario = document.getElementById("formulario");
const agradecimento = document.getElementById("agradecimento");

function criarEscala(pergunta) {
  const grupo = document.createElement("fieldset");
  const legenda = document.createElement("legend");
  legenda.textContent = pergunta.texto;
  grupo.appendChild(legenda);

  for (let valor = pergunta.min; valor <= pergunta.max; valor++) {
    const rotulo = document.createElement("label");
    rotulo.className = "opcao";
    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = pergunta.id;
    radio.value = valor;
    radio.required = true;
    rotulo.appendChild(radio);
    rotulo.append(" " + valor);
    grupo.appendChild(rotulo);
  }
  return grupo;
}

function criarEscolha(pergunta) {
  const caixa = document.createElement("div");
  caixa.className = "campo";
  const rotulo = document.createElement("label");
  rotulo.htmlFor = pergunta.id;
  rotulo.textContent = pergunta.texto;
  const lista = document.createElement("select");
  lista.id = pergunta.id;
  lista.name = pergunta.id;
  lista.required = true;

  const vazia = document.createElement("option");
  vazia.value = "";
  vazia.textContent = "Selecione...";
  lista.appendChild(vazia);

  for (const opcao of pergunta.opcoes) {
    const item = document.createElement("option");
    item.value = opcao;
    item.textContent = opcao;
    lista.appendChild(item);
  }
  caixa.appendChild(rotulo);
  caixa.appendChild(lista);
  return caixa;
}

function criarTexto(pergunta) {
  const caixa = document.createElement("div");
  caixa.className = "campo";
  const rotulo = document.createElement("label");
  rotulo.htmlFor = pergunta.id;
  rotulo.textContent = pergunta.texto;
  const area = document.createElement("textarea");
  area.id = pergunta.id;
  area.name = pergunta.id;
  area.rows = 4;
  caixa.appendChild(rotulo);
  caixa.appendChild(area);
  return caixa;
}

function criarCampo(pergunta) {
  if (pergunta.tipo === "escala") {
    return criarEscala(pergunta);
  }
  if (pergunta.tipo === "escolha") {
    return criarEscolha(pergunta);
  }
  return criarTexto(pergunta);
}

function montarFormulario() {
  for (const pergunta of perguntas) {
    formulario.appendChild(criarCampo(pergunta));
  }
  const botao = document.createElement("button");
  botao.type = "submit";
  botao.textContent = "Enviar";
  formulario.appendChild(botao);
}

function lerRespostas() {
  const respostas = {};
  for (const pergunta of perguntas) {
    const valor = formulario.elements[pergunta.id].value;
    respostas[pergunta.id] = valor;
  }
  return respostas;
}

function enviar(evento) {
  evento.preventDefault();
  const respostas = lerRespostas();
  console.log(respostas);
  formulario.hidden = true;
  agradecimento.hidden = false;
}

montarFormulario();
formulario.addEventListener("submit", enviar);
