export type RawCandidate = {
    url: string
}

export type RawVideoVersion = {
    url: string
}

export type RawItem = {
    pk?: string
    id?: string
    media_type: number
    taken_at?: number
    video_versions?: RawVideoVersion[]
    image_versions2?: {
        candidates: RawCandidate[]
    }
}

export type RawReel = {
    id?: string
    items?: RawItem[]
}

export type RawReelsMediaResponse = {
    reels_media?: RawReel[]
    reels?: Record<string, RawReel>
}

export type RawWebProfileInfoResponse = {
    data?: {
        user?: {
            id: string
        }
    }
}