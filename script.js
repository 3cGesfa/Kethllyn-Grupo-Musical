document.addEventListener('DOMContentLoaded', () => {
    const musicas = [
        "Boombayah",
        "Whistle",
        "DDU-DU DDU-DU",
        "Kill This Love",
        "How You Like That",
        "Pink Venom",
        "Shut Down",
        "As If It's Your Last",
        "Ice Cream",
        "Lovesick Girls"
    ];

    const lista = document.getElementById('lista-musicas');
    const btn = document.getElementById('btn-carregar');

    btn.addEventListener('click', () => {
        // Limpar lista antes de adicionar (se já tiver)
        lista.innerHTML = '';
        musicas.forEach((musica) => {
            const li = document.createElement('li');
            li.textContent = musica;
            lista.appendChild(li);
        });
        btn.disabled = true;
        btn.textContent = "Músicas carregadas";
    });
});
