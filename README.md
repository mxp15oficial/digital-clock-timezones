# ⏰ Relógio Digital - Fusos Horários

Um dashboard interativo e moderno que exibe a hora atual em diferentes fusos horários ao redor do mundo.

## 🌟 Características

- **Múltiplos Fusos Horários**: Exibe relógios para 37 fusos horários diferentes
- **Atualização em Tempo Real**: Relógios atualizam a cada segundo
- **Interface Responsiva**: Funciona perfeitamente em desktop, tablet e mobile
- **Busca Inteligente**: Busque por cidade, região ou nome do fuso horário
- **Adicionar/Remover**: Customize quais fusos horários você quer acompanhar
- **Período do Dia**: Mostra se é manhã, tarde, noite ou madrugada
- **Design Moderno**: Interface linda com gradientes e animações suaves
- **Sem Dependências**: Pure HTML, CSS e JavaScript vanilla

## 🚀 Como Usar

### Opção 1: Abrir Diretamente

1. Clone o repositório:
```bash
git clone https://github.com/mxp15oficial/digital-clock-timezones.git
cd digital-clock-timezones
```

2. Abra o arquivo `index.html` no seu navegador:
```bash
# Windows
start index.html

# macOS
open index.html

# Linux
xdg-open index.html
```

### Opção 2: Usar um Servidor Local

```bash
# Com Python 3
python -m http.server 8000

# Com Python 2
python -m SimpleHTTPServer 8000

# Com Node.js (http-server)
npx http-server

# Com PHP
php -S localhost:8000
```

Depois acesse: `http://localhost:8000`

## 📋 Fusos Horários Inclusos

### Americas
- 🇺🇸 Los Angeles (UTC-8)
- 🇺🇸 Denver (UTC-7)
- 🇺🇸 Chicago (UTC-6)
- 🇺🇸 Nova York (UTC-5)
- 🇧🇷 São Paulo (UTC-3)
- 🇧🇷 Manaus (UTC-4)
- 🇦🇷 Buenos Aires (UTC-3)

### Europa
- 🇮🇪 Dublin (UTC+0)
- 🇬🇧 Londres (UTC+0)
- 🇵🇹 Lisboa (UTC+1)
- 🇩🇪 Berlim (UTC+1)
- 🇫🇷 Paris (UTC+1)
- 🇪🇸 Madrid (UTC+1)
- 🇮🇹 Roma (UTC+1)
- 🇦🇹 Viena (UTC+1)
- 🇳🇱 Amsterdã (UTC+1)
- 🇨🇿 Praga (UTC+1)
- 🇵🇱 Varsóvia (UTC+1)
- 🇬🇷 Atenas (UTC+2)
- 🇹🇷 Istambul (UTC+2)
- 🇷🇺 Moscou (UTC+3)

### Ásia
- 🇦🇪 Dubai (UTC+3)
- 🇮🇳 Índia (UTC+5:30)
- 🇹🇭 Bangkok (UTC+7)
- 🇭🇰 Hong Kong (UTC+8)
- 🇸🇬 Singapura (UTC+8)
- 🇨🇳 Xangai (UTC+8)
- 🇹🇼 Taipei (UTC+8)
- 🇯🇵 Tóquio (UTC+9)
- 🇰🇷 Seul (UTC+9)

### Oceania
- 🇦🇺 Sydney (UTC+10)
- 🇦🇺 Melbourne (UTC+10)
- 🇫🇯 Fiji (UTC+12)
- 🇳🇿 Auckland (UTC+12)

## 🎮 Como Usar a Interface

### Adicionar um Fuso Horário

1. **Usando o Select:**
   - Clique no dropdown "Selecione um fuso horário"
   - Escolha a cidade ou fuso que deseja
   - Clique em "+ Adicionar"

2. **Usando a Busca:**
   - Digite o nome da cidade no campo de busca (ex: "São Paulo", "Tóquio")
   - O dropdown será filtrado automaticamente
   - Selecione a opção desejada

### Remover um Fuso Horário

- Clique no botão "✕" no canto superior direito do cartão do relógio

### Resetar para Padrão

- Clique no botão "🔄 Resetar" para voltar aos 3 fusos padrão:
  - São Paulo 🇧🇷
  - Londres 🇬🇧
  - Tóquio 🇯🇵

## 💻 Estrutura do Projeto

```
digital-clock-timezones/
├── index.html          # Estrutura HTML
├── styles.css          # Estilos e animações
├── timezones.js        # Dados de fusos horários
├── clock.js            # Lógica do relógio
└── README.md           # Esta documentação
```

### index.html
- Estrutura básica da página
- Formulário de controle
- Container para os relógios

### styles.css
- Design responsivo com CSS Grid
- Gradientes e animações suaves
- Temas de cores modernas
- Suporte mobile-first

### timezones.js
- Array com 37 fusos horários
- Informações: nome, timezone, offset, região
- Função de busca
- Função para obter dados de fuso

### clock.js
- Lógica principal da aplicação
- Gerenciamento de estado
- Atualização em tempo real
- Event listeners

## 🎨 Temas e Cores

- **Gradiente Principal**: Purple (#667eea) → Pink (#764ba2)
- **Fundo**: Gradiente roxo
- **Cartões**: Branco com borda colorida no topo
- **Texto**: Cinza (#333) em fundos claros, branco em fundos escuros
- **Botões**: Interativos com hover effects

## 📱 Responsividade

- **Desktop**: Grid de 3 colunas
- **Tablet**: Grid de 2 colunas
- **Mobile**: Grid de 1 coluna (full width)

## ⚡ Performance

- Sem bibliotecas externas
- Apenas 3 arquivos JavaScript
- CSS otimizado
- Atualização eficiente com setInterval
- Carregamento rápido

## 🔧 Tecnologias

- **HTML5**: Semântica e estrutura
- **CSS3**: Flexbox, Grid, Gradientes, Animações
- **JavaScript ES6**: Arrow functions, Template literals
- **Intl API**: Para formatação de datas/horas por fuso

## 🐛 Troubleshooting

### Os relógios não estão atualizando?
- Verifique se JavaScript está habilitado
- Recarregue a página (Ctrl+R ou Cmd+R)

### O horário está incorreto?
- Verifique a hora e fuso do seu computador
- A API Intl.DateTimeFormat usa a hora do sistema

### Layout está quebrado no mobile?
- Zoom out (Ctrl+- ou Cmd+-)
- Verifique se o viewport está configurado corretamente

## 📝 Adicionar Novos Fusos Horários

Para adicionar um novo fuso horário, edite o arquivo `timezones.js`:

```javascript
{
    name: 'Nome do Fuso (UTC+X)',
    timezone: 'Region/City', // Valor válido de Intl
    offset: X,              // Offset em horas
    region: 'Continente',
    city: 'Nome da Cidade'  // Opcional
}
```

## 🤝 Contribuições

Contribuições são bem-vindas! Sinta-se livre para:
- Reportar bugs
- Sugerir novas features
- Melhorar o design
- Adicionar mais fusos horários

## 📄 Licença

Este projeto está sob licença MIT. Sinta-se livre para usar, modificar e distribuir.

## 👨‍💻 Autor

Desenvolvido com ❤️ por [@mxp15oficial](https://github.com/mxp15oficial)

## 🌐 Teste Online

Você pode testar o relógio em: [GitHub Pages](https://mxp15oficial.github.io/digital-clock-timezones/)

---

**Aproveite e nunca mais se perca com os fusos horários! 🌍⏰**