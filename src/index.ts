import { app } from './app.js'
import { config } from './config.js'

app.listen(config.port, () => {
    console.log(`[server] http://localhost:${config.port}`)
})