const form = document.querySelector('#search-form')
const input = document.querySelector('#username')
const statusText = document.querySelector('#status')
const list = document.querySelector('#stories')

const mediaUrl = (url) => `/api/media?url=${encodeURIComponent(url)}`

function formatTime(timestamp) {
    if (timestamp === null) {
        return ''
    }
    return new Date(timestamp * 1000).toLocaleString('fr-FR', {
        day: '2-digit',
        month: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
    })
}

function renderStory(story) {
    const item = document.createElement('li')

    const time = document.createElement('span')
    time.className = 'time'
    time.textContent = formatTime(story.timestamp)

    let media
    if (story.type === 'video') {
        media = document.createElement('video')
        media.controls = true
        media.playsInline = true
        media.preload = 'metadata'
    } else {
        media = document.createElement('img')
        media.alt = ''
        media.loading = 'lazy'
    }
    media.src = mediaUrl(story.url)

    item.append(time, media)
    return item
}

form.addEventListener('submit', async (event) => {
    event.preventDefault()

    const username = input.value.trim().replace('@', '')
    if (!username) {
        return
    }

    list.replaceChildren()
    statusText.textContent = 'Loading…'

    try {
        const res = await fetch(`/api/stories/${encodeURIComponent(username)}`)
        const data = await res.json()

        if (!data.ok) {
            statusText.textContent = data.errMessage
            return
        }

        if (data.stories.length === 0) {
            statusText.textContent = `@${data.username} has no story right now`
            return
        }

        statusText.textContent = `@${data.username} ${data.stories.length} ${data.stories.length > 1 ? 'stories' : 'story'}`
        for (const story of data.stories) {
            list.appendChild(renderStory(story))
        }
    } catch {
        statusText.textContent = 'Server unreachable'
    }
})