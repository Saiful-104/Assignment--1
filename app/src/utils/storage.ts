import type { AppItem } from '../types'

const KEY = 'appfoundry.installed.v1'

export type InstalledMap = Record<number, AppItem>

export function loadInstalled(): InstalledMap {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return {}
    return JSON.parse(raw) as InstalledMap
  } catch {
    return {}
  }
}

export function saveInstalled(map: InstalledMap) {
  localStorage.setItem(KEY, JSON.stringify(map))
}

export function isInstalled(id: number): boolean {
  const map = loadInstalled()
  return Boolean(map[id])
}

export function installApp(app: AppItem) {
  const map = loadInstalled()
  map[app.id] = app
  saveInstalled(map)
}

export function uninstallApp(id: number) {
  const map = loadInstalled()
  delete map[id]
  saveInstalled(map)
}
