export interface CoffeeRecipe {
  icon: 'Tricolate' | 'AeroPress' | 'Icicle' | 'V60' | 'Kalita'
  toolsKey: string
  grinderKey: string
  ticks?: string
  coffeeBeans: string
  output: string
  ratio: string
  expectedTime: string
  timeUnitKey?: string
  methodKey: string
  noteKey?: string
}

export const coffeeRecipes = [
  {
    icon: 'Tricolate',
    toolsKey: 'collections.coffee.tools.tricolate',
    grinderKey: 'collections.coffee.grinders.nuttii',
    ticks: '13',
    coffeeBeans: '15g',
    output: '250g',
    ratio: '1:16.7',
    expectedTime: '3–4',
    timeUnitKey: 'collections.coffee.minutes',
    methodKey: 'collections.coffee.methods.pourOver',
  },
  {
    icon: 'Icicle',
    toolsKey: 'collections.coffee.tools.icicle',
    grinderKey: 'collections.coffee.grinders.oneZpresso',
    ticks: '7',
    coffeeBeans: '34g',
    output: '340g',
    ratio: '1:10',
    expectedTime: '17',
    timeUnitKey: 'collections.coffee.hours',
    methodKey: 'collections.coffee.methods.coldBrew',
  },
  {
    icon: 'AeroPress',
    toolsKey: 'collections.coffee.tools.aeroPress',
    grinderKey: 'collections.coffee.grinders.oneZpresso',
    ticks: '7–7.5',
    coffeeBeans: '15g',
    output: '180g',
    ratio: '1:12',
    expectedTime: '3:00',
    methodKey: 'collections.coffee.methods.hybrid',
  },
  {
    icon: 'AeroPress',
    toolsKey: 'collections.coffee.tools.aeroPressPrismo',
    grinderKey: 'collections.coffee.grinders.oneZpresso',
    ticks: '4',
    coffeeBeans: '20g',
    output: '50g',
    ratio: '1:2.5',
    expectedTime: '1:00',
    methodKey: 'collections.coffee.methods.espresso',
    noteKey: 'collections.coffee.notes.aeroPressPrismo',
  },
  {
    icon: 'V60',
    toolsKey: 'collections.coffee.tools.v60',
    grinderKey: 'collections.coffee.grinders.finerThanPourOver',
    coffeeBeans: '20g',
    output: '110g',
    ratio: '1:5.5',
    expectedTime: '3:00',
    methodKey: 'collections.coffee.methods.coldPourOver',
  },
  {
    icon: 'Kalita',
    toolsKey: 'collections.coffee.tools.kalita',
    grinderKey: 'collections.coffee.grinders.nuttii',
    ticks: '10',
    coffeeBeans: '20g',
    output: '300g',
    ratio: '1:15',
    expectedTime: '3:00',
    methodKey: 'collections.coffee.methods.pourOver',
    noteKey: 'collections.coffee.notes.kalitaNuttii',
  },
  {
    icon: 'Kalita',
    toolsKey: 'collections.coffee.tools.kalita',
    grinderKey: 'collections.coffee.grinders.c40',
    ticks: '22',
    coffeeBeans: '15g',
    output: '225g',
    ratio: '1:15',
    expectedTime: '3:00',
    methodKey: 'collections.coffee.methods.pourOver',
    noteKey: 'collections.coffee.notes.kalitaC40',
  },
] satisfies CoffeeRecipe[]
