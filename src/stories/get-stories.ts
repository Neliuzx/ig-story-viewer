import type { Story } from '../types.js'
import { getUserId } from '../instagram/users.js'
import { getReelItems } from '../instagram/stories.js'
import { formatStories } from './format.js'

export async function getStories(username: string): Promise<Story[]> {
    const userId = await getUserId(username)
    const items = await getReelItems(userId)
    return formatStories(items)
}