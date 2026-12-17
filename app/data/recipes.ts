export interface CoffeeRecipe {
  icon: 'Tricolate' | 'AeroPress' | 'Icicle' | 'V60' | 'Kalita'
  tools: string
  grinder: string
  ticks?: string
  coffeeBeans: string
  output: string
  ratio: string
  expectedTime: string
  method: string
  note?: string
}

export const coffeeRecipes = [
  {
    icon: 'Tricolate',
    tools: 'Tricolate',
    grinder: 'Nuttii OX',
    ticks: '13',
    coffeeBeans: '15g',
    output: '250g',
    ratio: '1:16.7',
    expectedTime: '3–4 mins',
    method: 'Pour-over',
  },
  {
    icon: 'Icicle',
    tools: 'Timemore Icicle Cold Brewer',
    grinder: '1Zpresso',
    ticks: '7',
    coffeeBeans: '34g',
    output: '340g',
    ratio: '1:10',
    expectedTime: '17 hours',
    method: 'Cold Brew',
  },
  {
    icon: 'AeroPress',
    tools: 'AeroPress',
    grinder: '1Zpresso',
    ticks: '7–7.5',
    coffeeBeans: '15g',
    output: '180g',
    ratio: '1:12',
    expectedTime: '3:00',
    method: 'Hybrid',
  },
  {
    icon: 'AeroPress',
    tools: 'AeroPress with Fellow Prismo',
    grinder: '1Zpresso',
    ticks: '4',
    coffeeBeans: '20g',
    output: '50g',
    ratio: '1:2.5',
    expectedTime: '1:00',
    method: 'Espresso',
    note: 'Stir 20s, wait 40s',
  },
  {
    icon: 'V60',
    tools: 'V60',
    grinder: 'Finer than Pour-over',
    coffeeBeans: '20g',
    output: '110g',
    ratio: '1:5.5',
    expectedTime: '3:00',
    method: 'Cold Pour-over',
  },
  {
    icon: 'Kalita',
    tools: 'Kalita 155',
    grinder: 'Nuttii OX',
    ticks: '10',
    coffeeBeans: '20g',
    output: '300g',
    ratio: '1:15',
    expectedTime: '3:00',
    method: 'Pour-over',
    note: '40g bloom > 250 > 300',
  },
  {
    icon: 'Kalita',
    tools: 'Kalita 155',
    grinder: 'C40',
    ticks: '22',
    coffeeBeans: '15g',
    output: '225g',
    ratio: '1:15',
    expectedTime: '3:00',
    method: 'Pour-over',
    note: '30g bloom > 95 > 160 > 225',
  },
] satisfies CoffeeRecipe[]
