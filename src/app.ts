import express from 'express'
import { storiesRouter } from './routes/stories.js'
import { mediaRouter } from './routes/media.js'

export const app = express()

app.disable('x-powered-by')
app.use(express.static('public'))
app.use(storiesRouter)
app.use(mediaRouter)