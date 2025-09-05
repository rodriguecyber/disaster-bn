import express from 'express'
import connect_db from './config/db' 
import router from './app'
import env from './config/env'

const server = express()
server.use(express.json())

server.use('/api',router)
server.get('/',(req,res)=>{
    res.send('welcome! api is working')
})


const PORT = env.port || 5000
server.listen(PORT,async()=>{
    
    await connect_db()

console.log(`server is running on port ${PORT}`)

})
