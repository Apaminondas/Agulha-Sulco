// Como o front-end e servido pelo proprio Express, usamos caminho relativo para a API
const API_BASE = '';

// Guarda a lista atual de discos em memoria para facilitar o filtro instantaneo
let discosCache = [];

// Referencias principais do DOM (catalogo e busca)
const discosGrid = document.getElementById('discos-grid');
const emptyState = document.getElementById('empty-state');
const statTotal = document.getElementById('stat-total');
const filtroTexto = document.getElementById('filtro-texto');
const formBuscaId = document.getElementById('form-busca-id');
const inputBuscaId = document.getElementById('input-busca-id');
const btnLimparId = document.getElementById('btn-limpar-id');

// Referencias do modal de cadastro e edicao
const modalBackdrop = document.getElementById('modal-backdrop');
const modalTitulo = document.getElementById('modal-titulo');
const modalEyebrow = document.getElementById('modal-eyebrow');
const formDisco = document.getElementById('form-disco');
const discoIdInput = document.getElementById('disco-id');
const discoNomeInput = document.getElementById('disco-nome');
const discoArtistaInput = document.getElementById('disco-artista');
const discoPrecoInput = document.getElementById('disco-preco');
const discoAnoInput = document.getElementById('disco-ano');
const discoRpmInput = document.getElementById('disco-rpm');
const discoGeneroInput = document.getElementById('disco-genero');

// Referencias da aba de autenticacao (login e cadastro de usuario)
const formLogin = document.getElementById('form-login');
const formCadastroUsuario = document.getElementById('form-cadastro-usuario');
const loginResultado = document.getElementById('login-resultado');
const cadastroResultado = document.getElementById('cadastro-resultado');
const userPill = document.getElementById('user-pill');
const userPillName = document.getElementById('user-pill-name');
const btnLogout = document.getElementById('btn-logout');

const toastContainer = document.getElementById('toast-container');

// Exibe notificacoes rapidas no canto inferior direito com o status retornado pela API
function mostrarToast(mensagem, tipo = 'ok') {
  const toast = document.createElement('div');
  toast.className = `toast ${tipo}`;
  toast.textContent = mensagem;
  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 4200);
}

// Formata valores numericos para o padrao brasileiro de moeda (R$)
function formatarMoeda(valor) {
  return Number(valor).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

// Evita injecao de HTML ao montar os cards dinamicamente com dados do JSON
function escaparHtml(texto) {
  return String(texto ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Alterna entre as abas "Catalogo" e "Conta & Login"
document.querySelectorAll('.tab-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
    document.querySelectorAll('.tab-panel').forEach((p) => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(`tab-${btn.dataset.tab}`).classList.add('active');
  });
});

// Busca todos os discos na API (GET /discos) e atualiza a tela
async function carregarDiscos() {
  try {
    const res = await fetch(`${API_BASE}/discos`);
    const dados = await res.json();

    if (!res.ok) {
      mostrarToast(`[${res.status}] ${dados.erro || 'Erro ao carregar discos'}`, 'err');
      return;
    }

    discosCache = dados;
    statTotal.textContent = discosCache.length;
    btnLimparId.classList.add('hidden');
    renderizarDiscos(discosCache);
  } catch (err) {
    mostrarToast('Não foi possível conectar ao servidor.', 'err');
  }
}

// Desenha os cards do catalogo na grade
function renderizarDiscos(lista) {
  discosGrid.innerHTML = '';

  if (!lista || lista.length === 0) {
    emptyState.classList.remove('hidden');
    return;
  }

  emptyState.classList.add('hidden');

  lista.forEach((disco) => {
    const card = document.createElement('article');
    card.className = 'disco-card';
    card.innerHTML = `
      <div class="disco-top">
        <div class="sleeve-badge">
          <div class="mini-vinyl" aria-hidden="true"></div>
          <div>
            <span class="disco-id">ID #${escaparHtml(disco.id)}</span>
            <h3 class="disco-title">${escaparHtml(disco.nome)}</h3>
            <p class="disco-artist">${escaparHtml(disco.artista)}</p>
          </div>
        </div>
        <span class="rpm-badge">${escaparHtml(disco.rotacaoRpm)} RPM</span>
      </div>

      <div class="disco-meta">
        <span class="meta-chip">Ano: <strong>${escaparHtml(disco.anoLancamento)}</strong></span>
        <span class="meta-chip">${escaparHtml(disco.genero || 'Não informado')}</span>
      </div>

      <div class="disco-footer">
        <span class="disco-price">${formatarMoeda(disco.preco)}</span>
        <div class="card-actions">
          <button class="btn btn-edit-outline" data-acao="editar" data-id="${disco.id}" type="button">Editar</button>
          <button class="btn btn-danger-outline" data-acao="excluir" data-id="${disco.id}" type="button">Excluir</button>
        </div>
      </div>
    `;
    discosGrid.appendChild(card);
  });
}

// Filtra o cache local conforme o usuario digita na barra de busca
filtroTexto.addEventListener('input', () => {
  const termo = filtroTexto.value.trim().toLowerCase();
  if (!termo) {
    renderizarDiscos(discosCache);
    return;
  }

  const filtrados = discosCache.filter(
    (d) =>
      d.nome.toLowerCase().includes(termo) ||
      d.artista.toLowerCase().includes(termo) ||
      (d.genero || '').toLowerCase().includes(termo)
  );
  renderizarDiscos(filtrados);
});

// Consulta um disco diretamente na rota GET /discos/:id (tambem serve para testar 400 e 404)
formBuscaId.addEventListener('submit', async (e) => {
  e.preventDefault();
  const id = inputBuscaId.value.trim();
  if (!id) {
    carregarDiscos();
    return;
  }

  try {
    const res = await fetch(`${API_BASE}/discos/${encodeURIComponent(id)}`);
    const dados = await res.json();

    if (!res.ok) {
      mostrarToast(`[${res.status}] ${dados.erro} ${dados.detalhe || ''}`, 'err');
      return;
    }

    renderizarDiscos([dados]);
    btnLimparId.classList.remove('hidden');
    mostrarToast(`[200] Disco #${dados.id} encontrado!`, 'ok');
  } catch (err) {
    mostrarToast('Erro ao consultar o servidor.', 'err');
  }
});

btnLimparId.addEventListener('click', () => {
  inputBuscaId.value = '';
  carregarDiscos();
});

// Usa delegacao de eventos na grade para tratar os botoes "Editar" e "Excluir" de cada card
discosGrid.addEventListener('click', async (e) => {
  const btn = e.target.closest('button[data-acao]');
  if (!btn) return;

  const id = Number(btn.dataset.id);
  const acao = btn.dataset.acao;

  if (acao === 'editar') {
    const disco = discosCache.find((d) => Number(d.id) === id);
    if (disco) abrirModalEdicao(disco);
  }

  if (acao === 'excluir') {
    const confirmar = window.confirm(`Deseja realmente excluir o disco #${id}?`);
    if (!confirmar) return;

    try {
      const res = await fetch(`${API_BASE}/discos/${id}`, { method: 'DELETE' });
      const dados = await res.json();

      if (!res.ok) {
        mostrarToast(`[${res.status}] ${dados.erro || 'Erro ao excluir'}`, 'err');
        return;
      }

      mostrarToast(`[${res.status}] ${dados.mensagem}`, 'ok');
      carregarDiscos();
    } catch (err) {
      mostrarToast('Erro ao excluir disco.', 'err');
    }
  }
});

// Abre o modal limpo para cadastrar um novo disco (POST /discos)
function abrirModalCadastro() {
  discoIdInput.value = '';
  formDisco.reset();
  discoRpmInput.value = '33';
  modalEyebrow.textContent = 'POST /discos';
  modalTitulo.textContent = 'Cadastrar Novo Disco';
  modalBackdrop.classList.remove('hidden');
  discoNomeInput.focus();
}

// Preenche o modal com os dados atuais para editar um disco (PUT /discos/:id)
function abrirModalEdicao(disco) {
  discoIdInput.value = disco.id;
  discoNomeInput.value = disco.nome;
  discoArtistaInput.value = disco.artista;
  discoPrecoInput.value = disco.preco;
  discoAnoInput.value = disco.anoLancamento;
  discoRpmInput.value = String(disco.rotacaoRpm);
  discoGeneroInput.value = disco.genero || '';
  modalEyebrow.textContent = `PUT /discos/${disco.id}`;
  modalTitulo.textContent = `Editar Disco #${disco.id}`;
  modalBackdrop.classList.remove('hidden');
  discoNomeInput.focus();
}

function fecharModal() {
  modalBackdrop.classList.add('hidden');
}

document.getElementById('btn-novo-disco').addEventListener('click', abrirModalCadastro);
document.getElementById('btn-fechar-modal').addEventListener('click', fecharModal);
document.getElementById('btn-cancelar-modal').addEventListener('click', fecharModal);
modalBackdrop.addEventListener('click', (e) => {
  if (e.target === modalBackdrop) fecharModal();
});

// Envia o formulario do modal tanto para POST (novo) quanto para PUT (edicao)
formDisco.addEventListener('submit', async (e) => {
  e.preventDefault();

  const id = discoIdInput.value;
  const payload = {
    nome: discoNomeInput.value,
    artista: discoArtistaInput.value,
    preco: discoPrecoInput.value === '' ? '' : Number(discoPrecoInput.value),
    anoLancamento: discoAnoInput.value === '' ? '' : Number(discoAnoInput.value),
    rotacaoRpm: Number(discoRpmInput.value),
    genero: discoGeneroInput.value,
  };

  const url = id ? `${API_BASE}/discos/${id}` : `${API_BASE}/discos`;
  const method = id ? 'PUT' : 'POST';

  try {
    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const dados = await res.json();

    // Se algum middleware barrar (400), mostramos a mensagem exata do back-end
    if (!res.ok) {
      mostrarToast(`[${res.status}] ${dados.erro} ${dados.detalhe || ''}`, 'err');
      return;
    }

    mostrarToast(
      id ? `[${res.status}] Disco #${dados.id} atualizado!` : `[${res.status}] Disco "${dados.nome}" cadastrado!`,
      'ok'
    );
    fecharModal();
    carregarDiscos();
  } catch (err) {
    mostrarToast('Erro ao salvar disco.', 'err');
  }
});

// Login de usuario via POST /login
formLogin.addEventListener('submit', async (e) => {
  e.preventDefault();
  const payload = {
    email: document.getElementById('login-email').value,
    senha: document.getElementById('login-senha').value,
  };

  try {
    const res = await fetch(`${API_BASE}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const dados = await res.json();

    loginResultado.classList.remove('hidden', 'ok', 'err');
    if (!res.ok) {
      loginResultado.classList.add('err');
      loginResultado.textContent = `[${res.status}] ${dados.erro} ${dados.detalhe || ''}`;
      mostrarToast(`[${res.status}] ${dados.erro}`, 'err');
      return;
    }

    loginResultado.classList.add('ok');
    loginResultado.textContent = `[200] ${dados.mensagem} Bem-vindo(a), ${dados.usuario.nome}!`;
    userPillName.textContent = dados.usuario.nome;
    userPill.classList.remove('hidden');
    mostrarToast(`[200] Login realizado como ${dados.usuario.nome}`, 'ok');
  } catch (err) {
    mostrarToast('Erro ao conectar na rota de login.', 'err');
  }
});

btnLogout.addEventListener('click', () => {
  userPill.classList.add('hidden');
  userPillName.textContent = '';
  loginResultado.classList.add('hidden');
  mostrarToast('Sessão encerrada.', 'ok');
});

// Cadastro de novo usuario via POST /usuarios
formCadastroUsuario.addEventListener('submit', async (e) => {
  e.preventDefault();
  const payload = {
    nome: document.getElementById('cad-nome').value,
    email: document.getElementById('cad-email').value,
    senha: document.getElementById('cad-senha').value,
  };

  try {
    const res = await fetch(`${API_BASE}/usuarios`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const dados = await res.json();

    cadastroResultado.classList.remove('hidden', 'ok', 'err');
    if (!res.ok) {
      cadastroResultado.classList.add('err');
      cadastroResultado.textContent = `[${res.status}] ${dados.erro} ${dados.detalhe || ''}`;
      mostrarToast(`[${res.status}] ${dados.erro}`, 'err');
      return;
    }

    cadastroResultado.classList.add('ok');
    cadastroResultado.textContent = `[201] ${dados.mensagem} ID #${dados.usuario.id} (${dados.usuario.email})`;
    formCadastroUsuario.reset();
    mostrarToast(`[201] Usuário "${dados.usuario.nome}" cadastrado!`, 'ok');
  } catch (err) {
    mostrarToast('Erro ao cadastrar usuário.', 'err');
  }
});

// Carrega o catalogo assim que a pagina abre
carregarDiscos();
