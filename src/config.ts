/**
 * Configuração central — edite aqui.
 * WHATSAPP_NUMBER: apenas dígitos, com DDI + DDD (ex.: 5511987654321).
 */
export const WHATSAPP_NUMBER = '5517992204393'

export const INSTAGRAM_URL = 'https://instagram.com/isabellybianchimakeup'
export const INSTAGRAM_HANDLE = '@isabellybianchimakeup'

export const SERVICE_AREA = 'Atendimento a domicílio'

export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export const messages = {
  general:
    'Olá, Isa! Vim pelo seu site e gostaria de agendar uma maquiagem com atendimento a domicílio. Pode me passar sua disponibilidade?',
  floating:
    'Olá, Isa! Estou vendo seu site e gostaria de tirar algumas dúvidas sobre a maquiagem a domicílio.',
  service: (name: string) =>
    `Olá, Isa! Tenho interesse na *${name}* com atendimento a domicílio. Pode me informar sua disponibilidade e os detalhes para a minha data?`,
}
