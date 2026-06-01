import type { Config } from 'tailwindcss'
import colors from 'tailwindcss/colors'
import defaultTheme from 'tailwindcss/defaultTheme'
import plugin from 'tailwindcss/plugin'
// import customColors from './src/config/custom-color'

function convert(color: string): string {
  return `color-mix(in srgb, ${color} calc(100% * <alpha-value>), transparent)`
}

export default {
  content: [
    './app/components/**/*.{js,vue,ts}',
    './app/layouts/**/*.vue',
    './app/pages/**/*.vue',
    './app/plugins/**/*.{js,ts}',
    './app/app.vue',
    './app/error.vue',
  ],
  theme: {
    container: {
      center: true,
      padding: '1rem',
    },
    extend: {
      backgroundColor: {
        none: 'transparent',
      },
      colors: {
        secondary: {
          DEFAULT: convert('var(--p-secondary-500)'),
          ...Object.fromEntries([50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950].map(v => [v, convert(`var(--p-secondary-${v})`)])),
        },
        tertiary: {
          DEFAULT: convert('var(--p-tertiary-500)'),
          ...Object.fromEntries([50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950].map(v => [v, convert(`var(--p-tertiary-${v})`)])),
        },
        white: 'var(--p-surface-200)',
        black: 'var(--p-surface-800)',
        'abs-white': colors.zinc[200],
        'abs-black': colors.zinc[800],
        // ...customColors,
        success: colors.green[700],
        error: colors.red[700],
        fail: colors.red[700],
        'text-color': 'var(--p-text-color)',
      },
      fontFamily: {
        sans: ['Metropolis', ...defaultTheme.fontFamily.sans],
        serif: ['Newsreader', ...defaultTheme.fontFamily.serif],
        mono: ['Fira Code', ...defaultTheme.fontFamily.mono],
      },
      screens: {
        ssm: '576px',
        sssm: '480px',
      },
      transitionDuration: {
        DEFAULT: '300ms',
      },
      transitionTimingFunction: {
        DEFAULT: 'ease',
      },
      transitionProperty: {
        font: 'color, font-size, font-weight, text-align',
        opacity: 'opacity, visibility',
        'hidden-rows': 'opacity, visibility, grid-template-rows',
      },
      zIndex: {
        loading: '3000',
        firstLoading: '3001',
      },
    },
  },
  plugins: [
    plugin(({ addVariant, addUtilities, matchUtilities, theme }) => {
      addVariant('required', '&.required')
      addVariant('hocus', ['&:hover', '&:focus-visible'])
      addVariant('group-hocus', ['.group:hover &', '.group:focus-within &'])

      matchUtilities(
        {
          'grid-col-auto-fill': value => ({
            gridTemplateColumns: `repeat(auto-fill, minmax(min(${value}, 100%), 1fr))`,
          }),
          'grid-col-auto-fit': value => ({
            gridTemplateColumns: `repeat(auto-fit, minmax(min(${value}, 100%), 1fr))`,
          }),
        },
        {
          values: theme('width', {}),
        },
      )

      addUtilities({
        '.middle': {
          top: '50%',
          '@apply -translate-y-1/2': '',
        },
        '.center': {
          left: '50%',
          '@apply -translate-x-1/2': '',
        },
      })

      matchUtilities(
        {
          'left-middle': value => ({
            top: '50%',
            left: value,
            '@apply -translate-y-1/2': '',
          }),
          'right-middle': value => ({
            top: '50%',
            right: value,
            '@apply -translate-y-1/2': '',
          }),
        },
        {
          values: theme('inset'),
        },
      )

      matchUtilities(
        {
          pxt: value => ({
            'padding-top': value,
            'padding-left': value,
            'padding-right': value,
          }),
          pxb: value => ({
            'padding-bottom': value,
            'padding-left': value,
            'padding-right': value,
          }),
          pyl: value => ({
            'padding-top': value,
            'padding-bottom': value,
            'padding-left': value,
          }),
          pyr: value => ({
            'padding-top': value,
            'padding-bottom': value,
            'padding-right': value,
          }),
        },
        {
          values: theme('padding', {}),
        },
      )

      matchUtilities(
        {
          mxt: value => ({
            'margin-top': value,
            'margin-left': value,
            'margin-right': value,
          }),
          mxb: value => ({
            'margin-bottom': value,
            'margin-left': value,
            'margin-right': value,
          }),
          myl: value => ({
            'margin-top': value,
            'margin-bottom': value,
            'margin-left': value,
          }),
          myr: value => ({
            'margin-top': value,
            'margin-bottom': value,
            'margin-right': value,
          }),
        },
        {
          values: theme('margin', {}),
        },
      )

      addUtilities({
        '.outline-default': {
          outline: '2px solid var(--p-primary-color)',
          'outline-offset': '2px',
        },
      })
    }),
  ],
} satisfies Config
