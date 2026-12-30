import { completeParams, computeStandings, type ScoringParams, type SeasonCard, type StandingsRow } from './granPrix'
import { qGranPrixYears, qSeason, qSeasonCards, type Season } from './queries'
import { fetchSanity } from './sanity'

export type GranPrixData = {
  season: Season | null
  /** null when the season has no complete point values in Sanity: the standings are not computed */
  params: ScoringParams | null
  standings: StandingsRow[]
  /** true once the season is over (after its end date): the standings are final */
  closed: boolean
  years: number[]
}

export async function granPrixYears(): Promise<number[]> {
  return fetchSanity<number[]>(qGranPrixYears, {}, [])
}

function hasEnded(season: Season): boolean {
  if (!season.endDate) return false
  return new Date(`${season.endDate}T23:59:59`) < new Date()
}

/** Requested season (or the latest) with its standings computed from the athletes' cards. */
export async function granPrix(year?: number): Promise<GranPrixData> {
  const years = await granPrixYears()
  const chosen = year ?? years[0]
  const empty = { season: null, params: null, standings: [], closed: false, years }
  if (!chosen) return empty
  const season = await fetchSanity<Season | null>(qSeason, { year: chosen }, null)
  if (!season) return empty
  const params = completeParams(season.params)
  if (!params) {
    console.error(`Gran Prix ${chosen}: point values missing in Sanity, standings not computed`)
    return { season, params, standings: [], closed: hasEnded(season), years }
  }
  const cards = await fetchSanity<SeasonCard[]>(qSeasonCards, { season: season._id }, [])
  return { season, params, standings: computeStandings(cards, params), closed: hasEnded(season), years }
}

/** For the home page: the latest season that already has standings. */
export async function granPrixForHome(): Promise<GranPrixData> {
  const years = await granPrixYears()
  for (const year of years.slice(0, 2)) {
    const data = await granPrix(year)
    if (data.standings.length) return data
  }
  return years.length ? granPrix(years[0]) : { season: null, params: null, standings: [], closed: false, years }
}
