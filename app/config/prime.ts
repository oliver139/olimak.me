import { definePreset } from '@primeuix/themes'
import Aura from '@primeuix/themes/aura'

const themePalette = {
  light: {
    0: '#ffffff',
    50: '{zinc.50}',
    100: '{zinc.100}',
    200: '{zinc.200}',
    300: '{zinc.300}',
    400: '{zinc.400}',
    500: '{zinc.500}',
    600: '{zinc.600}',
    700: '{zinc.700}',
    800: '{zinc.800}',
    900: '{zinc.900}',
    950: '{zinc.950}',
  },
  dark: {
    0: '#000000',
    50: '{zinc.950}',
    100: '{zinc.900}',
    200: '{zinc.800}',
    300: '{zinc.700}',
    400: '{zinc.600}',
    500: '{zinc.500}',
    600: '{zinc.400}',
    700: '{zinc.300}',
    800: '{zinc.200}',
    900: '{zinc.100}',
    950: '{zinc.50}',
  },
}

const myTheme = definePreset(Aura, {
  semantic: {
    colorScheme: {
      light: {
        primary: themePalette.light,
        surface: themePalette.light,
        text: {
          color: '{surface.800}',
          hoverColor: '{surface.700}',
          mutedColor: '{surface.500}',
          hoverMutedColor: '{surface.400}',
        },
        content: {
          border: {
            color: '{surface.700}',
          },
          background: '{surface.200}',
        },
      },
      dark: {
        primary: themePalette.dark,
        surface: themePalette.dark,
        text: {
          color: '{surface.800}',
          hoverColor: '{surface.700}',
          mutedColor: '{surface.500}',
          hoverMutedColor: '{surface.400}',
        },
        content: {
          border: {
            color: '{surface.700}',
          },
          background: '{surface.200}',
        },
      },
      focusRing: {
        width: '2px',
      },
      formField: {
        placeholderColor: '{surface.500}',
      },
    },
  },
  components: {
    button: {
      colorScheme: {
        light: {
          text: {
            primary: {
              color: '{text.color}',
            },
          },
        },
        dark: {
          text: {
            primary: {
              color: '{text.color}',
            },
          },
        },
      },
    },
  },
})

export default {
  options: {
    theme: {
      preset: myTheme,
      options: {
        darkModeSelector: '.dark',
        cssLayer: {
          name: 'primevue',
          order: 'theme, base, primevue, components, utilities',
        },
      },
    },
    pt: {
      message: {
        root: {
          role: 'status',
        // ariaLive: 'polite',
        },
      },
    },
  },
}
