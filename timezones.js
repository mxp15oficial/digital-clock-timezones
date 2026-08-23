// Lista completa de fusos horários
const TIMEZONES = [
    // Fusos horários UTC-12 a UTC+14
    { name: 'Linha Internacional de Data (UTC-12)', timezone: 'Etc/GMT+12', offset: -12, region: 'Oceania' },
    { name: 'Bering (UTC-11)', timezone: 'America/Adak', offset: -11, region: 'América do Norte' },
    { name: 'Alasca (UTC-10)', timezone: 'America/Anchorage', offset: -10, region: 'América do Norte' },
    { name: 'Pacífico Padrão (UTC-8)', timezone: 'America/Los_Angeles', offset: -8, region: 'América do Norte', city: 'Los Angeles' },
    { name: 'Montanha Padrão (UTC-7)', timezone: 'America/Denver', offset: -7, region: 'América do Norte', city: 'Denver' },
    { name: 'Hora Central Padrão (UTC-6)', timezone: 'America/Chicago', offset: -6, region: 'América do Norte', city: 'Chicago' },
    { name: 'Hora Oriental Padrão (UTC-5)', timezone: 'America/New_York', offset: -5, region: 'América do Norte', city: 'Nova York' },
    { name: 'Brasil - Brasília (UTC-3)', timezone: 'America/Sao_Paulo', offset: -3, region: 'América do Sul', city: 'São Paulo' },
    { name: 'Brasil - Manaus (UTC-4)', timezone: 'America/Manaus', offset: -4, region: 'América do Sul', city: 'Manaus' },
    { name: 'Atlântico (UTC-3)', timezone: 'America/Argentina/Buenos_Aires', offset: -3, region: 'América do Sul', city: 'Buenos Aires' },
    { name: 'Açores (UTC-1)', timezone: 'Atlantic/Azores', offset: -1, region: 'Atlântico' },
    { name: 'Greenwich/UTC (UTC+0)', timezone: 'UTC', offset: 0, region: 'Universal' },
    { name: 'Hora de Dublin (UTC+0)', timezone: 'Europe/Dublin', offset: 0, region: 'Europa', city: 'Dublin' },
    { name: 'Hora de Londres (UTC+0)', timezone: 'Europe/London', offset: 0, region: 'Europa', city: 'Londres' },
    { name: 'Hora da Europa Ocidental (UTC+1)', timezone: 'Europe/Lisbon', offset: 1, region: 'Europa', city: 'Lisboa' },
    { name: 'Hora Central Europeia (UTC+1)', timezone: 'Europe/Berlin', offset: 1, region: 'Europa', city: 'Berlim' },
    { name: 'Hora da Europa Ocidental (UTC+1)', timezone: 'Europe/Paris', offset: 1, region: 'Europa', city: 'Paris' },
    { name: 'Hora da Europa Ocidental (UTC+1)', timezone: 'Europe/Madrid', offset: 1, region: 'Europa', city: 'Madrid' },
    { name: 'Hora Central Europeia (UTC+1)', timezone: 'Europe/Rome', offset: 1, region: 'Europa', city: 'Roma' },
    { name: 'Hora Central Europeia (UTC+1)', timezone: 'Europe/Vienna', offset: 1, region: 'Europa', city: 'Viena' },
    { name: 'Hora Central Europeia (UTC+1)', timezone: 'Europe/Amsterdam', offset: 1, region: 'Europa', city: 'Amsterdã' },
    { name: 'Hora Central Europeia (UTC+1)', timezone: 'Europe/Prague', offset: 1, region: 'Europa', city: 'Praga' },
    { name: 'Hora Central Europeia (UTC+1)', timezone: 'Europe/Warsaw', offset: 1, region: 'Europa', city: 'Varsóvia' },
    { name: 'Hora do Leste Europeu (UTC+2)', timezone: 'Europe/Istanbul', offset: 2, region: 'Europa/Ásia', city: 'Istambul' },
    { name: 'Hora do Leste Europeu (UTC+2)', timezone: 'Europe/Athens', offset: 2, region: 'Europa', city: 'Atenas' },
    { name: 'Hora do Leste Europeu (UTC+2)', timezone: 'Europe/Moscow', offset: 3, region: 'Europa', city: 'Moscou' },
    { name: 'Hora do Golfo (UTC+3)', timezone: 'Asia/Dubai', offset: 3, region: 'Ásia', city: 'Dubai' },
    { name: 'Índia Padrão (UTC+5:30)', timezone: 'Asia/Kolkata', offset: 5.5, region: 'Ásia', city: 'Índia' },
    { name: 'Tailândia (UTC+7)', timezone: 'Asia/Bangkok', offset: 7, region: 'Ásia', city: 'Bangkok' },
    { name: 'Hong Kong (UTC+8)', timezone: 'Asia/Hong_Kong', offset: 8, region: 'Ásia', city: 'Hong Kong' },
    { name: 'Singapura (UTC+8)', timezone: 'Asia/Singapore', offset: 8, region: 'Ásia', city: 'Singapura' },
    { name: 'China Padrão (UTC+8)', timezone: 'Asia/Shanghai', offset: 8, region: 'Ásia', city: 'Xangai' },
    { name: 'Taipei (UTC+8)', timezone: 'Asia/Taipei', offset: 8, region: 'Ásia', city: 'Taipei' },
    { name: 'Tóquio (UTC+9)', timezone: 'Asia/Tokyo', offset: 9, region: 'Ásia', city: 'Tóquio' },
    { name: 'Seul (UTC+9)', timezone: 'Asia/Seoul', offset: 9, region: 'Ásia', city: 'Seul' },
    { name: 'Sydney (UTC+10)', timezone: 'Australia/Sydney', offset: 10, region: 'Oceania', city: 'Sydney' },
    { name: 'Melbourne (UTC+10)', timezone: 'Australia/Melbourne', offset: 10, region: 'Oceania', city: 'Melbourne' },
    { name: 'Fiji (UTC+12)', timezone: 'Pacific/Fiji', offset: 12, region: 'Oceania', city: 'Fiji' },
    { name: 'Nova Zelândia (UTC+12)', timezone: 'Pacific/Auckland', offset: 12, region: 'Oceania', city: 'Auckland' }
];

// Função para buscar fusos por termo
function searchTimezones(term) {
    const search = term.toLowerCase();
    return TIMEZONES.filter(tz =>
        tz.name.toLowerCase().includes(search) ||
        tz.timezone.toLowerCase().includes(search) ||
        (tz.city && tz.city.toLowerCase().includes(search)) ||
        tz.region.toLowerCase().includes(search)
    );
}

// Função para obter fuso por timezone
function getTimezoneByName(name) {
    return TIMEZONES.find(tz => tz.timezone === name);
}