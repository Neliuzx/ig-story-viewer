import { igFetch, InstagramError } from './client.js'
import { isObject } from '../lib/is-object.js'


export function extractUserId(data: unknown): string | null {
    if (!isObject(data) || !isObject(data.data)) {
        return null
    }

    const user = data.data.user
    if (!isObject(user)) {
        return null
    }

    if (typeof user.id !== 'string') {
        return null
    }

    return user.id
}

export async function getUserId(username: string): Promise<string> {
    const path = `/api/v1/users/web_profile_info/?username=${encodeURIComponent(username)}`
    const referer = `https://www.instagram.com/${username}/`

    const data = await igFetch(path, referer)
    const userId = extractUserId(data)

    if (userId === null) {
        throw new InstagramError(404, `User not found: ${username}`)
    }

    return userId
}