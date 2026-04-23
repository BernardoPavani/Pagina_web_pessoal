// Opções de configuração do Darkmode.js
const options = {
  bottom: '32px', // Posição do topo ou da base
  right: '32px', // Posição da esquerda ou direita
  left: 'unset', // 'unset' para não usar
  time: '0.3s', // Duração da transição 
  mixColor: '#fff', // Cor de fundo no modo escuro
  backgroundColor: '#fff',  // Cor de fundo padrão
  buttonColorDark: '#100f2c',  // Cor do botão no modo escuro
  buttonColorLight: '#fff', // Cor do botão no modo claro
  saveInCookies: false, // Se true, lembra a escolha do usuário
  label: '🌓', // Ícone do botão
  autoMatchOsTheme: true // Aplica o tema do sistema operacional automaticamente
};

// Inicializa a biblioteca
const darkmode = new Darkmode(options);
darkmode.showWidget();