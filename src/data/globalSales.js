/**
 * Global automobile sales data (passenger cars + light commercial vehicles)
 * Source: OICA (Organisation Internationale des Constructeurs d'Automobiles)
 * https://www.oica.net/category/sales-statistics/
 * Unit: millions of vehicles
 */
export const globalSalesHistory = [
  { year: 2000, sales: 56.9 },
  { year: 2001, sales: 56.4 },
  { year: 2002, sales: 58.8 },
  { year: 2003, sales: 60.1 },
  { year: 2004, sales: 63.5 },
  { year: 2005, sales: 65.6 },
  { year: 2006, sales: 68.0 },
  { year: 2007, sales: 71.3 },
  { year: 2008, sales: 68.1 },
  { year: 2009, sales: 62.0 },
  { year: 2010, sales: 74.1 },
  { year: 2011, sales: 76.9 },
  { year: 2012, sales: 81.5 },
  { year: 2013, sales: 84.7 },
  { year: 2014, sales: 88.1 },
  { year: 2015, sales: 90.1 },
  { year: 2016, sales: 94.1 },
  { year: 2017, sales: 96.8 },
  { year: 2018, sales: 95.6 },
  { year: 2019, sales: 90.9 },
  { year: 2020, sales: 77.9 },  // COVID impact
  { year: 2021, sales: 83.0 },
  { year: 2022, sales: 81.6 },
  { year: 2023, sales: 93.5 },
  { year: 2024, sales: 89.4 },  // preliminary OICA estimate
]

/**
 * EV (BEV + PHEV) global share of new car sales
 * Source: IEA Global EV Outlook 2024
 * https://www.iea.org/reports/global-ev-outlook-2024
 */
export const evShareHistory = [
  { year: 2015, evShare: 0.4 },
  { year: 2016, evShare: 0.7 },
  { year: 2017, evShare: 1.0 },
  { year: 2018, evShare: 2.1 },
  { year: 2019, evShare: 2.5 },
  { year: 2020, evShare: 4.2 },
  { year: 2021, evShare: 8.5 },
  { year: 2022, evShare: 13.0 },
  { year: 2023, evShare: 18.0 },
  { year: 2024, evShare: 20.3 },
]

/**
 * Powertrain distribution of new global car sales
 * Source: IEA, BloombergNEF, MarkLines
 * Unit: percentage of total new sales
 */
export const powertrainDistribution = [
  { year: 2018, ICE: 95.0, BEV: 1.3, PHEV: 0.8, HEV: 2.9, FCEV: 0.0 },
  { year: 2019, ICE: 93.5, BEV: 1.6, PHEV: 0.9, HEV: 4.0, FCEV: 0.0 },
  { year: 2020, ICE: 90.8, BEV: 2.8, PHEV: 1.4, HEV: 5.0, FCEV: 0.0 },
  { year: 2021, ICE: 83.5, BEV: 5.8, PHEV: 2.7, HEV: 8.0, FCEV: 0.0 },
  { year: 2022, ICE: 76.0, BEV: 9.0, PHEV: 4.0, HEV: 11.0, FCEV: 0.0 },
  { year: 2023, ICE: 69.2, BEV: 13.1, PHEV: 5.0, HEV: 12.5, FCEV: 0.2 },
  { year: 2024, ICE: 65.8, BEV: 15.5, PHEV: 5.0, HEV: 13.5, FCEV: 0.2 },
]

/**
 * Global production by region
 * Source: OICA production statistics
 * Unit: millions of units
 */
export const productionByRegion = [
  { year: 2015, Europe: 21.1, NorthAmerica: 19.9, China: 24.5, Japan: 9.3, Other: 10.3 },
  { year: 2016, Europe: 22.6, NorthAmerica: 20.5, China: 28.1, Japan: 9.2, Other: 10.7 },
  { year: 2017, Europe: 22.8, NorthAmerica: 20.7, China: 29.0, Japan: 9.7, Other: 11.7 },
  { year: 2018, Europe: 22.4, NorthAmerica: 20.8, China: 27.8, Japan: 9.7, Other: 12.0 },
  { year: 2019, Europe: 22.2, NorthAmerica: 20.0, China: 25.7, Japan: 9.7, Other: 11.2 },
  { year: 2020, Europe: 16.4, NorthAmerica: 16.1, China: 25.2, Japan: 8.1, Other: 10.1 },
  { year: 2021, Europe: 16.7, NorthAmerica: 15.4, China: 26.1, Japan: 7.8, Other: 10.0 },
  { year: 2022, Europe: 18.0, NorthAmerica: 15.0, China: 27.0, Japan: 7.8, Other: 9.5 },
  { year: 2023, Europe: 19.5, NorthAmerica: 16.0, China: 30.2, Japan: 9.0, Other: 10.5 },
  { year: 2024, Europe: 18.2, NorthAmerica: 15.8, China: 31.5, Japan: 8.5, Other: 10.0 },
]

/**
 * Average transaction price (new vehicle) by segment — Global
 * Source: Cox Automotive / J.D. Power / Kelley Blue Book estimates
 * Unit: USD
 */
export const avgPriceBySegment = [
  { year: 2018, Entry: 18200, Mid: 29500, Premium: 48000, Luxury: 84000 },
  { year: 2019, Entry: 18900, Mid: 30800, Premium: 50000, Luxury: 87000 },
  { year: 2020, Entry: 19500, Mid: 33000, Premium: 53000, Luxury: 90000 },
  { year: 2021, Entry: 22000, Mid: 37500, Premium: 58000, Luxury: 96000 },
  { year: 2022, Entry: 24500, Mid: 40200, Premium: 62000, Luxury: 102000 },
  { year: 2023, Entry: 23800, Mid: 39100, Premium: 60500, Luxury: 99000 },
  { year: 2024, Entry: 23200, Mid: 38500, Premium: 59500, Luxury: 97000 },
]
