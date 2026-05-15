// Função para trocar as abas
function showSection(sectionId, btn) {
    // Esconder todas as seções
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(s => s.classList.remove('active'));
    
    // Desativar todos os botões
    const buttons = document.querySelectorAll('.tab-btn');
    buttons.forEach(b => b.classList.remove('active'));
    
    // Ativar a seção e o botão clicado
    document.getElementById(sectionId).classList.add('active');
    btn.classList.add('active');
}

// Lógica básica do Timer (Modo Foco)
let tempo = 25 * 60;
let cronometro;
let ativo = false;

function toggleTimer() {
    const btn = document.getElementById('btn-timer');
    if (ativo) {
        clearInterval(cronometro);
        btn.textContent = "Iniciar";
        ativo = false;
    } else {
        ativo = true;
        btn.textContent = "Pausar";
        cronometro = setInterval(() => {
            tempo--;
            const min = Math.floor(tempo / 60);
            const seg = tempo % 60;
            document.getElementById('timer').textContent = 
                `${min.toString().padStart(2, '0')}:${seg.toString().padStart(2, '0')}`;
            
            if (tempo <= 0) {
                clearInterval(cronometro);
                alert("Tempo esgotado!");
            }
        }, 1000);
    }
}
