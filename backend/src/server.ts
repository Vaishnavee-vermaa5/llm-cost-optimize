import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import intakeRouter from './routes/intake'

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use('/api/intake',intakeRouter)


app.get("/", (req, res) => {
 res.json({
    message:'LLM Cost Optimizer Backend is running!'
 })
});


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});