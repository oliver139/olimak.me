export default defineAppConfig({
  ui: {
    colors: {
      primary: 'zinc',
      neutral: 'zinc',
    },
    button: {
      slots: {
        base: 'cursor-pointer rounded-none items-center justify-center',
      },
      variants: {
        variant: {
          underline: 'relative before:absolute before:-bottom-0 before:left-0 before:h-0.5 before:w-0 before:bg-primary-800 before:dark:bg-primary-200 hover:before:w-full before:transition-[width]',
          ghost: 'hover:bg-primary-800! hover:text-primary-200 dark:hover:bg-primary-200! dark:hover:text-primary-800',
        },
      },
    },
    header: {
      slots: {
        root: 'border-none',
        container: 'max-w-none items-start',
        left: 'py-7',
        center: 'py-7',
        right: 'py-7',
      },
    },
  },
})
