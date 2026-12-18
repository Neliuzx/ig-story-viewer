import type { Story } from '../types.js'
import { isObject } from '../lib/is-object.js'

function firstUrl(list: unknown): string | null {
    if (!Array.isArray(list)) {
        return null
    }
    const first: unknown = list[0]
    if (!isObject(first) || typeof first.url !== 'string') {
        return null
    }
    return first.url
}

function pickId(item: Record<string, unknown>, index: number): string {
    if (typeof item.pk === 'string' || typeof item.pk === 'number') {
        return String(item.pk)
    }
    if (typeof item.id === 'string') {
        return item.id
    }
    return `s${index}`
}

function toStory(item: unknown, index: number): Story | null {
    if (!isObject(item)) {
        return null
    }

    const images = isObject(item.image_versions2) ? item.image_versions2.candidates : null
    const url = firstUrl(item.video_versions) ?? firstUrl(images)

    if (url === null) {
        return null
    }

    return {
        id: pickId(item, index),
        type: item.media_type === 2 ? 'video' : 'image',
        url,
        timestamp: typeof item.taken_at === 'number' ? item.taken_at : null,
    }
}

export function formatStories(items: unknown[]): Story[] {
    return items
        .map((item, index) => toStory(item, index))
        .filter((story): story is Story => story !== null)
}