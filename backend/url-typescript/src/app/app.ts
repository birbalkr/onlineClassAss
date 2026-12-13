import express from 'express'
import urlRoutes from '../router/urls.routes.js'

const app = express()

app.use(express.json())

app.use("/api/url", urlRoutes)


export default app