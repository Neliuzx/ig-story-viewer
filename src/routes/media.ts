import { Router, type Request, type Response } from 'express'
import { Readable } from 'node:stream'
import type { ReadableStream as NodeReadableStream } from 'node:stream/web'

const ALLOWED_MEDIA_HOST = /(^|\.)(cdninstagram\.com|fbcdn\.net|instagram\.com)$/i
const FORWARDED_HEADERS = ['content-type', 'content-length', 'content-range', 'accept-ranges']

export const mediaRouter = Router()

mediaRouter.get('/api/media', async (req: Request<{}, unknown, unknown, { url?: string }>, res: Response) => {
    let target: URL
    try {
        target = new URL(String(req.query.url ?? ''))
    } catch {
        return res.status(400).json({ error: 'Invalid url' })
    }

    if (target.protocol !== 'https:' || !ALLOWED_MEDIA_HOST.test(target.hostname)) {
        return res.status(403).json({ error: 'Host not allowed' })
    }

    try {
        const headers: Record<string, string> = {
            'User-Agent': 'Mozilla/5.0',
            Referer: 'https://www.instagram.com/',
        }
        if (req.headers.range) {
            headers.Range = req.headers.range
        }

        const upstream = await fetch(target, { headers, signal: AbortSignal.timeout(20_000) })
        if (!upstream.ok || !upstream.body) {
            return res.status(502).end()
        }

        res.status(upstream.status)
        for (const name of FORWARDED_HEADERS) {
            const value = upstream.headers.get(name)
            if (value) {
                res.setHeader(name, value)
            }
        }
        res.setHeader('Cache-Control', 'public, max-age=3600')

        Readable.fromWeb(upstream.body as unknown as NodeReadableStream)
            .on('error', () => res.destroy())
            .pipe(res)
    } catch {
        return res.status(504).end()
    }
})