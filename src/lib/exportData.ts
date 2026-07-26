import { db } from './db'
import { getSettings } from './settings'

export async function buildExportPayload() {
  const [smokes, wins, vaultItems] = await Promise.all([
    db.smokes.toArray(),
    db.wins.toArray(),
    db.vaultItems.toArray()
  ])

  return {
    exportedAt: new Date().toISOString(),
    settings: getSettings(),
    smokes,
    wins,
    vaultItems: vaultItems.map(({ imageBlob, ...rest }) => ({
      ...rest,
      hasImage: !!imageBlob
    }))
  }
}

export async function exportDataAsJSON() {
  const payload = await buildExportPayload()
  const json = JSON.stringify(payload, null, 2)
  const blob = new Blob([json], { type: 'application/json' })
  const filename = `smokelog-export-${new Date().toISOString().slice(0, 10)}.json`

  const nav = navigator as Navigator & { canShare?: (data?: ShareData) => boolean }
  if (nav.share && nav.canShare) {
    const file = new File([blob], filename, { type: 'application/json' })
    if (nav.canShare({ files: [file] })) {
      try {
        await nav.share({ files: [file], title: 'SmokeLog export' })
        return
      } catch {
        // user cancelled or share failed — fall back to download
      }
    }
  }

  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
}
