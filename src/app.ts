import "reflect-metadata";
import express from "express";
import cors from "cors";

const app = express();
app.use(cors());

const router = express.Router();

app.use('/v1/bookings', router);

router.get('/', (_req, res) => {
  res.send("bookings microservice is runinng...");
})  

process.loadEnvFile();
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Bookings server is running on port: ${PORT}`);
})

export default app;
