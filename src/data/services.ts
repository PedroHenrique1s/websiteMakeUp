export type Service = {
  id: string
  number: string
  name: string
  kicker: string
  description: string
  includes: string[]
  occasion: string
  /** Opcional — ex.: "cerca de 1h". Exibido apenas se preenchido. */
  duration?: string
  image: string
  alt: string
}

export const services: Service[] = [
  {
    id: 'express',
    number: '01',
    name: 'Make Express',
    kicker: 'Leve & delicada',
    description:
      'Uma produção prática, que realça o que você tem de mais bonito: pele impecável e olhar suave, pronta em pouco tempo.',
    includes: ['Pele blindada', 'Olhos simples', 'Sem cílios postiços'],
    occasion: 'Para quem busca uma produção prática, leve e delicada.',
    image: '/images/make-express.jpg',
    alt: 'Cliente com pele luminosa, blush rosado e olhar delineado suave — Make Express',
  },
  {
    id: 'social',
    number: '02',
    name: 'Make Social',
    kicker: 'Elegante & sofisticada',
    description:
      'Pele de longa duração e olhos esfumados no ponto certo — com ou sem brilho, você escolhe. Elegância do primeiro ao último momento.',
    includes: [
      'Pele com alta durabilidade',
      'Olhos esfumados, com ou sem brilho',
      'Cílios postiços inclusos',
    ],
    occasion: 'Eventos e ocasiões de dia, ou que pedem uma produção elegante e sofisticada.',
    image: '/images/make-social.jpg',
    alt: 'Cliente com delineado gráfico, pele iluminada e lábios nude — Make Social',
  },
  {
    id: 'glam',
    number: '03',
    name: 'Make Glam',
    kicker: 'Marcante & glamourosa',
    description:
      'Técnicas mais elaboradas para um olhar que marca presença, com pele blindada e acabamento impecável que atravessa a noite.',
    includes: [
      'Pele blindada',
      'Olhos com técnicas elaboradas',
      'Cílios postiços inclusos',
      'Alta durabilidade',
    ],
    occasion: 'Para quem deseja uma produção marcante, glamourosa e com acabamento impecável.',
    image: '/images/make-glam.jpg',
    alt: 'Cliente com olho esfumado intenso, pele dourada e cabelo ondulado — Make Glam',
  },
]
