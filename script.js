// --- 1. Lógica do Modo Claro / Escuro ---
const themeToggle = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;

themeToggle.addEventListener('click', () => {
    const currentTheme = htmlElement.getAttribute('data-theme');
    if (currentTheme === 'dark') {
        htmlElement.setAttribute('data-theme', 'light');
    } else {
        htmlElement.setAttribute('data-theme', 'dark');
    }
});

// --- 2. Lógica das Abas do Aplicativo Simulado ---
function switchProfile(profile) {
    const btnDoador = document.querySelectorAll('.tab-btn')[0];
    const btnReceptor = document.querySelectorAll('.tab-btn')[1];
    const panelDoador = document.getElementById('panel-doador');
    const panelReceptor = document.getElementById('panel-receptor');

    if (profile === 'doador') {
        btnDoador.classList.add('active');
        btnReceptor.classList.remove('active');
        panelDoador.classList.remove('hidden');
        panelReceptor.classList.add('hidden');
    } else {
        btnDoador.classList.remove('active');
        btnReceptor.classList.add('active');
        panelDoador.classList.add('hidden');
        panelReceptor.classList.remove('hidden');
    }
}

// --- 3. Simulação de Postagem no Aplicativo ---
function adicionarAlimento(event) {
    event.preventDefault();
    const input = document.getElementById('nome-alimento');
    const feed = document.getElementById('feed-alimentos');

    if (input.value.trim() !== "") {
        // Cria um novo item na lista simulando o app funcionando
        const novoItem = document.createElement('li');
        novoItem.innerHTML = `<strong>Você (Doador Simulado)</strong> doou ${input.value} (Postado agora mesmo)`;
        
        // Adiciona no topo da lista
        feed.insertBefore(novoItem, feed.firstChild);
        
        // Limpa o campo
        input.value = "";
        alert("Sucesso! O lote de alimento já está visível para as ONGs parceiras próximas.");
    }
}

// --- 4. Simulador Avançado da EcoIA (Respostas baseadas em contexto) ---
function perguntarIA() {
    const input = document.getElementById('chat-input');
    const chatLog = document.getElementById('chat-log');
    const textoUsuario = input.value.trim();

    if (textoUsuario === "") return;

    // Adiciona a mensagem do usuário na tela
    const userMsgDiv = document.createElement('p');
    userMsgDiv.className = 'user-msg';
    userMsgDiv.innerHTML = textoUsuario;
    chatLog.appendChild(userMsgDiv);

    // Limpa o input
    input.value = "";

    // Resposta automática simulando processamento da IA
    setTimeout(() => {
        const botMsgDiv = document.createElement('p');
        botMsgDiv.className = 'bot-msg';
        
        // Lógica de entendimento de palavras-chave para responder com propriedade
        const msgMinusculo = textoUsuario.toLowerCase();
        let respostaIA = "Interessante pergunta! Como uma IA focada em desperdício, sugiro sempre planejar as compras semanais e armazenar os produtos em potes herméticos para aumentar a durabilidade.";

        if (msgMinusculo.includes("banana") || msgMinusculo.includes("fruta")) {
            respostaIA = "<strong>EcoIA:</strong> Para as frutas (especialmente bananas), você pode congelá-las descascadas para usar em vitaminas ou fazer um delicioso 'Doce de Casca de Banana', aproveitando 100% do alimento!";
        } else if (msgMinusculo.includes("casca") || msgMinusculo.includes("receita") || msgMinusculo.includes("talo")) {
            respostaIA = "<strong>EcoIA:</strong> Cascas de batata e cenoura podem virar petiscos crocantes se assadas com azeite e sal. Talos de couve e brócolis podem ser picados e congelados para enriquecer sopas ou arroz!";
        } else if (msgMinusculo.includes("validade") || msgMinusculo.includes("vence")) {
            respostaIA = "<strong>EcoIA:</strong> Atenção! Existe diferença entre 'data de validade' e 'consumir preferencialmente antes de'. Muitos produtos secos continuam seguros por um tempo depois se bem armazenados. Sempre confie no aspecto, cheiro e textura.";
        } else if (msgMinusculo.includes("aplicativo") || msgMinusculo.includes("como funciona")) {
            respostaIA = "<strong>EcoIA:</strong> O nosso ecossistema conecta estabelecimentos com excedente comercializável diretamente a entidades receptoras. O comércio economiza no descarte e ajuda a alimentar quem precisa de forma otimizada por geolocalização.";
        }

        botMsgDiv.innerHTML = respostaIA;
        chatLog.appendChild(botMsgDiv);
        
        // Rola o chat para o fim automaticamente
        chatLog.scrollTop = chatLog.scrollHeight;
    }, 600);
}

// Permite enviar a mensagem apertando a tecla Enter
document.getElementById('chat-input').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        perguntarIA();
    }
});