/**
 * Israel Automotive Market Data
 * Source: Israel Central Bureau of Statistics (CBS) — Vehicle Registration Statistics
 * https://www.cbs.gov.il/en/publications/Pages/2024/Vehicles-2023.aspx
 * Unit: vehicle registrations (thousands), unless noted
 */

/** New vehicle registrations in Israel (thousands) */
export const israelSalesHistory = [
  { year: 2015, sales: 232 },
  { year: 2016, sales: 262 },
  { year: 2017, sales: 271 },
  { year: 2018, sales: 282 },
  { year: 2019, sales: 278 },
  { year: 2020, sales: 208 },
  { year: 2021, sales: 267 },
  { year: 2022, sales: 298 },
  { year: 2023, sales: 312 },
  { year: 2024, sales: 285 },  // preliminary CBS estimate
]

/** Israel top brands market share (%) — 2024 */
export const israelBrandShare = [
  { brand: 'Kia',          share: 16.5 },
  { brand: 'Hyundai',      share: 13.8 },
  { brand: 'Toyota',       share: 12.1 },
  { brand: 'Mazda',        share: 8.5  },
  { brand: 'Volkswagen',   share: 7.2  },
  { brand: 'Tesla',        share: 5.8  },
  { brand: 'Skoda',        share: 5.2  },
  { brand: 'Mercedes-Benz',share: 4.8  },
  { brand: 'BMW',          share: 4.5  },
  { brand: 'Other',        share: 21.6 },
]

/** Israel EV/hybrid share of new registrations */
export const israelEvTrend = [
  { year: 2019, evShare: 1.2,  hybridShare: 8.5  },
  { year: 2020, evShare: 1.8,  hybridShare: 10.2 },
  { year: 2021, evShare: 3.5,  hybridShare: 14.0 },
  { year: 2022, evShare: 8.2,  hybridShare: 18.5 },
  { year: 2023, evShare: 14.5, hybridShare: 22.0 },
  { year: 2024, evShare: 18.0, hybridShare: 25.5 },
]

/** Israel avg new car price (NIS thousands) */
export const israelAvgPrice = [
  { year: 2019, avgPriceNIS: 138 },
  { year: 2020, avgPriceNIS: 142 },
  { year: 2021, avgPriceNIS: 158 },
  { year: 2022, avgPriceNIS: 172 },
  { year: 2023, avgPriceNIS: 165 },
  { year: 2024, avgPriceNIS: 160 },
]

/** Israel KPIs (2024) */
export const israelKPIs = {
  totalSales: '285K',
  topBrand: 'Kia',
  evShare: '18%',
  yoyGrowth: '-8.7%',
  avgPrice: '₪160K',
  note: 'Source: Israel CBS Vehicle Registration Statistics 2024 (preliminary)',
}
