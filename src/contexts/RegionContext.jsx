import { createContext, useContext, useState } from 'react'

export const REGIONS = {
  global: { key: 'global', label: 'Global', flag: '🌍' },
  israel: { key: 'israel', label: 'Israel', flag: '🇮🇱' },
  pa:     { key: 'pa',     label: 'Palestinian Authority', flag: '🇵🇸' },
}

const RegionContext = createContext()

export function RegionProvider({ children }) {
  const [region, setRegion] = useState('global')
  return (
    <RegionContext.Provider value={{ region, setRegion, regionMeta: REGIONS[region] }}>
      {children}
    </RegionContext.Provider>
  )
}

export const useRegion = () => useContext(RegionContext)
