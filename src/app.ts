import express,{Request,Response} from 'express'
import { connectDB } from './db/send.request.db'
import eventRouter from './routes/eventa.route'
import bookingRouter from './routes/booking.route'
import { config } from 'dotenv'
config()

const app = express()
const PORT = process.env.PORT

app.use(express.json());
await connectDB();
app.use('/event',eventRouter)
app.use('/bookings/reserve',bookingRouter)
app.listen(PORT,()=>console.log('Server runinig on port ',PORT))
