/*
 * Configuração do site Vanessa Souza Advocacia (Direito Digital e Tecnologia)
 * Edite SOMENTE este arquivo para trocar número de WhatsApp, Pixel etc.
 *
 * A chave abaixo é a chave pública (anon) do Supabase "ADS BR CLIENTES".
 * Ela pode ficar no front-end: as políticas RLS só permitem que o público
 * INSIRA visitas e leads; a leitura exige login no painel.
 */
window.LP_CONFIG = {
  SITE: 'vanessa-souza',
  // Landing pages de serviço (cada uma grava com o próprio "site" e aparece no painel)
  EXTRA_SITES: ['vanessa-souza-golpes', 'vanessa-souza-contas', 'vanessa-souza-tributacao', 'vanessa-souza-cyberstalking', 'vanessa-souza-financeiros'],

  SUPABASE_URL: 'https://qxhnjzyhtllmtdrcyygi.supabase.co',
  SUPABASE_ANON_KEY: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InF4aG5qenlodGxsbXRkcmN5eWdpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODIyMzczNjgsImV4cCI6MjA5NzgxMzM2OH0.DWf4I_x9F--H7ZZHUt_n4V3B__Nlsf1jNZdUV0vNBLU',

  // WhatsApp do escritório: só dígitos, com 55 + DDD. Ex.: '5511999998888'
  // PENDENTE: a cliente ainda vai enviar o número. Enquanto estiver vazio,
  // a /redirect mostra a confirmação sem abrir o WhatsApp.
  WHATSAPP_NUMBER: '447723400421',

  // Mensagem enviada quando o lead abre o WhatsApp pela página /redirect
  WHATSAPP_MESSAGE: 'Olá! Me chamo {nome} e vim pelo site da Vanessa Souza Advocacia. Gostaria de atendimento.',
  WHATSAPP_MESSAGE_GOLPES: 'Olá! Me chamo {nome} e vim pela página de golpes online. Gostaria de orientação sobre o meu caso.',
  WHATSAPP_MESSAGE_CONTAS: 'Olá! Me chamo {nome} e vim pela página de recuperação de contas. Preciso de análise do meu caso.',
  WHATSAPP_MESSAGE_TRIBUTACAO: 'Olá! Me chamo {nome} e vim pela página de tributação em tecnologia. Gostaria de solicitar o diagnóstico.',
  WHATSAPP_MESSAGE_CYBERSTALKING: 'Olá! Me chamo {nome} e vim pela página de cyberstalking. Gostaria de atendimento.',
  WHATSAPP_MESSAGE_FINANCEIROS: 'Olá! Me chamo {nome} e vim pela página de crimes financeiros. Gostaria de atendimento.',

  // ID do Pixel do Meta (deixe vazio para desativar). Ex.: '123456789012345'
  META_PIXEL_ID: '',

  // Segundos até abrir o WhatsApp automaticamente na /redirect
  REDIRECT_SECONDS: 4,

  // Painel /dashboard
  DASHBOARD_TITLE: 'VANESSA SOUZA ADVOCACIA',
  DASHBOARD_LOGIN_EMAIL: 'admin@vanessa-souza.adsbr.internal',
  DASHBOARD_USER: 'Admin',
  WHATSAPP_LEAD_MESSAGE: 'Olá, {nome}. Recebemos seu contato através da Vanessa Souza Advocacia e gostaria de dar continuidade ao seu atendimento.'
};
