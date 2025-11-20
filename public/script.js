// ========modal=========

 function abrirModal1() {
    document.getElementById('meuModal1').style.display = 'flex';
  }

  function fecharModal() {
    document.getElementById('meuModal1').style.display = 'none';
  }

  // Fecha ao clicar fora da caixa
  function fecharModalFundo(event) {
    if (event.target.classList.contains('modal-bg')) {
      fecharModal();
    }
  }





   function abrirModal2() {
    document.getElementById('meuModal2').style.display = 'flex';
  }

  function fecharModal() {
    document.getElementById('meuModal2').style.display = 'none';
  }

  // Fecha ao clicar fora da caixa
  function fecharModalFundo(event) {
    if (event.target.classList.contains('modal-bg')) {
      fecharModal();
    }
  }





   function abrirModal3() {
    document.getElementById('meuModal3').style.display = 'flex';
  }

  function fecharModal() {
    document.getElementById('meuModal3').style.display = 'none';
  }

  // Fecha ao clicar fora da caixa
  function fecharModalFundo(event) {
    if (event.target.classList.contains('modal-bg')) {
      fecharModal();
    }
  }







   function abrirModal4() {
    document.getElementById('meuModal4').style.display = 'flex';
  }

  function fecharModal() {
    document.getElementById('meuModal4').style.display = 'none';
  }

  // Fecha ao clicar fora da caixa
  function fecharModalFundo(event) {
    if (event.target.classList.contains('modal-bg')) {
      fecharModal();
    }
  }






  
   function abrirModal5() {
    document.getElementById('meuModal5').style.display = 'flex';
  }

  function fecharModal() {
    document.getElementById('meuModal5').style.display = 'none';
  }

  // Fecha ao clicar fora da caixa
  function fecharModalFundo(event) {
    if (event.target.classList.contains('modal-bg')) {
      fecharModal();
    }
  }


// =========================


async function carregarFilmes() {
  try {
    const resposta = await fetch("/api/filmes");
    if (!resposta.ok) throw new Error("Erro ao carregar filmes");

    const filmes = await resposta.json();

    // DETECTA QUAL CONTAINER EXISTE NA PÁGINA
    const listaPublica = document.getElementById("listaFilme");
    const listaAdmin = document.getElementById("listaFilmes");

    // Página pública (sem excluir)
// Página pública (sem excluir)
if (listaPublica) {
  listaPublica.innerHTML = "";

  filmes.forEach(filme => {
    listaPublica.innerHTML += `
      <div class="card">
        <img src="${filme.poster}" alt="${filme.titulo}">
        <h2>${filme.titulo}</h2>
        <p>${filme.sinopse}</p>
      </div>
    `;
  });

  // AQUI — transformar <img> em background
  document.querySelectorAll('#listaFilme .card').forEach(card => {
    const img = card.querySelector("img");
    if (img) card.style.backgroundImage = `url('${img.src}')`;
  });
}


    // Página admin (com botão excluir)
if (listaAdmin) {
  listaAdmin.innerHTML = "";

  filmes.forEach(filme => {
    listaAdmin.innerHTML += `
      <div class="card">
        <img src="${filme.poster}" alt="${filme.titulo}">
        <h2>${filme.titulo}</h2>
        <p>${filme.sinopse}</p>
        <button onclick="excluirFilme(${filme.id})">Excluir</button>
      </div>
    `;
  });

  // AQUI — transformar <img> em background
  document.querySelectorAll('#listaFilmes .card').forEach(card => {
    const img = card.querySelector("img");
    if (img) card.style.backgroundImage = `url('${img.src}')`;
  });
}

  } catch (err) {
    console.error("Erro ao carregar filmes:", err);
  }
}



// ================================
//   EXCLUIR FILME
// ================================
async function excluirFilme(id) {
  if (!confirm("Tem certeza que deseja excluir este filme?")) return;

  try {
    await fetch(`/api/filmes/${id}`, { method: "DELETE" });
    carregarFilmes(); // recarrega lista
  } catch (err) {
    console.error("Erro ao excluir filme:", err);
  }
}

// ================================
//   INICIALIZAÇÃO
// ================================
carregarFilmes();


// ================================
//   ADICIONAR NOVO FILME
// ================================
const form = document.getElementById("formNovoFilme");

if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const titulo = document.getElementById("titulo").value.trim();
    const sinopse = document.getElementById("sinopse").value.trim();
    const poster = document.getElementById("poster").value.trim();

    try {
      const resposta = await fetch("/api/filmes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ titulo, sinopse, poster }) // ENVIA OS DADOS
      });

      if (!resposta.ok) throw new Error("Erro ao salvar filme");

      form.reset();
      carregarFilmes(); // Atualiza lista no admin
    } catch (err) {
      console.error("Erro ao adicionar filme:", err);
    }
  });
}





// FECHAR QUALQUER MODAL
function fecharModal() {
  document.querySelectorAll(".modal-bg").forEach(modal => {
    modal.style.display = "none";
  });
}

// ABRIR MODAL ESPECÍFICO
function abrirModal(id) {
  document.getElementById(id).style.display = "flex";
}

// FECHAR SE CLICAR NO FUNDO
function fecharModalFundo(event) {
  if (event.target.classList.contains("modal-bg")) {
    fecharModal();
  }
}

// CONFIGURAR TODOS OS MODAIS AUTOMATICAMENTE
document.addEventListener("DOMContentLoaded", () => {

  // BOTÕES X
  document.querySelectorAll(".close-btn").forEach(btn => {
    btn.addEventListener("click", fecharModal);
  });

  // BACKDROP
  document.querySelectorAll(".modal-bg").forEach(bg => {
    bg.addEventListener("click", fecharModalFundo);
  });

  // IMPEDIR PROPAGAÇÃO NA CAIXA
  document.querySelectorAll(".modal-box").forEach(box => {
    box.addEventListener("click", e => e.stopPropagation());
  });

  // ESC PARA FECHAR
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") fecharModal();
  });

});

