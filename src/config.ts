function requireEnv(variable: string): string {
    const value: string | undefined = process.env[variable]
    if (value === undefined || value === '') {
        throw new Error(`${variable} is missing in .env`)
    }
    return value
}

function checkPort(port: string | undefined): number {
    const value = Number(port ?? '3002')
    if (!Number.isInteger(value) || value < 1 || value > 65535) {
        throw new Error(`invalid PORT in .env: "${port}"`)
    }
    return value
}

type IgCookies = {
    sessionId: string
    csrfToken: string
    dsUserId: string
    igDid: string
    datr?: string
}

function buildCookieHeader(cookies: IgCookies): string {
    const parts: string[] = [
        `sessionid=${cookies.sessionId}`,
        `csrftoken=${cookies.csrfToken}`,
        `ds_user_id=${cookies.dsUserId}`,
        `ig_did=${cookies.igDid}`,
    ]
    if (cookies.datr) {
        parts.push(`datr=${cookies.datr}`)
    }
    return parts.join('; ')
}

const cookies: IgCookies = {
    sessionId: requireEnv('IG_SESSION_ID'),
    csrfToken: requireEnv('IG_CSRF_TOKEN'),
    dsUserId: requireEnv('IG_DS_USER_ID'),
    igDid: requireEnv('IG_DID'),
    datr: process.env.IG_DATR || undefined,
}

export const config = {
    port: checkPort(process.env.PORT),
    cookieHeader: buildCookieHeader(cookies),
    csrfToken: cookies.csrfToken,
}


console.log('[config] Cookies loaded')