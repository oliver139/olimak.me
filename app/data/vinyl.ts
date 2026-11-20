export interface VinylRecord {
  id: string
  discogsReleaseId?: number
  name: string
  author: string
  year: string
  label: string
  size: 7 | 10 | 12
}

export const vinylRecords: VinylRecord[] = [
  {
    id: '00602478134791',
    discogsReleaseId: 35065529,
    name: 'Prema',
    author: '藤井風 (Fujii Kaze)',
    year: '2025',
    label: 'Republic Records',
    size: 12,
  },
  {
    id: 'MOON-28018',
    discogsReleaseId: 2220409,
    name: 'Variety (ヴァラエティ)',
    author: '竹内まりや (Mariya Takeuchi)',
    year: '1984',
    label: 'Moon Records',
    size: 12,
  },
  {
    id: 'MOVLP1377',
    discogsReleaseId: 7001748,
    name: 'Winelight',
    author: 'Grover Washington Jr.',
    year: '2015',
    label: 'Music On Vinyl',
    size: 12,
  },
  {
    id: 'STRUT205LPB',
    discogsReleaseId: 30631873,
    name: 'Remind Me: The Classic Elektra Recordings 1978–1984',
    author: 'Patrice Rushen',
    year: '2024',
    label: 'Strut Records',
    size: 12,
  },
  {
    id: '19439843151',
    discogsReleaseId: 18041503,
    name: 'Evangelion Finally',
    author: '高橋洋子 (Yoko Takahashi) / 林原めぐみ (Megumi Hayashibara)',
    year: '2021',
    label: 'Milan Records',
    size: 12,
  },
  {
    id: '19439866211',
    discogsReleaseId: 20638033,
    name: 'One Last Kiss',
    author: '宇多田ヒカル (Hikaru Utada)',
    year: '2021',
    label: 'Milan Records',
    size: 12,
  },
  {
    id: '19958400411',
    discogsReleaseId: 36691618,
    name: 'IRIS OUT / JANE DOE',
    author: '米津玄師 (Kenshi Yonezu)',
    year: '2026',
    label: 'Milan Records',
    size: 12,
  },
  {
    id: 'CHPY1009',
    discogsReleaseId: 30583492,
    name: 'Toradora! Best Album √HAPPYEND',
    author: 'Various Artists',
    year: '2024',
    label: 'Kaiju Panda / Ookami Koubou',
    size: 12,
  },
  {
    id: 'SMP-002',
    discogsReleaseId: 12827069,
    name: 'Jinji Kikko (金桔希子)',
    author: '落日飛車 (Sunset Rollercoaster)',
    year: '2018',
    label: 'Sunset Music',
    size: 12,
  },
  {
    id: 'FLJF-9535',
    discogsReleaseId: 27712557,
    name: 'Timely!!',
    author: '杏里 (Anri)',
    year: '2023',
    label: 'For Life Music',
    size: 12,
  },
  {
    id: 'KMKN-118',
    discogsReleaseId: 26817545,
    name: '透明なガール (Toumei na Girl)',
    author: 'トキメキレコーズ (Tokimeki Records)',
    year: '2023',
    label: 'Kissing Fish Records',
    size: 12,
  },
]
