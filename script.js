let tempoFoco = 25 * 60; // 25 minutos em segundos
let tempoPausa = 5 * 60; // 5 minutos em segundos
let tempoRestante = tempoFoco;
let cronometro;
let emExecucao = false;
let modoFoco = true;

const elementoTimer = document.getElementById('timer');
const elementoStatus = document.getElementById('status');
const elementoBtnIniciar = document.getElementById('btn-iniciar');

function atualizarDisplay() {
    let minutos = Math.floor(tempoRestante / 60);
    let segundos = tempoRestante % 60;
    
    // Formata para ter sempre dois dígitos (ex: 05:09)
    elementoTimer.textContent = `${minutos.toString().padStart(2, '0')}:${segundos.toString().padStart(2, '0')}`;
}

function alternarCronometro() {
    if (emExecucao) {
        // Pausar
        clearInterval(cronometro);
        elementoBtnIniciar.textContent = "Iniciar";
        elementoBtnIniciar.style.backgroundColor = "var(--cor-principal)";
        emExecucao = false;
    } else {
        // Iniciar
        cronometro = setInterval(contagemRegressiva, 1000);
        elementoBtnIniciar.textContent = "Pausar";
        elementoBtnIniciar.style.backgroundColor = "#e67e22";
        emExecucao = true;
    }
}

function contagemRegressiva() {
    if (tempoRestante > 0) {
        tempoRestante--;
        atualizarDisplay();
    } else {
        // O tempo acabou, limpa o intervalo e avisa o usuário
        clearInterval(cronometro);
        emExecucao = false;
        elementoBtnIniciar.textContent = "Iniciar";
        elementoBtnIniciar.style.backgroundColor = "var(--cor-principal)";
        
        // Alerta nativo do navegador
        alert(modoFoco ? "Excelente trabalho! Hora de uma pausa." : "Pausa acabou! Pronto para focar?");
        
        alternarModo();
    }
}

function alternarModo() {
    modoFoco = !modoFoco;
    if (modoFoco) {
        tempoRestante = tempoFoco;
        elementoStatus.textContent = "Hora de focar!";
        document.documentElement.style.setProperty('--cor-principal', '#e74c3c');
    } else {
        tempoRestante = tempoPausa;
        elementoStatus.textContent = "Descanso merecido";
        document.documentElement.style.setProperty('--cor-principal', '#2ecc71');
    }
    atualizarDisplay();
}

function resetarCronometro() {
    clearInterval(cronometro);
    emExecucao = false;
    modoFoco = true;
    tempoRestante = tempoFoco;
    elementoStatus.textContent = "Hora de focar!";
    elementoBtnIniciar.textContent = "Iniciar";
    elementoBtnIniciar.style.backgroundColor = '#e74c3c';
    document.documentElement.style.setProperty('--cor-principal', '#e74c3c');
    atualizarDisplay();
}

// Inicializa a tela com o tempo correto assim que o arquivo carrega
atualizarDisplay();
