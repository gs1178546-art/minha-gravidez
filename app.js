// Banco de dados Completo (Semana 4 a 40)
const weeksData = {
    4: { title: "Semana 4", size: "Semente de Papoula", description: "O embrião é minúsculo, mas já está se abrigando no útero. A placenta e o cordão umbilical começam a se formar.", image: "assets/baby_week_04.png" },
    5: { title: "Semana 5", size: "Semente de Gergelim", description: "O coração minúsculo começa a bater e o tubo neural (que vira cérebro e medula) está se fechando.", image: "assets/baby_week_05.svg" },
    6: { title: "Semana 6", size: "Lentilha", description: "Começam a surgir pequenos brotos que se tornarão os braços e as pernas. O rosto começa a tomar forma.", image: "assets/baby_week_06.svg" },
    7: { title: "Semana 7", size: "Mirtilo 🫐", description: "O cérebro está crescendo rapidamente. Os rins começam a funcionar e pequenos botões de dentes se formam sob a gengiva.", image: "assets/baby_week_07.svg" },
    8: { title: "Semana 8", size: "Framboesa 🍓", description: "Os dedinhos das mãos e dos pés começam a se formar. O coração bate rápido e os traços do rosto estão mais definidos.", image: "assets/baby_week_08.png" },
    9: { title: "Semana 9", size: "Uva 🍇", description: "Os órgãos essenciais já começaram a se desenvolver. Ele se mexe bastante, embora você ainda não sinta.", image: "assets/baby_week_09.svg" },
    10: { title: "Semana 10", size: "Morango 🍓", description: "Terminou a fase embrionária e começou a fetal! Unhas e cabelos começam a crescer.", image: "assets/baby_week_10.svg" },
    11: { title: "Semana 11", size: "Figo", description: "Os ossos estão endurecendo. Os genitais começam a se desenvolver, embora ainda seja difícil ver no ultrassom.", image: "assets/baby_week_11.svg" },
    12: { title: "Semana 12", size: "Limão 🍋", description: "O bebê já consegue abrir e fechar as mãos. Os reflexos estão se aprimorando.", image: "assets/baby_week_12.svg" },
    13: { title: "Semana 13", size: "Pêssego 🍑", description: "As cordas vocais estão se formando. Os intestinos, que cresciam fora do corpo, entram na barriga.", image: "assets/baby_week_13.svg" },
    14: { title: "Semana 14", size: "Limão Siciliano 🍋", description: "O rosto ganha mais expressões. Ele já pode franzir a testa e fazer caretas.", image: "assets/baby_week_14.svg" },
    15: { title: "Semana 15", size: "Maçã 🍎", description: "Ele consegue perceber luzes do lado de fora da barriga, mesmo com as pálpebras fechadas.", image: "assets/baby_week_15.svg" },
    16: { title: "Semana 16", size: "Abacate 🥑", description: "O esqueleto começa a endurecer e ele se movimenta bastante, mesmo que você ainda não sinta claramente.", image: "assets/baby_week_16.png" },
    17: { title: "Semana 17", size: "Pera 🍐", description: "O cordão umbilical está mais espesso e forte. Ele começa a acumular gordura pelo corpo.", image: "assets/baby_week_17.svg" },
    18: { title: "Semana 18", size: "Batata-doce 🍠", description: "Os ouvidos já conseguem captar sons. Ele pode se assustar com barulhos muito altos.", image: "assets/baby_week_18.svg" },
    19: { title: "Semana 19", size: "Manga 🥭", description: "Um verniz protetor (vérnix) cobre a pele do bebê para protegê-lo do líquido amniótico.", image: "assets/baby_week_19.svg" },
    20: { title: "Semana 20", size: "Banana 🍌", description: "Metade do caminho! Ele já engole líquido amniótico para treinar a digestão.", image: "assets/baby_week_20.svg" },
    21: { title: "Semana 21", size: "Cenoura 🥕", description: "Os movimentos estão mais fortes. Você deve estar sentindo pequenos 'chutes' ou borboletas.", image: "assets/baby_week_21.svg" },
    22: { title: "Semana 22", size: "Mamão Papaia", description: "Ele desenvolve o sentido do tato e do paladar. Sobrancelhas e cílios já cresceram.", image: "assets/baby_week_22.svg" },
    23: { title: "Semana 23", size: "Berinjela 🍆", description: "A pele ainda está um pouco enrugadinha, pois ele está ganhando peso aos poucos.", image: "assets/baby_week_23.svg" },
    24: { title: "Semana 24", size: "Espiga de milho 🌽", description: "O rosto já está quase totalmente formado. Converse com ele, ele te ouve bem!", image: "assets/baby_week_24.png" },
    25: { title: "Semana 25", size: "Nabo", description: "Ele está explorando as mãos e os pés. Já tem seus próprios padrões de sono e vigília.", image: "assets/baby_week_25.svg" },
    26: { title: "Semana 26", size: "Abobrinha verde", description: "A resposta a sons é constante. Os pulmões começam a produzir surfactante.", image: "assets/baby_week_26.svg" },
    27: { title: "Semana 27", size: "Couve-flor 🥦", description: "Ele abre e fecha os olhos e as pálpebras não estão mais fundidas.", image: "assets/baby_week_27.svg" },
    28: { title: "Semana 28", size: "Melão 🍈", description: "Ele já pisca e até sonha! O cérebro cresce muito rápido nesta fase.", image: "assets/baby_week_28.svg" },
    29: { title: "Semana 29", size: "Abóbora 🎃", description: "A cabeça cresce para acomodar o rápido desenvolvimento cerebral. Os músculos fortalecem.", image: "assets/baby_week_29.svg" },
    30: { title: "Semana 30", size: "Repolho", description: "Ele já tem um pouco mais de controle sobre a temperatura do corpo. A penugem (lanugo) começa a cair.", image: "assets/baby_week_30.svg" },
    31: { title: "Semana 31", size: "Coco 🥥", description: "O espaço na barriga fica menor, os chutes viram esticadas e cutucões constantes.", image: "assets/baby_week_31.svg" },
    32: { title: "Semana 32", size: "Repolho chinês 🥬", description: "O bebê está ganhando bastante peso e ficando gordinho. A pele está mais lisa e rosada.", image: "assets/baby_week_32.png" },
    33: { title: "Semana 33", size: "Abacaxi 🍍", description: "A imunidade do bebê aumenta, recebendo anticorpos de você através da placenta.", image: "assets/baby_week_33.svg" },
    34: { title: "Semana 34", size: "Melão Cantaloupe 🍈", description: "Unhas chegam à ponta dos dedos. Os pulmões já estão quase totalmente maduros.", image: "assets/baby_week_34.svg" },
    35: { title: "Semana 35", size: "Melão doce", description: "Ele se concentra em engordar cerca de 200 a 250 gramas por semana agora.", image: "assets/baby_week_35.svg" },
    36: { title: "Semana 36", size: "Alface Romana 🥬", description: "Pode começar a se encaixar na região pélvica, aliviando um pouco a sua respiração.", image: "assets/baby_week_36.svg" },
    37: { title: "Semana 37", size: "Acelga", description: "Considerado o início do termo. O desenvolvimento acabou, ele apenas ensaia funções e ganha peso.", image: "assets/baby_week_37.svg" },
    38: { title: "Semana 38", size: "Mini melancia 🍉", description: "Ele está prontinho para nascer! O lanugo e grande parte do vérnix desapareceram.", image: "assets/baby_week_38.png" },
    39: { title: "Semana 39", size: "Melancia pequena 🍉", description: "A qualquer momento! Ele passa a maior parte do tempo dormindo, esperando a hora H.", image: "assets/baby_week_39.svg" },
    40: { title: "Semana 40", size: "Melancia média 🍉", description: "Chegou o dia! O crânio continua não fundido para passar pelo canal vaginal. Parabéns mamãe!", image: "assets/baby_week_40.svg" }
};

// ==========================================
// SPA ROUTING (Lógica de Telas)
// ==========================================
function showScreen(screenId) {
    document.querySelectorAll('.app-screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
}

function goToOnboarding() {
    showScreen('screen-onboarding');
    startSurvey();
}

function logout() {
    localStorage.removeItem('izabellyFlo_name');
    localStorage.removeItem('izabellyFlo_dum');
    showScreen('screen-login');
}

// Inicialização: Verifica se a usuária já está "logada"
window.onload = () => {
    const savedDum = localStorage.getItem('izabellyFlo_dum');
    if (savedDum) {
        startDashboard();
    } else {
        showScreen('screen-login');
    }
    
    // Atualizar data de Hoje no Header
    const dateDisplay = document.getElementById('currentDate');
    const today = new Date();
    dateDisplay.textContent = `Hoje, ${today.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long' })}`;
};

// ==========================================
// CÁLCULO DE CALENDÁRIO (AUTOMATIZAÇÃO)
// ==========================================
let currentRealWeek = 8; // Default
let viewingWeek = 8;     // Semana que ela está visualizando no momento

// ==========================================
// MEGA ONBOARDING (Questionário de 25 perguntas)
// ==========================================
const surveyQuestions = [
    { type: 'choice', q: "Já fez o teste de farmácia ou de sangue (Beta hCG) para confirmar a gravidez?", options: ["Sim, já confirmei!", "Ainda não fiz o teste", "Vou fazer em breve"] },
    { type: 'choice', q: "Como você está se sentindo ao descobrir essa gravidez?", options: ["Muito feliz", "Um pouco ansiosa", "Assustada", "Surpresa"] },
    { type: 'choice', q: "Esta é a sua primeira gravidez?", options: ["Sim, primeira vez", "Não, já tenho filhos"] },
    { type: 'choice', q: "Você já teve algum aborto espontâneo ou complicação em gravidez anterior?", options: ["Sim", "Não", "Prefiro não responder"] },
    { type: 'choice', q: "Você está sentindo muito enjoo ou náuseas ultimamente?", options: ["Sim, bastante", "Apenas um pouco", "Não sinto enjoo"] },
    { type: 'choice', q: "Sente as mamas doloridas, pesadas ou inchadas?", options: ["Sim, bastante", "Um pouco", "Normal"] },
    { type: 'choice', q: "Tem sentido mais sono e cansaço que o normal durante o dia?", options: ["Sim, estou exausta", "Apenas um pouco", "Me sinto com energia"] },
    { type: 'choice', q: "Tem percebido aumento na vontade de fazer xixi?", options: ["Sim, vou ao banheiro toda hora", "Normal"] },
    { type: 'choice', q: "Teve algum sangramento leve (spotting) ou cólica leve recentemente?", options: ["Senti cólica leve", "Tive sangramento leve", "Nenhum dos dois"] },
    { type: 'choice', q: "Seu ciclo menstrual antes de engravidar costumava ser regular?", options: ["Sim, muito regular", "Não, era irregular", "Não tenho certeza"] },
    { type: 'choice', q: "Você já começou a tomar Ácido Fólico ou alguma vitamina pré-natal?", options: ["Sim, já estou tomando", "Ainda não, mas vou começar", "Não sabia que precisava"] },
    { type: 'choice', q: "Você costuma consumir bebidas alcoólicas?", options: ["Nunca bebo", "Ocasionalmente", "Sim, mas parei agora"] },
    { type: 'choice', q: "Você fuma ou usa cigarros eletrônicos?", options: ["Não", "Parei recentemente", "Sim"] },
    { type: 'choice', q: "Você já foi diagnosticada com Pressão Alta (Hipertensão)?", options: ["Sim", "Não"] },
    { type: 'choice', q: "Você tem Diabetes ou histórico na família?", options: ["Tenho diabetes", "Histórico na família", "Nenhum"] },
    { type: 'choice', q: "Tem algum problema de tireoide (Hipotireoidismo ou Hipertireoidismo)?", options: ["Sim", "Não"] },
    { type: 'choice', q: "Faz uso de algum medicamento de uso contínuo no momento?", options: ["Sim", "Não"] },
    { type: 'choice', q: "Você tem se sentido muito estressada ou triste ultimamente?", options: ["Sim, bastante", "Às vezes", "Não, estou bem"] },
    { type: 'choice', q: "Você sabe qual é o seu tipo sanguíneo e fator Rh (ex: O+, A-)?", options: ["Sim, eu sei", "Não tenho certeza", "Vou fazer o exame"] },
    { type: 'choice', q: "Você costuma praticar exercícios físicos (como caminhada, academia)?", options: ["Sim, frequentemente", "Às vezes", "Sou sedentária"] },
    { type: 'choice', q: "Há casos de síndromes genéticas ou malformações na família (sua ou do pai do bebê)?", options: ["Sim", "Não", "Não sei"] },
    { type: 'choice', q: "Suas vacinas estão em dia (especialmente Rubéola e Tétano)?", options: ["Sim, tudo em dia", "Não", "Preciso checar a carteirinha"] },
    { type: 'choice', q: "Você trabalha com algum tipo de química forte, radiação ou pegando peso extremo?", options: ["Sim", "Não"] },
    { type: 'choice', q: "Tem alguma restrição alimentar ou dieta específica (ex: vegetariana, intolerância a glúten)?", options: ["Sim", "Não"] },
    { type: 'form', q: "Para finalizarmos e ativarmos o seu painel, informe seus dados:" }
];

let currentQuestionIndex = 0;
const surveyAnswers = []; 

function startSurvey() {
    currentQuestionIndex = 0;
    renderQuestion();
}

function renderQuestion() {
    const box = document.getElementById('questionBox');
    const qData = surveyQuestions[currentQuestionIndex];
    
    // Atualiza Progresso
    document.getElementById('surveyStepText').textContent = `${currentQuestionIndex + 1} / ${surveyQuestions.length}`;
    document.getElementById('surveyProgress').style.width = `${((currentQuestionIndex + 1) / surveyQuestions.length) * 100}%`;
    document.getElementById('surveyBackBtn').style.visibility = currentQuestionIndex > 0 ? 'visible' : 'hidden';

    let html = `<h2>${qData.q}</h2>`;

    if (qData.type === 'choice') {
        html += `<div class="options-list">`;
        qData.options.forEach((opt) => {
            html += `<button class="option-btn" onclick="nextQuestion('${opt}')">${opt}</button>`;
        });
        html += `</div>`;
    } else if (qData.type === 'form') {
        html += `
            <div style="margin-top: 20px;">
                <label style="display:block; font-weight:bold; margin-bottom:8px;">Como gostaria de ser chamada?</label>
                <input type="text" id="userName" placeholder="Seu nome" style="width:100%; padding:15px; border-radius:12px; border:2px solid var(--border-light); outline:none; font-size:1.1rem; margin-bottom: 20px;" required>
            </div>
            <div>
                <label style="display:block; font-weight:bold; margin-bottom:8px;">Data da última menstruação (DUM):</label>
                <input type="date" id="userDum" style="width:100%; padding:15px; border-radius:12px; border:2px solid var(--border-light); outline:none; font-size:1.1rem; margin-bottom: 20px;" required>
            </div>
            <button class="primary-btn" onclick="finishOnboarding()">Criar Meu Painel 🚀</button>
        `;
    }

    box.innerHTML = html;
}

function nextQuestion(answer) {
    surveyAnswers[currentQuestionIndex] = answer;
    if (currentQuestionIndex < surveyQuestions.length - 1) {
        currentQuestionIndex++;
        renderQuestion();
    }
}

function prevQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        renderQuestion();
    }
}

function finishOnboarding() {
    const nameInput = document.getElementById('userName').value;
    const dumInput = document.getElementById('userDum').value;

    if(!nameInput || !dumInput) {
        alert("Por favor, preencha o nome e a data para continuarmos!");
        return;
    }

    localStorage.setItem('izabellyFlo_name', nameInput);
    localStorage.setItem('izabellyFlo_dum', dumInput);

    startDashboard();
}

function startDashboard() {
    const name = localStorage.getItem('izabellyFlo_name') || 'Mamãe';
    const dumValue = localStorage.getItem('izabellyFlo_dum');
    
    document.getElementById('displayUserName').textContent = name;
    
    if (!dumValue) return;

    // Calcular DPP
    const [year, month, day] = dumValue.split('-');
    const dumDate = new Date(year, month - 1, day);
    
    const dppDate = new Date(dumDate.getTime());
    dppDate.setDate(dppDate.getDate() + 280); // 40 Semanas
    document.getElementById('dashboardDpp').textContent = dppDate.toLocaleDateString('pt-BR');

    // Calcular SEMANA ATUAL automaticamente
    const todayDate = new Date();
    const diffTime = Math.abs(todayDate - dumDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    // Converter dias para semanas
    let calculatedWeek = Math.floor(diffDays / 7);
    
    // Limitar entre 4 e 40
    if (calculatedWeek < 4) calculatedWeek = 4;
    if (calculatedWeek > 40) calculatedWeek = 40;

    currentRealWeek = calculatedWeek;
    viewingWeek = currentRealWeek;

    updateDashboardUI(viewingWeek);
    showScreen('screen-dashboard');
}

// ==========================================
// ATUALIZAÇÃO DO CÍRCULO E INTERFACE
// ==========================================
const availableWeeks = Object.keys(weeksData).map(Number).sort((a,b)=>a-b);

function updateDashboardUI(weekNumber) {
    const data = weeksData[weekNumber];
    if (!data) return;

    const weekDisplay = document.getElementById('weekDisplay');
    const babySize = document.getElementById('babySize');
    const weekTitle = document.getElementById('weekTitle');
    const babyDescription = document.getElementById('babyDescription');
    const babyImage = document.getElementById('babyImage');
    const circleProgress = document.querySelector('.circle-progress');

    // Animação fade
    babyImage.style.opacity = 0;
    
    setTimeout(() => {
        weekDisplay.textContent = weekNumber;
        babySize.textContent = `Tamanho: ${data.size}`;
        weekTitle.textContent = data.title;
        babyDescription.textContent = data.description;
        
        const babyImage = document.getElementById('babyImage');
        if(babyImage) {
            babyImage.src = data.image;
        }
        
        // Progressão do Círculo
        const percentage = Math.min((weekNumber / 40) * 100, 100);
        circleProgress.style.background = `conic-gradient(var(--flo-coral) 0%, var(--flo-coral) ${percentage}%, var(--border-light) ${percentage}%)`;
        babyImage.style.opacity = 1;

        // Se ela estiver visualizando outra semana, mudamos o rótulo
        const label = document.querySelector('.week-label');
        if (weekNumber === currentRealWeek) {
            label.textContent = "Semana Atual";
            label.style.color = "var(--text-light)";
        } else {
            label.textContent = "Visualizando Semana";
            label.style.color = "var(--flo-coral)";
        }

    }, 200);
}

// Botões de navegação manuais (para visualizar o futuro ou passado)
document.getElementById('prevWeek').addEventListener('click', () => {
    let index = availableWeeks.indexOf(viewingWeek);
    if (index > 0) {
        viewingWeek = availableWeeks[index - 1];
        updateDashboardUI(viewingWeek);
    }
});

document.getElementById('nextWeek').addEventListener('click', () => {
    let index = availableWeeks.indexOf(viewingWeek);
    if (index < availableWeeks.length - 1) {
        viewingWeek = availableWeeks[index + 1];
        updateDashboardUI(viewingWeek);
    }
});

// Botão "Hoje" - Volta para a semana real calculada
document.getElementById('todayWeek').addEventListener('click', () => {
    viewingWeek = currentRealWeek;
    updateDashboardUI(viewingWeek);
});


// ==========================================
// REGISTRO DE SINTOMAS
// ==========================================
const symptomItems = document.querySelectorAll('.symptom-item');
const saveBtn = document.getElementById('saveSymptomsBtn');
const saveMessage = document.getElementById('saveMessage');

symptomItems.forEach(item => {
    item.addEventListener('click', () => {
        item.classList.toggle('active');
    });
});

saveBtn.addEventListener('click', () => {
    saveBtn.classList.add('hidden');
    saveMessage.classList.remove('hidden');
    
    setTimeout(() => {
        saveMessage.classList.add('hidden');
        saveBtn.classList.remove('hidden');
        symptomItems.forEach(item => item.classList.remove('active'));
    }, 3000);
});

// ==========================================
// EFEITO HOLOGRÁFICO 3D (TILT) E ZOOM
// ==========================================
const babyImageWrapper = document.getElementById('babyImageWrapper');
const zoomOverlay = document.getElementById('zoomOverlay');
let isZoomed = false;

if(babyImageWrapper) {
    babyImageWrapper.addEventListener('mousemove', (e) => {
        if(isZoomed) return;
        const rect = babyImageWrapper.getBoundingClientRect();
        const x = e.clientX - rect.left; 
        const y = e.clientY - rect.top;  

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -20; 
        const rotateY = ((x - centerX) / centerX) * 20;  

        const babyImageElem = document.getElementById('babyImage');
        if(babyImageElem) {
            babyImageElem.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
        }
    });

    babyImageWrapper.addEventListener('mouseleave', () => {
        if(isZoomed) return;
        const babyImageElem = document.getElementById('babyImage');
        if(babyImageElem) {
            babyImageElem.style.transform = `rotateX(0deg) rotateY(0deg) scale(1)`;
        }
    });

    babyImageWrapper.addEventListener('click', toggleZoom);
}

if(zoomOverlay) {
    zoomOverlay.addEventListener('mousemove', (e) => {
        if (!isZoomed) return;
        const rect = zoomOverlay.getBoundingClientRect();
        const x = e.clientX - rect.left; 
        const y = e.clientY - rect.top;  

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -15; 
        const rotateY = ((x - centerX) / centerX) * 15;  

        const zoomPopup = document.getElementById('zoomImagePopup');
        if(zoomPopup) {
            zoomPopup.style.transform = `scale(1) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        }
    });

    zoomOverlay.addEventListener('mouseleave', () => {
        if (!isZoomed) return;
        const zoomPopup = document.getElementById('zoomImagePopup');
        if(zoomPopup) {
            zoomPopup.style.transform = `scale(1) rotateX(0deg) rotateY(0deg)`;
        }
    });

    zoomOverlay.addEventListener('click', toggleZoom);
}

function toggleZoom() {
    isZoomed = !isZoomed;
    const babyImageElem = document.getElementById('babyImage');
    const zoomPopup = document.getElementById('zoomImagePopup');
    
    if (isZoomed) {
        if(babyImageElem && zoomPopup) {
            zoomPopup.src = babyImageElem.src; 
        }
        if(zoomOverlay) zoomOverlay.classList.add('show');
    } else {
        if(zoomOverlay) zoomOverlay.classList.remove('show');
    }
}
