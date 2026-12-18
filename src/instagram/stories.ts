import { igFetch } from './client.js'
import { isObject } from '../lib/is-object.js'

function findReel(data: unknown, userId: string): unknown {
    if (!isObject(data)) {
        return null
    }

    if (Array.isArray(data.reels_media)) {
        return data.reels_media[0]
    }

    if (isObject(data.reels)) {
        return data.reels[userId]
    }

    return null
}

export function extractReelItems(data: unknown, userId: string): unknown[] {
    const reel = findReel(data, userId)

    if (!isObject(reel) || !Array.isArray(reel.items)) {
        return []
    }

    return reel.items
}

export async function getReelItems(userId: string): Promise<unknown[]> {
    const path = `/api/v1/feed/reels_media/?reel_ids=${encodeURIComponent(userId)}`
    const data = await igFetch(path)
    return extractReelItems(data, userId)
}