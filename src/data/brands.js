/**
 * Brand market share and sales data
 * Sources:
 *  - OICA brand statistics (https://www.oica.net)
 *  - Marklines, WardsAuto, JATO Dynamics published reports
 *  - Individual OEM annual reports (Toyota, VW Group, Stellantis, GM, Ford, Hyundai, etc.)
 * Unit: global sales in thousands of units (unless noted)
 */

/** Top 15 global brand sales (2024 estimates) — thousands of units */
export const brandSales2024 = [
  { brand: 'Toyota', region_global: 11200, region_israel: 42, region_pa: 1.8, parent: 'Toyota Group', country: 'Japan', evModels: 8 },
  { brand: 'Volkswagen', region_global: 9240, region_israel: 28, region_pa: 0.9, parent: 'VW Group', country: 'Germany', evModels: 22 },
  { brand: 'Hyundai', region_global: 7320, region_israel: 95, region_pa: 2.1, parent: 'Hyundai Motor Group', country: 'South Korea', evModels: 12 },
  { brand: 'Stellantis', region_global: 6800, region_israel: 18, region_pa: 0.5, parent: 'Stellantis', country: 'Netherlands', evModels: 35 },
  { brand: 'Mercedes-Benz', region_global: 2490, region_israel: 22, region_pa: 0.3, parent: 'Mercedes-Benz Group', country: 'Germany', evModels: 14 },
  { brand: 'BMW', region_global: 2555, region_israel: 19, region_pa: 0.2, parent: 'BMW Group', country: 'Germany', evModels: 11 },
  { brand: 'Kia', region_global: 5920, region_israel: 110, region_pa: 1.5, parent: 'Hyundai Motor Group', country: 'South Korea', evModels: 9 },
  { brand: 'Ford', region_global: 4320, region_israel: 8, region_pa: 0.4, parent: 'Ford Motor Co.', country: 'USA', evModels: 7 },
  { brand: 'Honda', region_global: 4120, region_israel: 12, region_pa: 0.7, parent: 'Honda Motor Co.', country: 'Japan', evModels: 4 },
  { brand: 'Renault', region_global: 2350, region_israel: 6, region_pa: 0.3, parent: 'Renault Group', country: 'France', evModels: 8 },
  { brand: 'Chevrolet', region_global: 3200, region_israel: 1, region_pa: 0.1, parent: 'General Motors', country: 'USA', evModels: 5 },
  { brand: 'Nissan', region_global: 3500, region_israel: 14, region_pa: 0.5, parent: 'Nissan Motor', country: 'Japan', evModels: 6 },
  { brand: 'Tesla', region_global: 1790, region_israel: 16, region_pa: 0.1, parent: 'Tesla Inc.', country: 'USA', evModels: 5 },
  { brand: 'BYD', region_global: 4270, region_israel: 5, region_pa: 0.0, parent: 'BYD Co.', country: 'China', evModels: 40 },
  { brand: 'Mazda', region_global: 1370, region_israel: 28, region_pa: 0.3, parent: 'Mazda Motor', country: 'Japan', evModels: 2 },
]

/** Brand sales trend 2015–2024 (thousands of global units) */
export const brandTrends = [
  { year: 2015, Toyota: 10156, Volkswagen: 9927, Hyundai: 6740, Stellantis: 7900, BMW: 2247, Tesla: 51, BYD: 340, Kia: 5090 },
  { year: 2016, Toyota: 10213, Volkswagen: 10300, Hyundai: 7030, Stellantis: 8100, BMW: 2360, Tesla: 76, BYD: 570, Kia: 5270 },
  { year: 2017, Toyota: 10466, Volkswagen: 10741, Hyundai: 7251, Stellantis: 8200, BMW: 2504, Tesla: 103, BYD: 550, Kia: 5370 },
  { year: 2018, Toyota: 10600, Volkswagen: 10834, Hyundai: 7580, Stellantis: 8700, BMW: 2490, Tesla: 245, BYD: 520, Kia: 5750 },
  { year: 2019, Toyota: 10740, Volkswagen: 10970, Hyundai: 7180, Stellantis: 8200, BMW: 2537, Tesla: 368, BYD: 460, Kia: 5340 },
  { year: 2020, Toyota: 9528, Volkswagen: 9305, Hyundai: 6300, Stellantis: 6900, BMW: 2325, Tesla: 500, BYD: 590, Kia: 4720 },
  { year: 2021, Toyota: 10498, Volkswagen: 8882, Hyundai: 6660, Stellantis: 6100, BMW: 2213, Tesla: 936, BYD: 740, Kia: 5080 },
  { year: 2022, Toyota: 10483, Volkswagen: 8487, Hyundai: 6840, Stellantis: 6500, BMW: 2400, Tesla: 1313, BYD: 1870, Kia: 5610 },
  { year: 2023, Toyota: 11233, Volkswagen: 9240, Hyundai: 7300, Stellantis: 6800, BMW: 2555, Tesla: 1808, BYD: 3020, Kia: 5890 },
  { year: 2024, Toyota: 11200, Volkswagen: 9000, Hyundai: 7320, Stellantis: 6800, BMW: 2555, Tesla: 1790, BYD: 4270, Kia: 5920 },
]

/**
 * Top models by brand (global best-sellers)
 * Source: JATO Dynamics, Marklines, OEM reports (2023–2024)
 */
export const topModelsByBrand = {
  Toyota:        [{ model: 'RAV4', sales: 1150 }, { model: 'Corolla', sales: 1100 }, { model: 'Camry', sales: 620 }],
  Volkswagen:    [{ model: 'Golf', sales: 490 }, { model: 'Tiguan', sales: 750 }, { model: 'Passat', sales: 290 }],
  Hyundai:       [{ model: 'Tucson', sales: 680 }, { model: 'Elantra', sales: 570 }, { model: 'Santa Fe', sales: 430 }],
  Kia:           [{ model: 'Sportage', sales: 700 }, { model: 'Seltos', sales: 520 }, { model: 'EV6', sales: 180 }],
  Tesla:         [{ model: 'Model Y', sales: 1200 }, { model: 'Model 3', sales: 450 }, { model: 'Model X', sales: 50 }],
  BYD:           [{ model: 'Seagull', sales: 620 }, { model: 'Song Plus', sales: 480 }, { model: 'Atto 3', sales: 380 }],
  'Mercedes-Benz': [{ model: 'GLC', sales: 420 }, { model: 'C-Class', sales: 350 }, { model: 'EQS', sales: 55 }],
  BMW:           [{ model: '3 Series', sales: 380 }, { model: 'X5', sales: 330 }, { model: 'iX3', sales: 80 }],
  Ford:          [{ model: 'F-150', sales: 900 }, { model: 'Explorer', sales: 280 }, { model: 'Mustang Mach-E', sales: 70 }],
  Honda:         [{ model: 'CR-V', sales: 650 }, { model: 'Civic', sales: 580 }, { model: 'HR-V', sales: 280 }],
  Nissan:        [{ model: 'Rogue', sales: 400 }, { model: 'Kicks', sales: 350 }, { model: 'X-Trail', sales: 300 }],
  Mazda:         [{ model: 'CX-5', sales: 380 }, { model: 'Mazda3', sales: 220 }, { model: 'CX-30', sales: 190 }],
}

/**
 * Dealership network size by brand (global, approx.)
 * Source: OEM investor relations / annual reports 2023
 */
export const dealershipNetwork = [
  { brand: 'Toyota',         dealers: 10700 },
  { brand: 'Volkswagen',     dealers: 12000 },
  { brand: 'Ford',           dealers: 9200 },
  { brand: 'GM/Chevrolet',   dealers: 8100 },
  { brand: 'Hyundai',        dealers: 6500 },
  { brand: 'Kia',            dealers: 5800 },
  { brand: 'Honda',          dealers: 5200 },
  { brand: 'BMW',            dealers: 4200 },
  { brand: 'Mercedes-Benz',  dealers: 4100 },
  { brand: 'Nissan',         dealers: 5600 },
  { brand: 'Stellantis',     dealers: 15000 },
  { brand: 'Tesla',          dealers: 900 },
  { brand: 'BYD',            dealers: 4800 },
]

/**
 * OEM Revenue (USD billions) — top 10 OEMs
 * Source: OEM annual reports 2022–2024
 */
export const oemRevenue = [
  { oem: 'Toyota',        rev2022: 267, rev2023: 307, rev2024: 318 },
  { oem: 'Volkswagen',    rev2022: 293, rev2023: 322, rev2024: 295 },
  { oem: 'Stellantis',    rev2022: 188, rev2023: 189, rev2024: 157 },
  { oem: 'Mercedes-Benz', rev2022: 150, rev2023: 153, rev2024: 145 },
  { oem: 'Ford',          rev2022: 158, rev2023: 176, rev2024: 185 },
  { oem: 'GM',            rev2022: 157, rev2023: 172, rev2024: 182 },
  { oem: 'BMW Group',     rev2022: 142, rev2023: 156, rev2024: 148 },
  { oem: 'Honda',         rev2022: 124, rev2023: 143, rev2024: 148 },
  { oem: 'Hyundai Group', rev2022: 122, rev2023: 151, rev2024: 158 },
  { oem: 'Tesla',         rev2022: 81,  rev2023: 97,  rev2024: 97  },
]
