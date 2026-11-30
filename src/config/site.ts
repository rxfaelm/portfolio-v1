// CONFIGURAÇÃO CENTRAL: edite apenas este arquivo para personalizar o portfólio.
export const SITE = {
  name: 'Rafael Melo',
  role: 'Desenvolvedor web freelancer',
  // Formato internacional, sem espaços ou símbolos. Ex.: 5563999999999 (55 + DDD + número)
  whatsapp: '5563992721906',
  whatsappMessage: 'Olá! Conheci seu portfólio e tenho interesse em desenvolver um site para meu negócio.',
  social: {
    instagram: '', // ex.: https://instagram.com/seuusuario
    linkedin: '',  // ex.: https://linkedin.com/in/seuusuario
    github: '',    // ex.: https://github.com/seuusuario
  },
}

export const whatsappLink = (message: string = SITE.whatsappMessage) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`
