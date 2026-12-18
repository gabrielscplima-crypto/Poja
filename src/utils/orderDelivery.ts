import { Order, OrderAccountDelivery } from '../types/store';

function randomDigits(len: number): string {
  let out = '';
  for (let i = 0; i < len; i++) {
    out += Math.floor(Math.random() * 10).toString();
  }
  return out;
}

function generateStrongPassword(): string {
  const upper = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
  const lower = 'abcdefghijkmnopqrstuvwxyz';
  const nums = '23456789';
  const symbols = '!@#$%';
  const pick = (src: string) => src[Math.floor(Math.random() * src.length)];
  return (
    'Bx' +
    pick(upper) +
    pick(lower) +
    pick(nums) +
    pick(nums) +
    pick(symbols) +
    pick(upper) +
    pick(lower) +
    pick(nums)
  );
}

function pickUsernamePrefix(items: Order['items']): string {
  const firstTitle = (items[0]?.title ?? '').toUpperCase();
  if (firstTitle.includes('VOX') || firstTitle.includes('STORM') || firstTitle.includes('TOXINA') || firstTitle.includes('ELÁSTICO') || firstTitle.includes('ZEN')) {
    return 'VoxBlox_';
  }
  if (firstTitle.includes('MM2') || firstTitle.includes('GODLY') || firstTitle.includes('ICEWING')) {
    return 'MM2Vault_';
  }
  if (firstTitle.includes('NOITES') || firstTitle.includes('DIAMANTES')) {
    return 'NoitesGem_';
  }
  if (firstTitle.includes('OVO') || firstTitle.includes('BRAINROT')) {
    return 'EggStory_';
  }
  return 'BloxStory_';
}

export function buildEmailDeliveryMessage(params: {
  orderId: string;
  customerEmail: string;
  customerNick: string;
  items: Order['items'];
  username: string;
  password: string;
}): string {
  const itemsText = params.items
    .map((item) => `• ${item.quantity}x ${item.title}`)
    .join('\n');

  const greetingName =
    params.customerNick && params.customerNick !== params.customerEmail
      ? params.customerNick
      : params.customerEmail.split('@')[0];

  return [
    `Olá, ${greetingName}!`,
    ``,
    `Seu pagamento via PIX foi confirmado pelo administrador da BLOX STORY (Pedido ${params.orderId}).`,
    `Nossa equipe preparou a conta com os itens do seu pedido já coletados no inventário:`,
    ``,
    itemsText,
    ``,
    `=== DADOS DE ACESSO DA CONTA ===`,
    `Usuário: ${params.username}`,
    `Senha: ${params.password}`,
    ``,
    `Dica de segurança: após entrar na conta, recomendamos alterar a senha e vincular um e-mail/PIN de proteção nas configurações.`,
    ``,
    `Qualquer dúvida, fale com nosso suporte online na BLOX STORY!`,
  ].join('\n');
}

export function generateSimulatedAccountDelivery(order: Order): OrderAccountDelivery {
  const prefix = pickUsernamePrefix(order.items);
  const username = `${prefix}${randomDigits(5)}`;
  const password = generateStrongPassword();
  const now = new Date();
  const formattedNow = `${now.toLocaleDateString('pt-BR')} ${now.toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
  })}`;

  const collectedItemsNote = `Conta simulada criada · Itens coletados no jogo (${order.items
    .map((i) => i.title)
    .join(', ')}) · Usuário e senha prontos`;

  const message = buildEmailDeliveryMessage({
    orderId: order.id,
    customerEmail: order.customerEmail,
    customerNick: order.customerNick,
    items: order.items,
    username,
    password,
  });

  return {
    username,
    password,
    message,
    collectedItemsNote,
    generatedAt: formattedNow,
    emailDispatchedAt: formattedNow,
  };
}
