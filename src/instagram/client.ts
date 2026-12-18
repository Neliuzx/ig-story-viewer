import { config } from '../config.js'

const IG_HEADERS: Record<string, string> = {
    'User-Agent': 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.2 Mobile/15E148 Safari/604.1',
    Accept: '*/*',
    'Accept-Language': 'en-US,en;q=0.9',
    'X-IG-App-ID': '936619743392459',
    'X-ASBD-ID': '198387',
    'X-IG-WWW-Claim': '0',
    'X-Requested-With': 'XMLHttpRequest',
    Origin: 'https://www.instagram.com',
    'Sec-Fetch-Dest': 'empty',
    'Sec-Fetch-Mode': 'cors',
    'Sec-Fetch-Site': 'same-origin',
}

export class InstagramError extends Error {
    status: number

    constructor(status: number, message: string) {
        super(message)
        this.name = 'InstagramError'
        this.status = status
    }
}

export async function igFetch(path: string, referer: string = 'https://www.instagram.com/'): Promise<unknown> {
    const res = await fetch(`https://www.instagram.com${path}`, {
        headers: {
            ...IG_HEADERS,
            Cookie: config.cookieHeader,
            'X-CSRFToken': config.csrfToken,
            Referer: referer,
        },
        signal: AbortSignal.timeout(20_000),
    })

    if (!res.ok) {
        throw new InstagramError(res.status, `Instagram returned ${res.status} for ${path}`)
    }

    const data: unknown = await res.json()
    return data
}

