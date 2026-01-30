(function() {
    // 1. Criar o container da Interface
    const panel = document.createElement('div');
    panel.id = 'hsm-scheduler-panel';
    panel.style = `
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 9999;
        background: #f8f9fa;
        border: 2px solid #007bff;
        border-radius: 8px;
        padding: 15px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        font-family: Arial, sans-serif;
        width: 200px;
    `;

    panel.innerHTML = `
        <h4 style="margin: 0 0 10px 0; font-size: 14px; color: #333;">Agendador HSM</h4>
        
        <label style="font-size: 12px; display: block; margin-bottom: 5px;">Escolha o horário:</label>
        <select id="hsmTime" style="width: 100%; padding: 5px; margin-bottom: 10px; border-radius: 4px;">
            <option value="09">09:00h</option>
            <option value="11">11:00h</option>
            <option value="13">13:00h</option>
            <option value="15">15:00h</option>
        </select>

        <button id="hsmToggle" style="
            width: 100%;
            padding: 8px;
            background-color: #28a745;
            color: white;
            border: none;
            border-radius: 4px;
            cursor: pointer;
            font-weight: bold;
        ">ATIVAR</button>

        <div id="hsmStatus" style="margin-top: 10px; font-size: 11px; color: #666; text-align: center;">
            Status: <b>Desativado</b>
        </div>
    `;

    document.body.appendChild(panel);

    // Variáveis de controle
    let isRunning = false;
    let timer = null;

    const btnToggle = document.getElementById('hsmToggle');
    const selectTime = document.getElementById('hsmTime');
    const statusDiv = document.getElementById('hsmStatus');

    // Função principal de verificação
    function checkTime() {
        const agora = new Date();
        const horaAtual = agora.getHours().toString().padStart(2, '0');
        const minutoAtual = agora.getMinutes().toString().padStart(2, '0');
        const segundoAtual = agora.getSeconds().toString().padStart(2, '0');
        
        const horaAlvo = selectTime.value;

        // Atualiza o status visualmente
        statusDiv.innerHTML = `Status: <b>Monitorando...</b><br>Hora atual: ${horaAtual}:${minutoAtual}:${segundoAtual}`;

        // Verifica se é o horário exato (HH:00:00)
        if (horaAtual === horaAlvo && minutoAtual === "00" && segundoAtual === "00") {
            const botao = document.getElementById('sendHSM');
            if (botao) {
                botao.click();
                console.log(`%c [HSM] Botão clicado automaticamente às ${horaAlvo}:00!`, "color: green; font-weight: bold;");
                // Desativa após clicar para não clicar repetidamente no mesmo segundo
                toggleScript();
            } else {
                console.error("[HSM] Erro: Botão #sendHSM não encontrado na página!");
            }
        }
    }

    // Função para ligar/desligar
    function toggleScript() {
        isRunning = !isRunning;

        if (isRunning) {
            btnToggle.innerText = "DESATIVAR";
            btnToggle.style.backgroundColor = "#dc3545";
            selectTime.disabled = true;
            timer = setInterval(checkTime, 1000);
            console.log(`[HSM] Agendado para as ${selectTime.value}:00h`);
        } else {
            btnToggle.innerText = "ATIVAR";
            btnToggle.style.backgroundColor = "#28a745";
            selectTime.disabled = false;
            clearInterval(timer);
            statusDiv.innerHTML = "Status: <b>Desativado</b>";
            console.log("[HSM] Script parado.");
        }
    }

    btnToggle.onclick = toggleScript;
})();