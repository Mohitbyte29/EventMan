import express from "express"
import dotenv from "dotenv"
dotenv.config()
import cors from "cors"
import { connectDB } from "./config/db.js";
import { authRouter } from "./routes/auth.routes.js";
import { bookingRouter } from "./routes/booking.routes.js";
import { eventRouter } from "./routes/event.routes.js";

const app = express();
connectDB();

app.use(express.json())
app.use(express.urlencoded({extended: true}))
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}));
app.use('/api/auth', authRouter)
app.use('/api/bookings', bookingRouter)
app.use('/api/events', eventRouter)

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is Listening at PORT ${PORT}`);
})

