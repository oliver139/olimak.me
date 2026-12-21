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
        content: 'overflow-hidden divide-y-0',
      },
    },
    footer: {
      slots: {
        container: 'py-4',
        center: 'hidden',
        right: 'items-center',
      },
    },
    main: {
      base: 'min-h-[calc(100dvh-var(--ui-header-height))]',
    },
    modal: {
      slots: {
        header: 'border-b-current p-0! items-stretch gap-0',
        wrapper: 'grow p-4 sm:px-6',
        close: 'static w-16 border-l shrink-0 size',
      },
    },
  },
})
