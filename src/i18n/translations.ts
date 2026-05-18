export const translations = {
  pt: {
    appTitle:          "ROLETA",
    appSubtitle:       "Gire e ganhe prêmios",
    labelName:         "Nome",
    placeholderName:   "Seu nome completo",
    labelPhone:        "Telefone",
    placeholderPhone:  "+55 11 99999-9999",
    btnStart:          "COMEÇAR",
    welcome:           "Bem-vindo,",
    btnSpin:           "GIRAR",
    btnSpinning:       "GIRANDO...",
    congrats:          "Parabéns!",
    prizeWon:          "você ganhou este prêmio",
    btnContinue:       "CONTINUAR",
  },
  es: {
    appTitle:          "RULETA",
    appSubtitle:       "Gira y gana premios",
    labelName:         "Nombre",
    placeholderName:   "Tu nombre completo",
    labelPhone:        "Teléfono",
    placeholderPhone:  "+1 234 567 890",
    btnStart:          "COMENZAR",
    welcome:           "Bienvenido,",
    btnSpin:           "GIRAR",
    btnSpinning:       "GIRANDO...",
    congrats:          "¡Felicidades!",
    prizeWon:          "has ganado este premio",
    btnContinue:       "CONTINUAR",
  },
} as const;

export type Lang = keyof typeof translations;
export type T    = typeof translations.pt;
