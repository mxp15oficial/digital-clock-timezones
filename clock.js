// Estado do aplicativo
let activeClocks = [];

// Fusos padrão ao carregar
const DEFAULT_TIMEZONES = [
    'America/Sao_Paulo',  // São Paulo
    'Europe/London',      // Londres
    'Asia/Tokyo'          // Tóquio
];

// Elementos do DOM
const clocksGrid = document.getElementById('clocksGrid');
const addBtn = document.getElementById('addBtn');
const resetBtn = document.getElementById('resetBtn');
const timezoneSelect = document.getElementById('timezoneSelect');
const searchInput = document.getElementById('searchInput');

// Inicializar aplicação
function init() {
    populateTimezoneSelect();
    loadDefaultClocks();
    updateAllClocks();
    setInterval(updateAllClocks, 1000);
}

// Preencher select de fusos horários
function populateTimezoneSelect() {
    const select = timezoneSelect;
    select.innerHTML = '<option value="">Selecione um fuso horário</option>';
    
    TIMEZONES.forEach(tz => {
        const option = document.createElement('option');
        option.value = tz.timezone;
        option.textContent = `${tz.name} (${tz.city || tz.region})`;
        select.appendChild(option);
    });
}

// Carregar fusos padrão
function loadDefaultClocks() {
    activeClocks = DEFAULT_TIMEZONES.map(tz => getTimezoneByName(tz));
    renderClocks();
}

// Renderizar todos os relógios
function renderClocks() {
    clocksGrid.innerHTML = '';
    
    if (activeClocks.length === 0) {
        const emptyCard = document.createElement('div');
        emptyCard.className = 'clock-card empty';
        emptyCard.innerHTML = '<p>📍 Nenhum relógio adicionado. Selecione um fuso horário para começar!</p>';
        clocksGrid.appendChild(emptyCard);
        return;
    }
    
    activeClocks.forEach((tzData, index) => {
        const card = createClockCard(tzData, index);
        clocksGrid.appendChild(card);
    });
}

// Criar cartão de relógio
function createClockCard(tzData, index) {
    const card = document.createElement('div');
    card.className = 'clock-card';
    card.id = `clock-${index}`;
    
    const cityName = tzData.city || tzData.name.split('(')[0].trim();
    const region = tzData.region;
    
    card.innerHTML = `
        <div class="clock-header">
            <div>
                <div class="city-name">🌍 ${cityName}</div>
                <div class="timezone-info">${region} • ${tzData.timezone}</div>
            </div>
            <button class="remove-btn" onclick="removeClock(${index})">✕</button>
        </div>
        <div class="digital-display">
            <div class="time" id="time-${index}">--:--:--</div>
            <div class="date" id="date-${index}">-- de -- de ----</div>
        </div>
        <div class="clock-info">
            <div class="info-item">
                <div class="info-label">UTC Offset</div>
                <div class="info-value" id="offset-${index}">UTC${tzData.offset >= 0 ? '+' : ''}${tzData.offset}</div>
            </div>
            <div class="info-item">
                <div class="info-label">Período do Dia</div>
                <div class="info-value" id="period-${index}">--</div>
            </div>
        </div>
    `;
    
    return card;
}

// Atualizar todos os relógios
function updateAllClocks() {
    activeClocks.forEach((tzData, index) => {
        updateClock(tzData, index);
    });
}

// Atualizar um relógio específico
function updateClock(tzData, index) {
    try {
        // Usar Intl.DateTimeFormat para obter hora no fuso específico
        const formatter = new Intl.DateTimeFormat('pt-BR', {
            timeZone: tzData.timezone,
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            year: 'numeric',
            month: '2-digit',
            day: '2-digit'
        });
        
        const parts = formatter.formatToParts(new Date());
        const timeObj = {};
        
        parts.forEach(({ type, value }) => {
            timeObj[type] = value;
        });
        
        const time = `${timeObj.hour}:${timeObj.minute}:${timeObj.second}`;
        const date = `${timeObj.day} de ${getMonthName(parseInt(timeObj.month))} de ${timeObj.year}`;
        
        const hour = parseInt(timeObj.hour);
        let period = '🌙 Madrugada';
        if (hour >= 5 && hour < 12) period = '🌅 Manhã';
        else if (hour >= 12 && hour < 18) period = '☀️ Tarde';
        else if (hour >= 18 && hour < 21) period = '🌆 Noite';
        
        // Atualizar elementos
        document.getElementById(`time-${index}`).textContent = time;
        document.getElementById(`date-${index}`).textContent = date;
        document.getElementById(`period-${index}`).textContent = period;
    } catch (error) {
        console.error(`Erro ao atualizar relógio ${index}:`, error);
    }
}

// Obter nome do mês
function getMonthName(month) {
    const months = [
        'janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
        'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'
    ];
    return months[month - 1];
}

// Adicionar relógio
function addClock() {
    const value = timezoneSelect.value;
    if (!value) {
        alert('Por favor, selecione um fuso horário');
        return;
    }
    
    const tzData = getTimezoneByName(value);
    
    // Verificar se já existe
    if (activeClocks.some(tz => tz.timezone === value)) {
        alert('Este fuso horário já foi adicionado!');
        return;
    }
    
    activeClocks.push(tzData);
    timezoneSelect.value = '';
    renderClocks();
}

// Remover relógio
function removeClock(index) {
    activeClocks.splice(index, 1);
    renderClocks();
}

// Resetar para padrão
function resetClocks() {
    activeClocks = [];
    timezoneSelect.value = '';
    searchInput.value = '';
    loadDefaultClocks();
}

// Buscar fusos horários
function handleSearch(e) {
    const term = e.target.value;
    if (!term) {
        populateTimezoneSelect();
        return;
    }
    
    const results = searchTimezones(term);
    const select = timezoneSelect;
    select.innerHTML = '<option value="">Selecione um fuso horário</option>';
    
    results.forEach(tz => {
        const option = document.createElement('option');
        option.value = tz.timezone;
        option.textContent = `${tz.name} (${tz.city || tz.region})`;
        select.appendChild(option);
    });
}

// Event listeners
addBtn.addEventListener('click', addClock);
resetBtn.addEventListener('click', resetClocks);
searchInput.addEventListener('input', handleSearch);
timezoneSelect.addEventListener('change', (e) => {
    if (e.target.value) {
        addClock();
    }
});

// Inicializar quando DOM estiver pronto
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}