// Configuración de Tailwind compartida por todas las páginas.
// Se carga justo después del CDN de Tailwind: <script src="js/tailwind.config.js"></script>
// Valores sacados de la guía de estilos "Quedada" (tokens.json).

export default {
  theme: {
    extend: {
      colors: {
        fondo: '#14121C',
        superficie: '#1E1B29',
        'superficie-alta': '#2A2638',
        linea: '#4A4460',
        texto: '#F4F1EA',
        'texto-suave': '#A8A2B8',
        lima: '#C6F432',
        coral: '#FF6B4A',
        cielo: '#5CC8FF',
        peligro: '#FF5C7A',
        'sobre-color': '#14121C',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        sans: ['Rubik', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        display: ['56px', { lineHeight: '56px', fontWeight: '800' }],
        'titulo-1': ['32px', { lineHeight: '38px', fontWeight: '700' }],
        'titulo-2': ['22px', { lineHeight: '28px', fontWeight: '700' }],
        cuerpo: ['16px', { lineHeight: '24px' }],
        'cuerpo-sm': ['14px', { lineHeight: '20px' }],
        etiqueta: ['12px', { lineHeight: '16px', fontWeight: '600', letterSpacing: '0.08em' }],
        'codigo-sala': ['28px', { lineHeight: '36px', fontWeight: '700', letterSpacing: '0.2em' }],
      },
      // La escala de 8px de la guía coincide con la de Tailwind:
      // space-2 = 8px, space-4 = 16px, space-6 = 24px, space-8 = 32px
      borderRadius: {
        sm: '6px',
        md: '14px',
        pill: '999px',
      },
      keyframes: {
        pop: { '0%': { transform: 'scale(.95)', opacity: '0' }, '100%': { transform: 'scale(1)', opacity: '1' } },
      },
      animation: {
        pop: 'pop 180ms cubic-bezier(.34,1.56,.64,1)',
      },
    },
  },
  plugins: [
    // Componentes que se repiten en todas las pantallas
    function ({ addBase, addComponents, theme }) {
      // Que el atributo hidden gane siempre a clases como .flex o .alerta
      addBase({ '[hidden]': { display: 'none !important' } });

      const foco = {
        outline: 'none',
        boxShadow: `0 0 0 2px ${theme('colors.fondo')}, 0 0 0 4px ${theme('colors.lima')}`,
      };
      addComponents({
        // Botón principal: uno por pantalla
        '.btn-primario': {
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
          padding: '14px 16px', borderRadius: theme('borderRadius.md'),
          backgroundColor: theme('colors.lima'), color: theme('colors.sobre-color'),
          fontWeight: '600', transition: 'transform 150ms, filter 150ms',
          '&:hover': { filter: 'brightness(1.08)' },
          '&:active': { transform: 'scale(.97)' },
          '&:focus-visible': foco,
          '&:disabled': { opacity: '.4', cursor: 'not-allowed', transform: 'none', filter: 'none' },
        },
        '.btn-secundario': {
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
          padding: '12px 16px', borderRadius: theme('borderRadius.md'),
          backgroundColor: theme('colors.superficie-alta'), color: theme('colors.texto'),
          border: `1px solid ${theme('colors.texto-suave')}`, fontWeight: '600',
          transition: 'background-color 150ms, transform 150ms',
          '&:hover': { backgroundColor: theme('colors.linea') },
          '&:active': { transform: 'scale(.97)' },
          '&:focus-visible': foco,
          '&:disabled': { opacity: '.4', cursor: 'not-allowed' },
        },
        // Peligro: texto sin fondo y siempre con icono
        '.btn-peligro': {
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
          padding: '12px 16px', borderRadius: theme('borderRadius.md'),
          color: theme('colors.peligro'), fontWeight: '600', transition: 'background-color 150ms',
          '&:hover': { backgroundColor: 'rgba(255,92,122,.1)' },
          '&:focus-visible': foco,
        },
        // Botón de confirmación dentro del modal de peligro
        '.btn-peligro-lleno': {
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
          padding: '12px 16px', borderRadius: theme('borderRadius.md'),
          backgroundColor: theme('colors.peligro'), color: theme('colors.sobre-color'), fontWeight: '600',
          '&:focus-visible': foco,
        },
        // Botón cuadrado solo con icono
        '.btn-icono': {
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          width: '40px', height: '40px', flexShrink: '0', borderRadius: theme('borderRadius.md'),
          color: theme('colors.texto'), transition: 'background-color 150ms',
          '&:hover': { backgroundColor: theme('colors.superficie-alta') },
          '&:focus-visible': foco,
        },
        // Inputs y selects
        '.campo': {
          width: '100%', padding: '12px 16px', borderRadius: theme('borderRadius.sm'),
          backgroundColor: theme('colors.superficie-alta'), color: theme('colors.texto'),
          border: `1px solid ${theme('colors.texto-suave')}`,
          '&::placeholder': { color: theme('colors.texto-suave') },
          '&:focus': { outline: 'none', borderColor: theme('colors.lima'), boxShadow: `0 0 0 1px ${theme('colors.lima')}` },
          '&[aria-invalid="true"]': { borderColor: theme('colors.peligro') },
        },
        '.etiqueta': {
          fontSize: '12px', lineHeight: '16px', fontWeight: '600', letterSpacing: '0.08em',
          textTransform: 'uppercase', color: theme('colors.texto-suave'),
        },
        // Avatar redondo con iniciales
        '.avatar': {
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: '0',
          width: '40px', height: '40px', borderRadius: theme('borderRadius.pill'),
          fontWeight: '600', fontSize: '14px', color: theme('colors.sobre-color'),
        },
        // Mensajes de estado (errores, éxito, info)
        '.alerta': {
          display: 'flex', alignItems: 'flex-start', gap: '8px', padding: '12px 16px',
          borderRadius: theme('borderRadius.md'), border: '1px solid', fontSize: '14px', lineHeight: '20px',
          backgroundColor: theme('colors.superficie'),
        },
        '.alerta-error': { borderColor: theme('colors.peligro'), color: theme('colors.peligro') },
        '.alerta-ok': { borderColor: theme('colors.lima'), color: theme('colors.lima') },
        '.alerta-info': { borderColor: theme('colors.cielo'), color: theme('colors.cielo') },
      });
    },
  ],
};
