import { CharacterProfile } from '../types/CharacterProfile';

export async function fetchChildren(data: CharacterProfile) {
  // in iOS safari, cors issue occurs in localhost. To prevent it, replace http url to https.
  // there was cors issue, but it solves after adding meta tag <meta http-equiv="Content-Security-Policy" content="upgrade-insecure-requests">
  // it was due to SWAPI server is being served on http
  const fetchJson = (url: string) => fetch(url.replace('http:', 'https:')).then((res) => res.json());
  const fetchList = (urls?: string[]) => Promise.all((urls ?? []).map(fetchJson));

  const homeworldData = await fetchJson(data.homeworld);
  const filmsData = await fetchList(data.films);
  const speciesData = await fetchList(data.species);
  const vehiclesData = await fetchList(data.vehicles);
  const starshipsData = await fetchList(data.starships);

  return {
    ...data,
    homeworldData,
    filmsData,
    speciesData,
    vehiclesData,
    starshipsData,
  };
}
