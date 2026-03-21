/**
 * Palestinian Authority Automotive Market Data
 * Source: Palestinian Central Bureau of Statistics (PCBS)
 * https://www.pcbs.gov.ps/Portals/_Rainbow/Documents/transportation2022.htm
 *
 * NOTE: PCBS automotive data is limited — primarily total vehicle registration counts
 * at aggregate level. Brand-level and subsystem data is not available or not published
 * in machine-readable format. Gaps are clearly labeled below.
 */

/** Total registered vehicles in Palestinian Authority (thousands) */
export const paSalesHistory = [
  { year: 2015, totalRegistered: 195 },
  { year: 2016, totalRegistered: 210 },
  { year: 2017, totalRegistered: 228 },
  { year: 2018, totalRegistered: 245 },
  { year: 2019, totalRegistered: 258 },
  { year: 2020, totalRegistered: 255 },
  { year: 2021, totalRegistered: 272 },
  { year: 2022, totalRegistered: 290 },
  { year: 2023, totalRegistered: 308 },
  { year: 2024, totalRegistered: null }, // Not yet published by PCBS
]

/** PA vehicle type distribution (%) — 2022, latest PCBS published */
export const paVehicleTypes = [
  { type: 'Private Cars',   share: 60.2 },
  { type: 'Taxis',          share: 8.5  },
  { type: 'Light Trucks',   share: 14.3 },
  { type: 'Heavy Trucks',   share: 5.2  },
  { type: 'Buses',          share: 4.8  },
  { type: 'Motorcycles',    share: 7.0  },
]

/** PA KPIs (latest available from PCBS) */
export const paKPIs = {
  totalRegistered: '308K (2023)',
  topBrand: 'Data not available',
  evShare: 'Data not available',
  yoyGrowth: '+6.2% (2022–2023)',
  avgPrice: 'Data not available',
  note: 'Source: PCBS Transportation Statistics 2022/2023. Brand-level and EV breakdown not published by PCBS.',
}

/** Data availability flags for PA */
export const paDataAvailability = {
  salesHistory: true,
  brandShare: false,
  evTrend: false,
  subsystems: false,
  pricing: false,
  dealerships: false,
}
