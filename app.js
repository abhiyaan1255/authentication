import express from "express";
import router from "./router.js";
import cors from "cors"
import cookieParser from "cookie-parser";
import requestIp from "request-ip"
const app = express();

app.use(cors({
     origin: "http://localhost:5173", 
    credentials: true,
}))
app.use(cookieParser())
app.use(requestIp.mw())
app.get("/", (req, res) => {
  res.send("Hello World");
});
app.use(express.json())
app.use(router)

app.listen(4000, () => console.log("Server running on 4000"));