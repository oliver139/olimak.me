export interface CoffeeRecipe {
  tools: string
  grinderSetting: string
  coffeeBeans: string
  output: string
  ratio: string
  expectedTime: string
  method: string
  note?: string
}

export const coffeeRecipes: CoffeeRecipe[] = [
  {
    tools: 'Tricolate',
    grinderSetting: 'Nuttii OX 13 ticks',
    coffeeBeans: '15g',
    output: '250g',
    ratio: '1:16.7',
    expectedTime: '3:00 – 4:00',
    method: 'Pour-over',
  },
  {
    tools: 'AeroPress',
    grinderSetting: '1Zpresso 7–7.5 ticks',
    coffeeBeans: '15g',
    output: '180g',
    ratio: '1:12',
    expectedTime: '3:00',
    method: 'Hybrid',
  },
  {
    tools: 'Timemore Icicle Cold Brewer',
    grinderSetting: '1Zpresso 7 ticks',
    coffeeBeans: '34g',
    output: '340g',
    ratio: '1:10',
    expectedTime: '17 hours',
    method: 'Cold Brew',
  },
  {
    tools: 'AeroPress with Fellow Prismo',
    grinderSetting: '1Zpresso 4 ticks',
    coffeeBeans: '20g',
    output: '50g',
    ratio: '1:2.5',
    expectedTime: '1:00',
    method: 'Espresso',
    note: 'Stir 20s, wait 40s',
  },
  {
    tools: 'V60',
    grinderSetting: '比Pour-over再幼',
    coffeeBeans: '20g',
    output: '110g',
    ratio: '1:5.5',
    expectedTime: '3:00',
    method: 'Cold Pour-over',
  },
  {
    tools: 'Kalita 155',
    grinderSetting: 'Nuttii OX 10 ticks',
    coffeeBeans: '20g',
    output: '300g',
    ratio: '1:15',
    expectedTime: '3:00',
    method: 'Pour-over',
    note: '40g bloom > 250 > 300',
  },
  {
    tools: 'Kalita 155',
    grinderSetting: 'C40 22 ticks',
    coffeeBeans: '15g',
    output: '225g',
    ratio: '1:15',
    expectedTime: '3:00',
    method: 'Pour-over',
    note: '30g bloom > 95 > 160 > 225',
  },
]
