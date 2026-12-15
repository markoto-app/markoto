import { GIB, MIB } from '../config/units'

/**
 * A plan cap's byte size as people read it: whole MB, or GB with at most
 * one decimal. Shared so a server error naming a limit ("2 GB") reads the
 * same as the pricing page and the limit meters.
 */
export function formatPlanBytes(bytes: number): string {
  if (bytes >= GIB) {
    const gb = bytes / GIB
    return `${Number.isInteger(gb) ? gb.toFixed(0) : gb.toFixed(1)} GB`
  }
  return `${Math.round(bytes / MIB)} MB`
}
