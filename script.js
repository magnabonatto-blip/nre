/* =========================================================
   PORTAL EDUCAÇÃO ESPECIAL
   NRE CURITIBA
   JAVASCRIPT
   ========================================================= */


/* =========================================================
   URL DO APPS SCRIPT
   ========================================================= */

const API_URL =
  "https://script.google.com/a/macros/escola.pr.gov.br/s/AKfycbwYXTr77WMTFaX2-8AnsGeXkRYg6tgXDLlgZabbSkFaJozOmdnfVpAecEr8VqFUGzh0/exec";


/* =========================================================
   VARIÁVEIS
   ========================================================= */

let documentos = [];
let categoriaAtual = "";
let documentosCategoria = [];
let documentosExibidos = [];


/* =========================================================
   CATEGORIAS
   ========================================================= */

const categorias = [

  {
    nome: "PAEE",
    titulo: "PAEE",
    descricao: "Professor de Apoio Educacional Especializado",
    icone: "person",
    classe: ""
  },

  {
    nome: "PAC",
    titulo: "PAC",
    descricao: "Professor de Apoio à Comunicação Alternativa",
    icone: "accessibility",
    classe: "red"
  },

  {
    nome: "AEE-I",
    titulo: "AEE Integral",
    descricao: "Atendimento Educacional Especializado",
    icone: "school",
    classe: "green"
  },

  {
    nome: "SRM MULTI",
    titulo: "SRM Multi",
    descricao: "Sala de Recursos Multifuncionais",
    icone: "grid",
    classe: "purple"
  },

  {
    nome: "SRM AHSD",
    titulo: "SRM AHSD",
    descricao: "Altas Habilidades / Superdotação",
    icone: "star",
    classe: "orange"
  },

  {
    nome: "SAREH DOMICILIAR",
    titulo: "SAREH Domiciliar",
    descricao: "Atendimento Escolar Hospitalar e Domiciliar",
    icone: "home",
    classe: ""
  },

  {
    nome: "SAREH HOSPITALAR",
    titulo: "SAREH Hospitalar",
    descricao: "Atendimento escolar em ambiente hospitalar",
    icone: "hospital",
    classe: "red"
  },

  {
    nome: "TILS",
    titulo: "TILS",
    descricao: "Tradutores e Intérpretes de Libras",
    icone: "translate",
    classe: "purple"
  },

  {
    nome: "LEGISLAÇÃO",
    titulo: "Legislação",
    descricao: "Leis, decretos, resoluções e instruções",
    icone: "document",
    classe: "red"
  },

  {
    nome: "FORMAÇÕES",
    titulo: "Formações",
    descricao: "Materiais, apresentações e orientações",
    icone: "book",
    classe: "green"
  },

  {
    nome: "OUTROS",
    titulo: "Outros documentos",
    descricao: "Documentos gerais do setor",
    icone: "folder",
    classe: ""
  }

];


/* =========================================================
   ÍCONES SVG
   ========================================================= */

function svgIcon(nome) {

  const icons = {

    home: `
      <svg viewBox="0 0 24 24" fill="none"
           stroke="currentColor" stroke-width="1.8"
           stroke-linecap="round" stroke-linejoin="round">
        <path d="M3 10.5 12 3l9 7.5"/>
        <path d="M5.5 9.5V21h13V9.5"/>
        <path d="M9.5 21v-6h5v6"/>
      </svg>
    `,

    refresh: `
      <svg viewBox="0 0 24 24" fill="none"
           stroke="currentColor" stroke-width="1.8"
           stroke-linecap="round" stroke-linejoin="round">
        <path d="M20 11a8.1 8.1 0 0 0-14.7-4L3 10"/>
        <path d="M3 5v5h5"/>
        <path d="M4 13a8.1 8.1 0 0 0 14.7 4L21 14"/>
        <path d="M21 19v-5h-5"/>
      </svg>
    `,

    search: `
      <svg viewBox="0 0 24 24" fill="none"
           stroke="currentColor" stroke-width="1.8"
           stroke-linecap="round">
        <circle cx="10.8" cy="10.8" r="6.8"/>
        <path d="m16 16 5 5"/>
      </svg>
    `,

    person: `
      <svg viewBox="0 0 24 24" fill="none"
           stroke="currentColor" stroke-width="1.8"
           stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="8" r="3.2"/>
        <path d="M5.5 20c.8-3.4 3-5.1 6.5-5.1s5.7 1.7 6.5 5.1"/>
      </svg>
    `,

    accessibility: `
      <svg viewBox="0 0 24 24" fill="none"
           stroke="currentColor" stroke-width="1.8"
           stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="4.5" r="2"/>
        <path d="M5 8h14"/>
        <path d="M12 8v11"/>
        <path d="m8 21 4-8 4 8"/>
      </svg>
    `,

    school: `
      <svg viewBox="0 0 24 24" fill="none"
           stroke="currentColor" stroke-width="1.8"
           stroke-linecap="round" stroke-linejoin="round">
        <path d="m3 9 9-5 9 5-9 5-9-5Z"/>
        <path d="M6 11.2V17c3.4 2.5 8.6 2.5 12 0v-5.8"/>
        <path d="M21 10v6"/>
      </svg>
    `,

    grid: `
      <svg viewBox="0 0 24 24" fill="none"
           stroke="currentColor" stroke-width="1.7">
        <rect x="4" y="4" width="6" height="6" rx="1"/>
        <rect x="14" y="4" width="6" height="6" rx="1"/>
        <rect x="4" y="14" width="6" height="6" rx="1"/>
        <rect x="14" y="14" width="6" height="6" rx="1"/>
      </svg>
    `,

    star: `
      <svg viewBox="0 0 24 24" fill="none"
           stroke="currentColor" stroke-width="1.8"
           stroke-linejoin="round">
        <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 9.6l6.2-.9L12 3Z"/>
      </svg>
    `,

    hospital: `
      <svg viewBox="0 0 24 24" fill="none"
           stroke="currentColor" stroke-width="1.8"
           stroke-linecap="round" stroke-linejoin="round">
        <path d="M5 21V5h14v16"/>
        <path d="M9 5V3h6v2"/>
        <path d="M10 9h4"/>
        <path d="M12 7v4"/>
        <path d="M8 21v-4h8v4"/>
      </svg>
    `,

    translate: `
      <svg viewBox="0 0 24 24" fill="none"
           stroke="currentColor" stroke-width="1.8"
           stroke-linecap="round" stroke-linejoin="round">
        <circle cx="8" cy="7" r="2.5"/>
        <path d="M3.5 18c.5-3 2-4.7 4.5-4.7S12 15 12.5 18"/>
        <path d="M14 5h7"/>
        <path d="M17.5 5v2"/>
        <path d="M14 17c2-2.4 3.3-5 4-8"/>
        <path d="M16 12h5"/>
        <path d="m18 15 3 3"/>
      </svg>
    `,

    document: `
      <svg viewBox="0 0 24 24" fill="none"
           stroke="currentColor" stroke-width="1.8"
           stroke-linecap="round" stroke-linejoin="round">
        <path d="M6 3h9l4 4v14H6z"/>
        <path d="M14 3v5h5"/>
        <path d="M9 12h6"/>
        <path d="M9 16h6"/>
      </svg>
    `,

    book: `
      <svg viewBox="0 0 24 24" fill="none"
           stroke="currentColor" stroke-width="1.8"
           stroke-linecap="round" stroke-linejoin="round">
        <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21V5.5Z"/>
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
      </svg>
    `,

    folder: `
      <svg viewBox="0 0 24 24" fill="none"
           stroke="currentColor" stroke-width="1.8"
           stroke-linecap="round" stroke-linejoin="round">
        <path d="M3 6.5h7l2 2h9v10H3z"/>
        <path d="M3 8.5V5h7l2 2"/>
      </svg>
    `,

    files: `
      <svg viewBox="0 0 24 24" fill="none"
           stroke="currentColor" stroke-width="1.8"
           stroke-linecap="round" stroke-linejoin="round">
        <path d="M7 4h10v13H7z"/>
        <path d="M10 7h4"/>
        <path d="M10 10h4"/>
        <path d="M10 13h3"/>
        <path d="M5 7v13h10"/>
      </svg>
    `,

    categories: `
      <svg viewBox="0 0 24 24" fill="none"
           stroke="currentColor" stroke-width="1.8">
        <rect x="4" y="4" width="6" height="6" rx="1"/>
        <rect x="14" y="4" width="6" height="6" rx="1"/>
        <rect x="4" y="14" width="6" height="6" rx="1"/>
        <rect x="14" y="14" width="6" height="6" rx="1"/>
      </svg>
    `,

    calendar: `
      <svg viewBox="0 0 24 24" fill="none"
           stroke="currentColor" stroke-width="1.8"
           stroke-linecap="round" stroke-linejoin="round">
        <rect x="4" y="5" width="16" height="15" rx="2"/>
        <path d="M8 3v4M16 3v4M4 10h16"/>
        <path d="M8 14h2M12 14h2M16 14h0"/>
      </svg>
    `,

    back: `
      <svg viewBox="0 0 24 24" fill="none"
           stroke="currentColor" stroke-width="1.8"
           stroke-linecap="round" stroke-linejoin="round">
        <path d="M19 12H5"/>
        <path d="m11 6-6 6 6 6"/>
      </svg>
    `

  };

  return icons[nome] || icons.document;
}


/* =========================================================
   COLOCAR ÍCONES
   ========================================================= */

function carregarIcones() {

  document.getElementById("top-home-icon").innerHTML =
    svgIcon("home");

  document.getElementById("top-refresh-icon").innerHTML =
    svgIcon("refresh");

  document.getElementById("search-icon").innerHTML =
    svgIcon("search");

  document.getElementById("local-search-icon").innerHTML =
    svgIcon("search");

  document.getElementById("back-icon").innerHTML =
    svgIcon("back");

  document.getElementById("stat-doc-icon").innerHTML =
    svgIcon("files");

  document.getElementById("stat-category-icon").innerHTML =
    svgIcon("categories");

  document.getElementById("stat-update-icon").innerHTML =
    svgIcon("calendar");


  document.getElementById("icon-inicio").innerHTML =
    svgIcon("home");

  document.getElementById("icon-PAEE").innerHTML =
    svgIcon("person");

  document.getElementById("icon-PAC").innerHTML =
    svgIcon("accessibility");

  document.getElementById("icon-AEE-I").innerHTML =
    svgIcon("school");

  document.getElementById("icon-SRM-MULTI").innerHTML =
    svgIcon("grid");

  document.getElementById("icon-SRM-AHSD").innerHTML =
    svgIcon("star");

  document.getElementById("icon-SAREH-DOMICILIAR").innerHTML =
    svgIcon("home");

  document.getElementById("icon-SAREH-HOSPITALAR").innerHTML =
    svgIcon("hospital");

  document.getElementById("icon-TILS").innerHTML =
    svgIcon("translate");

  document.getElementById("icon-LEGISLACAO").innerHTML =
    svgIcon("document");

  document.getElementById("icon-FORMACOES").innerHTML =
    svgIcon("book");

  document.getElementById("icon-OUTROS").innerHTML =
    svgIcon("folder");
}


/* =========================================================
   INICIALIZAÇÃO
   ========================================================= */

document.addEventListener(
  "DOMContentLoaded",
  function() {

    carregarIcones();

    renderizarCategorias();

    carregarDocumentos(false);

  }
);


/* =========================================================
   CARREGAR DOCUMENTOS
   ========================================================= */

async function carregarDocumentos(atualizarTela) {

  if (
    !API_URL ||
    API_URL.includes("COLE_AQUI")
  ) {

    esconderLoading();

    mostrarErro(
      "Você ainda não colocou a URL do Apps Script."
    );

    return;
  }


  if (atualizarTela !== false) {
    mostrarLoading();
  }


  esconderErro();


  try {

    const resposta =
      await fetch(
        API_URL +
        "?acao=documentos&t=" +
        Date.now(),
        {
          method: "GET",
          cache: "no-store"
        }
      );


    if (!resposta.ok) {

      throw new Error(
        "Servidor retornou status " +
        resposta.status
      );

    }


    const dados =
      await resposta.json();


    if (!dados.sucesso) {

      throw new Error(
        dados.mensagem ||
        "A API não retornou sucesso."
      );

    }


    documentos =
      Array.isArray(dados.documentos)
        ? dados.documentos
        : [];


    normalizarDocumentos();

    atualizarIndicadores();

    renderizarCategorias();

    esconderLoading();

  }
  catch (erro) {

    console.error(
      "Erro:",
      erro
    );

    esconderLoading();

    mostrarErro(
      "Não foi possível acessar o Apps Script. Confira a publicação da API."
    );

  }
}


/* =========================================================
   NORMALIZAR
   ========================================================= */

function normalizarDocumentos() {

  documentos =
    documentos.map(function(doc) {

      const nome =
        String(
          doc.nome ||
          doc.name ||
          "Documento sem nome"
        );

      const pasta =
        String(
          doc.pasta ||
          doc.categoria ||
          "OUTROS"
        );

      const caminho =
        String(
          doc.caminho ||
          ""
        );

      const url =
        String(
          doc.url ||
          doc.link ||
          "#"
        );

      const tipo =
        String(
          doc.tipo ||
          doc.mimeType ||
          ""
        );

      const tamanho =
        doc.tamanho ||
        doc.size ||
        0;

      const atualizado =
        doc.atualizado ||
        doc.updated ||
        doc.dataAtualizacao ||
        "";

      return {

        ...doc,

        nome,
        pasta,
        caminho,
        url,
        tipo,
        tamanho,
        atualizado,

        busca:
          (
            nome +
            " " +
            pasta +
            " " +
            caminho
          ).toLowerCase()

      };

    });

}


/* =========================================================
   INDICADORES
   ========================================================= */

function atualizarIndicadores() {

  document.getElementById(
    "total-documentos"
  ).textContent =
    documentos.length;


  const categoriasEncontradas =
    new Set();


  documentos.forEach(function(doc) {

    categoriasEncontradas.add(
      identificarCategoria(doc)
    );

  });


  document.getElementById(
    "total-categorias"
  ).textContent =
    categoriasEncontradas.size;


  let ultimaData = null;


  documentos.forEach(function(doc) {

    const data =
      converterData(
        doc.atualizado
      );

    if (
      data &&
      (!ultimaData || data > ultimaData)
    ) {

      ultimaData = data;

    }

  });


  document.getElementById(
    "ultima-atualizacao"
  ).textContent =
    ultimaData
      ? formatarData(ultimaData)
      : "—";


  atualizarContadoresMenu();
}


/* =========================================================
   CATEGORIA
   ========================================================= */

function identificarCategoria(doc) {

  const texto =
    (
      String(doc.pasta || "") +
      " " +
      String(doc.caminho || "")
    ).toUpperCase();


  if (texto.includes("PAEE"))
    return "PAEE";


  if (texto.includes("PAC"))
    return "PAC";


  if (
    texto.includes("AEE-I") ||
    texto.includes("AEE INTEGRAL")
  )
    return "AEE-I";


  if (
    texto.includes("SRM MULTI") ||
    texto.includes("SRM_MULTI")
  )
    return "SRM MULTI";


  if (
    texto.includes("SRM AHSD") ||
    texto.includes("AHSD")
  )
    return "SRM AHSD";


  if (
    texto.includes("SAREH DOMICILIAR")
  )
    return "SAREH DOMICILIAR";


  if (
    texto.includes("SAREH HOSPITALAR")
  )
    return "SAREH HOSPITALAR";


  if (
    texto.includes("TILS") ||
    texto.includes("LIBRAS")
  )
    return "TILS";


  if (
    texto.includes("LEGISLAÇÃO") ||
    texto.includes("LEGISLACAO") ||
    texto.includes("LEI") ||
    texto.includes("DECRETO") ||
    texto.includes("INSTRUÇÃO") ||
    texto.includes("INSTRUCAO") ||
    texto.includes("RESOLUÇÃO") ||
    texto.includes("RESOLUCAO")
  )
    return "LEGISLAÇÃO";


  if (
    texto.includes("FORMAÇÃO") ||
    texto.includes("FORMACAO") ||
    texto.includes("REUNIÃO") ||
    texto.includes("REUNIAO")
  )
    return "FORMAÇÕES";


  return "OUTROS";
}


/* =========================================================
   CONTADORES
   ========================================================= */

function atualizarContadoresMenu() {

  categorias.forEach(function(cat) {

    const total =
      documentos.filter(function(doc) {

        return (
          identificarCategoria(doc) ===
          cat.nome
        );

      }).length;


    const slug =
      cat.nome
        .replace(/\s+/g, "-")
        .replace("Ç", "C")
        .replace("Ã", "A")
        .replace("É", "E");


    const elemento =
      document.getElementById(
        "count-" + slug
      );


    if (elemento) {
      elemento.textContent = total;
    }

  });

}


/* =========================================================
   CATEGORIAS
   ========================================================= */

function renderizarCategorias() {

  const grid =
    document.getElementById(
      "category-grid"
    );


  if (!grid)
    return;


  grid.innerHTML = "";


  categorias.forEach(function(cat) {

    const total =
      documentos.filter(function(doc) {

        return (
          identificarCategoria(doc) ===
          cat.nome
        );

      }).length;


    const card =
      document.createElement("div");


    card.className =
      "category-card " +
      cat.classe;


    card.onclick =
      function() {

        abrirCategoria(
          cat.nome
        );

      };


    card.innerHTML = `

      <div class="category-icon">
        ${svgIcon(cat.icone)}
      </div>

      <span class="category-total">
        ${total} documento${total === 1 ? "" : "s"}
      </span>

      <h3>
        ${escapeHTML(cat.titulo)}
      </h3>

      <p>
        ${escapeHTML(cat.descricao)}
      </p>

    `;


    grid.appendChild(card);

  });

}


/* =========================================================
   ABRIR CATEGORIA
   ========================================================= */

function abrirCategoria(nome) {

  categoriaAtual =
    nome;


  documentosCategoria =
    documentos.filter(function(doc) {

      return (
        identificarCategoria(doc) ===
        nome
      );

    });


  documentosExibidos =
    [...documentosCategoria];


  document
    .getElementById("home-section")
    .classList.add("hidden");


  document
    .getElementById("documents-section")
    .classList.remove("hidden");


  const categoria =
    categorias.find(function(cat) {

      return cat.nome === nome;

    });


  document.getElementById(
    "page-title"
  ).textContent =
    categoria
      ? categoria.titulo
      : nome;


  document.getElementById(
    "page-description"
  ).textContent =
    categoria
      ? categoria.descricao
      : "Documentos disponíveis.";


  document.getElementById(
    "page-breadcrumb"
  ).innerHTML =
    "EDUCAÇÃO ESPECIAL <span>/</span> " +
    escapeHTML(nome);


  document.getElementById(
    "local-search"
  ).value = "";


  atualizarMenuAtivo(nome);

  renderizarDocumentos();


  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

}


/* =========================================================
   DOCUMENTOS
   ========================================================= */

function renderizarDocumentos() {

  const container =
    document.getElementById(
      "documents-list"
    );


  if (!container)
    return;


  container.innerHTML = "";


  if (
    documentosExibidos.length === 0
  ) {

    container.innerHTML = `

      <div class="empty-state">

        <strong>
          Nenhum documento encontrado
        </strong>

        <p>
          Não há documentos disponíveis nesta área.
        </p>

      </div>

    `;

    return;

  }


  documentosExibidos.forEach(function(doc) {

    container.appendChild(
      criarDocumentoCard(doc)
    );

  });

}


/* =========================================================
   CARD DOCUMENTO
   ========================================================= */

function criarDocumentoCard(doc) {

  const card =
    document.createElement("div");


  card.className =
    "document-card";


  const extensao =
    obterExtensao(doc);


  const classe =
    obterClasseArquivo(
      extensao
    );


  const tamanho =
    formatarTamanho(
      doc.tamanho
    );


  const data =
    converterData(
      doc.atualizado
    );


  const metaData =
    data
      ? formatarData(data)
      : "";


  const tipo =
    extensao
      ? extensao.toUpperCase()
      : "ARQ";


  card.innerHTML = `

    <div class="file-icon ${classe}">
      ${escapeHTML(
        tipo.substring(0, 5)
      )}
    </div>

    <div class="file-info">

      <div class="file-name">
        ${escapeHTML(doc.nome)}
      </div>

      <div class="file-meta">

        <span class="file-path">
          ${escapeHTML(
            doc.pasta ||
            "Educação Especial"
          )}
        </span>

        ${
          metaData
            ? `<span>• Atualizado em ${metaData}</span>`
            : ""
        }

        ${
          tamanho
            ? `<span>• ${tamanho}</span>`
            : ""
        }

      </div>

    </div>

    <a
      class="open-button"
      href="${escapeAttribute(doc.url)}"
      target="_blank"
      rel="noopener noreferrer">

      ABRIR DOCUMENTO

    </a>

  `;


  return card;
}


/* =========================================================
   PESQUISA LOCAL
   ========================================================= */

function pesquisaLocal() {

  const termo =
    document
      .getElementById("local-search")
      .value
      .trim()
      .toLowerCase();


  if (!termo) {

    documentosExibidos =
      [...documentosCategoria];

  }
  else {

    documentosExibidos =
      documentosCategoria.filter(
        function(doc) {

          return doc.busca.includes(
            termo
          );

        }
      );

  }


  renderizarDocumentos();
}


/* =========================================================
   PESQUISA GLOBAL
   ========================================================= */

function pesquisaGlobal() {

  const termo =
    document
      .getElementById("global-search")
      .value
      .trim()
      .toLowerCase();


  const area =
    document.getElementById(
      "search-results-area"
    );


  const results =
    document.getElementById(
      "search-results"
    );


  if (!termo) {

    area.classList.add(
      "hidden"
    );

    return;

  }


  const encontrados =
    documentos.filter(
      function(doc) {

        return doc.busca.includes(
          termo
        );

      }
    );


  area.classList.remove(
    "hidden"
  );


  document.getElementById(
    "search-title"
  ).textContent =
    encontrados.length +
    " resultado" +
    (
      encontrados.length === 1
        ? ""
        : "s"
    );


  results.innerHTML = "";


  if (!encontrados.length) {

    results.innerHTML = `

      <div class="empty-state">

        <strong>
          Nenhum documento encontrado
        </strong>

        <p>
          Tente pesquisar usando outro termo.
        </p>

      </div>

    `;

    return;

  }


  encontrados.forEach(function(doc) {

    results.appendChild(
      criarDocumentoCard(doc)
    );

  });


  area.scrollIntoView({
    behavior: "smooth"
  });

}


/* =========================================================
   LIMPAR PESQUISA
   ========================================================= */

function limparPesquisa() {

  const input =
    document.getElementById(
      "global-search"
    );


  input.value = "";


  document
    .getElementById(
      "search-results-area"
    )
    .classList.add("hidden");


  input.focus();
}


/* =========================================================
   ORDENAR
   ========================================================= */

function ordenarDocumentos() {

  const criterio =
    document.getElementById(
      "sort-select"
    ).value;


  if (criterio === "nome") {

    documentosExibidos.sort(
      function(a, b) {

        return a.nome.localeCompare(
          b.nome,
          "pt-BR",
          {
            sensitivity: "base"
          }
        );

      }
    );

  }


  if (criterio === "recente") {

    documentosExibidos.sort(
      function(a, b) {

        const dataA =
          converterData(
            a.atualizado
          );

        const dataB =
          converterData(
            b.atualizado
          );

        return (
          (dataB || 0) -
          (dataA || 0)
        );

      }
    );

  }


  if (criterio === "antigo") {

    documentosExibidos.sort(
      function(a, b) {

        const dataA =
          converterData(
            a.atualizado
          );

        const dataB =
          converterData(
            b.atualizado
          );

        return (
          (dataA || 0) -
          (dataB || 0)
        );

      }
    );

  }


  renderizarDocumentos();
}


/* =========================================================
   INÍCIO
   ========================================================= */

function mostrarInicio() {

  document
    .getElementById(
      "documents-section"
    )
    .classList.add("hidden");


  document
    .getElementById(
      "home-section"
    )
    .classList.remove("hidden");


  atualizarMenuAtivo(
    "inicio"
  );


  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

}


/* =========================================================
   MENU ATIVO
   ========================================================= */

function atualizarMenuAtivo(nome) {

  document
    .querySelectorAll(".menu-item")
    .forEach(function(item) {

      item.classList.remove(
        "active"
      );

    });


  document
    .querySelectorAll(".menu-item")
    .forEach(function(item) {

      if (
        item.dataset.section === nome
      ) {

        item.classList.add(
          "active"
        );

      }

    });

}


/* =========================================================
   EXTENSÃO
   ========================================================= */

function obterExtensao(doc) {

  const nome =
    String(
      doc.nome || ""
    );


  if (
    doc.tipo &&
    String(doc.tipo).includes("/")
  ) {

    const mime =
      String(
        doc.tipo
      ).toLowerCase();


    if (mime.includes("pdf"))
      return "pdf";


    if (
      mime.includes("word") ||
      mime.includes("document")
    )
      return "doc";


    if (
      mime.includes("sheet") ||
      mime.includes("excel")
    )
      return "xls";


    if (
      mime.includes("presentation") ||
      mime.includes("powerpoint")
    )
      return "ppt";

  }


  const partes =
    nome.split(".");


  if (
    partes.length > 1
  ) {

    return partes
      .pop()
      .toLowerCase();

  }


  return "";
}


/* =========================================================
   CLASSE ARQUIVO
   ========================================================= */

function obterClasseArquivo(extensao) {

  if (
    extensao === "pdf"
  )
    return "pdf";


  if (
    ["doc", "docx"].includes(
      extensao
    )
  )
    return "doc";


  if (
    ["xls", "xlsx", "csv"].includes(
      extensao
    )
  )
    return "xls";


  return "";
}


/* =========================================================
   TAMANHO
   ========================================================= */

function formatarTamanho(bytes) {

  const numero =
    Number(bytes);


  if (
    !numero ||
    numero <= 0
  )
    return "";


  const unidades = [
    "B",
    "KB",
    "MB",
    "GB"
  ];


  let tamanho =
    numero;

  let indice = 0;


  while (
    tamanho >= 1024 &&
    indice <
      unidades.length - 1
  ) {

    tamanho /= 1024;

    indice++;

  }


  return (
    tamanho.toFixed(
      tamanho >= 10
        ? 0
        : 1
    ) +
    " " +
    unidades[indice]
  );
}


/* =========================================================
   DATA
   ========================================================= */

function converterData(valor) {

  if (!valor)
    return null;


  const data =
    new Date(valor);


  if (
    isNaN(
      data.getTime()
    )
  )
    return null;


  return data;
}


/* =========================================================
   FORMATAR DATA
   ========================================================= */

function formatarData(data) {

  if (!data)
    return "";


  return data.toLocaleDateString(
    "pt-BR",
    {
      day: "2-digit",
      month: "2-digit",
      year: "numeric"
    }
  );
}


/* =========================================================
   SEGURANÇA
   ========================================================= */

function escapeHTML(valor) {

  return String(
    valor || ""
  )
    .replace(
      /&/g,
      "&amp;"
    )
    .replace(
      /</g,
      "&lt;"
    )
    .replace(
      />/g,
      "&gt;"
    )
    .replace(
      /"/g,
      "&quot;"
    )
    .replace(
      /'/g,
      "&#039;"
    );
}


function escapeAttribute(valor) {

  return String(
    valor || "#"
  )
    .replace(
      /"/g,
      "&quot;"
    )
    .replace(
      /'/g,
      "&#039;"
    );
}


/* =========================================================
   LOADING
   ========================================================= */

function mostrarLoading() {

  const element =
    document.getElementById(
      "loading"
    );


  if (element) {

    element.classList.remove(
      "hidden"
    );

  }
}


function esconderLoading() {

  const element =
    document.getElementById(
      "loading"
    );


  if (element) {

    element.classList.add(
      "hidden"
    );

  }
}


/* =========================================================
   ERRO
   ========================================================= */

function mostrarErro(mensagem) {

  const box =
    document.getElementById(
      "error-message"
    );


  const texto =
    document.getElementById(
      "error-text"
    );


  if (texto) {

    texto.textContent =
      mensagem;

  }


  if (box) {

    box.classList.remove(
      "hidden"
    );

  }
}


function esconderErro() {

  const box =
    document.getElementById(
      "error-message"
    );


  if (box) {

    box.classList.add(
      "hidden"
    );

  }
}