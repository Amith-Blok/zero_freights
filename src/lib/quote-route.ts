import { Location } from '@/models/offer/shared-types'

// Picks the loading point and delivery location of a quote from its route.
// The route is ordered: pickup door, origin, (ports), destination, delivery door
export const getQuoteRoute = (locations: Location[]) => {
  const origin = locations.find((loc) => loc.type !== 'door') ?? locations[0]
  // Rail origin (e.g. an ICD): cargo is loaded at the seaport in the same
  // country. Port codes start with the country code, e.g. INNSA
  const loading =
    origin?.type === 'rail'
      ? (locations.find(
          (loc) =>
            loc.type === 'port' &&
            loc.code.slice(0, 2) === origin.code.slice(0, 2)
        ) ?? origin)
      : origin

  const loadingLabel =
    loading?.type === 'air'
      ? 'Airport of Loading'
      : loading?.type === 'port' || loading?.type === 'rail'
        ? 'Port of Loading'
        : 'Pickup Location'

  return {
    loadingLabel,
    loading: loading?.name ?? '',
    delivery: locations[locations.length - 1]?.name ?? '',
  }
}
