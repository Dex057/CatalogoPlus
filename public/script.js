document.addEventListener("DOMContentLoaded", () => {
    const API_URL = "/serie";
    const listaContainer = document.getElementById("serie-list");
    const btnSalvar = document.getElementById("btn-salvar");
    const btnTheme = document.getElementById("theme-toggle");

    function aplicarTema() {
        if (localStorage.getItem('theme') === 'dark') {
            document.body.classList.add('dark-mode');
            if(btnTheme) btnTheme.innerHTML = '<i class="fas fa-sun"></i>';
        } else {
            document.body.classList.remove('dark-mode');
            if(btnTheme) btnTheme.innerHTML = '<i class="fas fa-moon"></i>';
        }
    }
    aplicarTema();

    if(btnTheme){
        btnTheme.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            const isDark = document.body.classList.contains('dark-mode');
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
            btnTheme.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
        });
    }

    async function loadSeries() {
        if (!listaContainer) return;

        try {
            const response = await fetch(API_URL);
            const series = await response.json();
            listaContainer.innerHTML = "";

            if (series.length === 0) {
                listaContainer.innerHTML = `
                    <div class="column is-full has-text-centered mt-5">
                        <p class="has-text-grey mb-3">Seu catálogo está vazio.</p>
                        <a href="/form" class="button is-small is-primary is-rounded">Adicionar Primeira</a>
                    </div>`;
                return;
            }

            series.forEach(serie => {
                const imagem = serie.url ? serie.url : 'https://via.placeholder.com/300x450?text=Sem+Capa';
                
                let estrelasHTML = '';
                for(let i=0; i<serie.nota; i++) estrelasHTML += '<i class="fas fa-star text-warning"></i>';

                listaContainer.innerHTML += `
                <div class="column is-one-fifth-widescreen is-one-quarter-desktop is-one-third-tablet is-half-mobile">
                    <div class="card">
                        <div class="card-image">
                            <figure class="image">
                                <img src="${imagem}" alt="Poster">
                            </figure>
                        </div>
                        <div class="card-content">
                            <p class="title is-5 is-marginless text-truncate">${serie.nome}</p>
                            <p class="subtitle is-6 mt-1" style="color: #f59e0b; font-size: 0.8rem;">
                                ${estrelasHTML}
                            </p>
                        </div>
                        <footer class="card-footer">
                            <a href="/form?id=${serie.id}" class="card-footer-item" title="Editar">
                                <i class="fas fa-pen"></i>
                            </a>
                            <a href="#" class="card-footer-item delete-btn" onclick="deletarSerie(${serie.id})" title="Excluir">
                                <i class="fas fa-trash"></i>
                            </a>
                        </footer>
                    </div>
                </div>
                `;
            });

        } catch (error) {
            console.error(error);
            listaContainer.innerHTML = '<p class="has-text-danger p-4">Erro ao carregar dados.</p>';
        }
    }

    async function checkEditMode() {
        if (!btnSalvar) return; // Se não estiver na página de form, sai.

        const params = new URLSearchParams(window.location.search);
        const id = params.get('id');

        if (id) {
            document.getElementById('form-title').innerText = "Editar Série";
            document.getElementById('serie-id').value = id; // Salva o ID no input escondido
            btnSalvar.innerText = "Atualizar";
            try {
                const res = await fetch(`${API_URL}/${id}`);
                const serie = await res.json();
                
                document.getElementById('nome').value = serie.nome;
                document.getElementById('url').value = serie.url;
                document.getElementById('nota').value = serie.nota;
            } catch (err) {
                alert("Erro ao buscar série para edição.");
            }
        }
    }

    // Botão de Salvar 
    if (btnSalvar) {
        checkEditMode(); // Roda ao abrir a página

        btnSalvar.addEventListener("click", async (e) => {
            e.preventDefault();
            
            const id = document.getElementById('serie-id').value; // Pega ID se houver
            const nome = document.getElementById('nome').value;
            const url = document.getElementById('url').value;
            const nota = document.getElementById('nota').value;

            if (!nome) { alert("Nome é obrigatório"); return; }
            btnSalvar.classList.add('is-loading');

            const method = id ? "PUT" : "POST";
            const urlFetch = id ? `${API_URL}/${id}` : API_URL;

            await fetch(urlFetch, {
                method: method,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ nome, url, nota })
            });

            window.location.href = "/";
        });
    }

    loadSeries();
});

async function deletarSerie(id) {
    if (confirm("Remover esta série do catálogo?")) {
        await fetch(`/serie/${id}`, { method: "DELETE" });
        window.location.reload();
    }
}