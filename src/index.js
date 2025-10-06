import express from "express";
import { PORT } from "./config/users.config.js";

import userRoutes from './routes/users.routes.js';

const app = express();

app.use('/api', userRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
