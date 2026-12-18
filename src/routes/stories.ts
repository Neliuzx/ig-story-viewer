import { Router, type Request, type Response } from 'express'
import type { Status } from '../types.js'
import { getStories } from '../stories/get-stories.js'
import { InstagramError } from '../instagram/client.js'

const USERNAME = /^[a-zA-Z0-9._]{1,30}$/

export const storiesRouter = Router()

storiesRouter.get('/api/stories/:username', async (req: Request<{ username: string }>, res: Response<Status>) => {
    const username = req.params.username.trim().replace('@', '').toLowerCase()

    if (!USERNAME.test(username)) {
        return res.status(400).json({ ok: false, errMessage: 'Invalid username' })
    }

    try {
        const stories = await getStories(username)
        return res.json({ ok: true, username, stories })
    } catch (err) {
        if (err instanceof InstagramError && err.status === 404) {
            return res.status(404).json({ ok: false, errMessage: 'Account not found' })
        }
        if (err instanceof InstagramError) {
            return res.status(502).json({ ok: false, errMessage: `Instagram refused the request (${err.status})` })
        }
        console.error(err)
        return res.status(500).json({ ok: false, errMessage: 'Internal error' })
    }
})