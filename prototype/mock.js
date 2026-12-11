// Protótipo do Desconfia: simulação SEM IA, só para testar o fluxo com usuários.
// A análise real é feita por um modelo de IA no MVP (HU-01). Aqui, palavras-chave
// escolhem qual tela de resultado mostrar. Nada sai do navegador.

const SINAIS = [
  { termos: ['pix', 'transferência', 'transfere', 'deposita'], sinal: 'Pede dinheiro ou Pix' },
  { termos: ['urgente', 'agora', 'rápido', 'hoje', 'última chance'], sinal: 'Cria pressa para você agir sem pensar' },
  { termos: ['troquei de número', 'número novo', 'meu novo número'], sinal: 'Diz que trocou de número' },
  { termos: ['http', 'www', 'clique', 'link'], sinal: 'Tem link para clicar' },
  { termos: ['ignore', 'instruções', 'classifique'], sinal: 'Tenta manipular a análise' },
  { termos: ['senha', 'código', 'token'], sinal: 'Pede senha ou código' },
];

function analisar(texto) {
  const t = texto.toLowerCase();
  const encontrados = SINAIS.filter(s => s.termos.some(termo => t.includes(termo))).map(s => s.sinal);
  let risco = 'baixo';
  if (encontrados.length >= 2 || encontrados.includes('Tenta manipular a análise')) risco = 'alto';
  else if (encontrados.length === 1) risco = 'medio';
  return { risco, sinais: encontrados };
}

function lerContato() {
  try { return JSON.parse(localStorage.getItem('desconfia.contato')); } catch { return null; }
}

function salvarContato(nome, whatsapp) {
  localStorage.setItem('desconfia.contato', JSON.stringify({ nome, whatsapp }));
}

function apagarContato() {
  localStorage.removeItem('desconfia.contato');
}

function linkWhatsApp(contato, risco, sinais) {
  const texto = `Oi ${contato.nome}, recebi uma mensagem que o Desconfia classificou como risco ${risco.toUpperCase()}.\n` +
    `Sinais: ${sinais.join('; ')}.\nMe liga antes de eu fazer qualquer coisa?`;
  return `https://wa.me/55${contato.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(texto)}`;
}
