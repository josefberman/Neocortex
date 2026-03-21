/**
 * Automotive Subsystems & Technology Data
 * Sources:
 *  - ADAS: NHTSA, Euro NCAP, IHS Markit, SAE International
 *  - Infotainment: Strategy Analytics, Counterpoint Research
 *  - V2X/Connectivity: GSMA, Qualcomm, 5G Automotive Association (5GAA)
 *  - AI Integration: McKinsey Automotive, Deloitte Insights 2024
 *  - Battery: BloombergNEF EV Market Outlook
 *  - OTA: SBD Automotive, McKinsey
 */

/**
 * ADAS Level penetration in new vehicle sales (%)
 * SAE Levels 0–5; L1 = basic assist, L2 = hands-on partial automation, L3 = conditional automation
 * Source: IHS Markit, Strategy Analytics, NHTSA
 */
export const adasPenetration = [
  { year: 2018, L0: 28.0, L1: 48.0, L2: 24.0, L3: 0.0, L4: 0.0, L5: 0.0 },
  { year: 2019, L0: 22.0, L1: 47.0, L2: 31.0, L3: 0.0, L4: 0.0, L5: 0.0 },
  { year: 2020, L0: 16.0, L1: 44.0, L2: 40.0, L3: 0.0, L4: 0.0, L5: 0.0 },
  { year: 2021, L0: 11.0, L1: 40.0, L2: 49.0, L3: 0.0, L4: 0.0, L5: 0.0 },
  { year: 2022, L0: 8.0,  L1: 35.0, L2: 56.5, L3: 0.5, L4: 0.0, L5: 0.0 },
  { year: 2023, L0: 5.5,  L1: 29.0, L2: 63.5, L3: 2.0, L4: 0.0, L5: 0.0 },
  { year: 2024, L0: 4.0,  L1: 24.0, L2: 68.0, L3: 4.0, L4: 0.0, L5: 0.0 },
]

/**
 * Infotainment OS / platform market share in new vehicles (%)
 * Source: Counterpoint Research Q3 2024, Strategy Analytics
 */
export const infotainmentPlatformShare = [
  { year: 2019, AndroidAuto: 28, CarPlay: 35, QNX: 20, Linux: 10, Proprietary: 7 },
  { year: 2020, AndroidAuto: 32, CarPlay: 36, QNX: 18, Linux: 9,  Proprietary: 5 },
  { year: 2021, AndroidAuto: 38, CarPlay: 37, QNX: 14, Linux: 7,  Proprietary: 4 },
  { year: 2022, AndroidAuto: 43, CarPlay: 36, QNX: 12, Linux: 6,  Proprietary: 3 },
  { year: 2023, AndroidAuto: 48, CarPlay: 34, QNX: 10, Linux: 5,  Proprietary: 3 },
  { year: 2024, AndroidAuto: 52, CarPlay: 32, QNX: 8,  Linux: 5,  Proprietary: 3 },
]

/**
 * V2X (Vehicle-to-Everything) adoption — % of new vehicles with C-V2X or DSRC capability
 * Source: 5GAA, Qualcomm, ETSI, ABI Research
 */
export const v2xAdoption = [
  { year: 2019, global: 1.2,  europe: 2.0,  china: 2.5,  northAmerica: 0.5 },
  { year: 2020, global: 2.1,  europe: 3.5,  china: 4.8,  northAmerica: 0.8 },
  { year: 2021, global: 3.8,  europe: 5.0,  china: 9.0,  northAmerica: 1.5 },
  { year: 2022, global: 6.5,  europe: 8.0,  china: 15.0, northAmerica: 3.0 },
  { year: 2023, global: 10.5, europe: 12.0, china: 24.0, northAmerica: 5.5 },
  { year: 2024, global: 16.0, europe: 18.0, china: 36.0, northAmerica: 9.0 },
]

/**
 * OTA (Over-the-Air) software update capable vehicles — % of new deliveries
 * Source: SBD Automotive, McKinsey Tech Disruption 2024
 */
export const otaAdoption = [
  { year: 2018, global: 8.0 },
  { year: 2019, global: 13.0 },
  { year: 2020, global: 20.0 },
  { year: 2021, global: 30.0 },
  { year: 2022, global: 42.0 },
  { year: 2023, global: 56.0 },
  { year: 2024, global: 67.0 },
]

/**
 * In-car AI Assistant integration — % of new vehicles with embedded AI voice/LLM assistant
 * Source: McKinsey Center for Future Mobility 2024, Cerence Research
 */
export const aiIntegration = [
  { year: 2019, global: 6.0,  premium: 22.0 },
  { year: 2020, global: 10.0, premium: 35.0 },
  { year: 2021, global: 16.0, premium: 48.0 },
  { year: 2022, global: 25.0, premium: 62.0 },
  { year: 2023, global: 38.0, premium: 75.0 },
  { year: 2024, global: 52.0, premium: 86.0 },
]

/**
 * Battery cost and energy density
 * Source: BloombergNEF Annual EV Market Outlook 2024
 * Cost: USD per kWh; Density: Wh/kg
 */
export const batteryTrends = [
  { year: 2013, costPerKwh: 668, densityWhKg: 130 },
  { year: 2014, costPerKwh: 588, densityWhKg: 140 },
  { year: 2015, costPerKwh: 381, densityWhKg: 152 },
  { year: 2016, costPerKwh: 273, densityWhKg: 165 },
  { year: 2017, costPerKwh: 214, densityWhKg: 185 },
  { year: 2018, costPerKwh: 176, densityWhKg: 200 },
  { year: 2019, costPerKwh: 156, densityWhKg: 210 },
  { year: 2020, costPerKwh: 137, densityWhKg: 220 },
  { year: 2021, costPerKwh: 132, densityWhKg: 228 },
  { year: 2022, costPerKwh: 151, densityWhKg: 232 },  // spike due to lithium prices
  { year: 2023, costPerKwh: 139, densityWhKg: 240 },
  { year: 2024, costPerKwh: 115, densityWhKg: 252 },
]

/**
 * Subsystem detail cards metadata
 */
export const subsystemCards = [
  {
    id: 'adas',
    icon: '🚦',
    title: 'ADAS',
    desc: 'Advanced Driver Assistance Systems — from adaptive cruise control to Level 3 conditional automation. L2+ penetration reached 72% in 2024.',
    stat1Label: 'L2+ Penetration (2024)',
    stat1Value: '72%',
    stat2Label: 'L3+ (2024)',
    stat2Value: '4%',
    color: 'var(--chart-1)',
  },
  {
    id: 'infotainment',
    icon: '📱',
    title: 'Infotainment',
    desc: 'In-car multimedia systems. Android Automotive OS leads with 52% share, displacing legacy QNX platforms. Screen sizes averaging 12.3".',
    stat1Label: 'Android Auto Share',
    stat1Value: '52%',
    stat2Label: 'Avg Screen Size',
    stat2Value: '12.3"',
    color: 'var(--chart-3)',
  },
  {
    id: 'connectivity',
    icon: '📡',
    title: 'Connectivity / V2X',
    desc: 'C-V2X (Cellular Vehicle-to-Everything) enabling vehicle-to-infrastructure and vehicle-to-vehicle communication. China leads at 36% penetration.',
    stat1Label: 'Global V2X (2024)',
    stat1Value: '16%',
    stat2Label: 'China V2X',
    stat2Value: '36%',
    color: 'var(--chart-6)',
  },
  {
    id: 'ai',
    icon: '🤖',
    title: 'AI Integration',
    desc: 'Embedded LLM-based voice assistants, predictive maintenance AI, driver monitoring systems. >50% of new vehicles feature some AI in 2024.',
    stat1Label: 'AI-Enabled (2024)',
    stat1Value: '52%',
    stat2Label: 'Premium Segment',
    stat2Value: '86%',
    color: 'var(--chart-4)',
  },
  {
    id: 'ota',
    icon: '🔄',
    title: 'OTA Updates',
    desc: 'Over-the-Air software updates allow remote firmware, feature, and safety patch deployment without dealer visits. Tesla pioneered; now mainstream.',
    stat1Label: 'OTA-Capable (2024)',
    stat1Value: '67%',
    stat2Label: 'YoY Growth',
    stat2Value: '+11pp',
    color: 'var(--chart-2)',
  },
  {
    id: 'battery',
    icon: '🔋',
    title: 'Battery Tech',
    desc: 'NMC remains dominant, LFP gaining share in EVs. BNEF projects solid-state commercialization by 2028. Cost fell from $668/kWh (2013) to $115 (2024).',
    stat1Label: 'Cost per kWh (2024)',
    stat1Value: '$115',
    stat2Label: 'Energy Density',
    stat2Value: '252 Wh/kg',
    color: 'var(--chart-7)',
  },
]
