import express from "express";
import dotenv from "dotenv";
import mailRoutes from "./routes/mailRoutes.js";
import morgan from 'morgan';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';

dotenv.config();

const app = express();

app.use(morgan('dev'));
app.use(cors());
app.use(helmet());
app.use(express.json());

const limiter = rateLimit({
  windowMs: 60 * 1000, // كل دقيقة
  max: 5, // ٥ requests في الدقيقة
  message: {
    status: 429,
    message: 'Too many requests, please try again later.',
  },
});

app.use('/send-email', limiter);

app.use("/send-email", mailRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
