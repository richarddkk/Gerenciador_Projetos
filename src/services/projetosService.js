const API = "http://localhost:3001/projetos";

async function requisitar(url, opcoes) {
  const resposta = await fetch(url, opcoes);

  if (!resposta.ok) {
    throw new Error(`A API retornou HTTP ${resposta.status}.`);
  }

  return resposta;
}

async function listar({ signal } = {}) {
  const resposta = await requisitar(API, { signal });
  const projetos = await resposta.json();

  if (!Array.isArray(projetos)) {
    throw new Error("A API não retornou uma lista de projetos.");
  }

  return projetos;
}

async function criar(projeto) {
  const resposta = await requisitar(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(projeto),
  });

  return resposta.json();
}

async function atualizar(projeto) {
  const resposta = await requisitar(`${API}/${encodeURIComponent(projeto.id)}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(projeto),
  });

  return resposta.json();
}

async function excluir(id) {
  await requisitar(`${API}/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
}

const projetosService = { listar, criar, atualizar, excluir };

export default projetosService;
