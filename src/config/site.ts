// CONFIGURAÇÃO CENTRAL: edite apenas este arquivo para personalizar o portfólio.
export const SITE = {
  name: 'Rafael Melo',
  monogram: 'RM',
  role: 'Desenvolvedor web freelancer',
  // Formato internacional, sem espaços ou símbolos. Ex.: 5563999999999 (55 + DDD + número)
  whatsapp: '5563992721906',
  whatsappLabel: '+55 (63) 99272-1906',
  whatsappMessage: 'Olá! Conheci seu portfólio e tenho interesse em desenvolver um site para meu negócio.',
  social: {
    instagram: '', // ex.: https://instagram.com/seuusuario
    linkedin: '',  // ex.: https://linkedin.com/in/seuusuario
    github: 'https://github.com/rxfaelm',
  },
}

export const whatsappLink = (message: string = SITE.whatsappMessage) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`
