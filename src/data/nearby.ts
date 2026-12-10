import places from './nearby.json';

export const nearbyPlaces = places;
export const nearbyAreas = [...new Set(places.map((place) => place.area))];

export function nearbyUrl(slug: string) {
  return `/nearby/${slug}/`;
}

export function nearbyMap(place: (typeof places)[number]) {
  return `https://www.google.com/maps/search/?${new URLSearchParams({
    api: '1',
    query: `${place.name} ${place.address}`
  })}`;
}
