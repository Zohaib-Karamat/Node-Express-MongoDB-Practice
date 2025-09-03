import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import route from "./routes/dummyRoute.js";

const app = express();
dotenv.config();

const PORT = process.env.PORT;
const MONGO_URL = process.env.MONGO_URL;

app.get("/", (req, res) => {
  res.send(`
        <button onclick="addData()">Add Dummy Data</button>

    <script>
      async function addData() {
        const res = await fetch("/api/create", { method: "POST" });
        const data = await res.json();
        alert(data.message);
      }
    </script>
        `);
});

mongoose.connect(MONGO_URL).then((res) => {
  console.log("DB connected successfully");
});
app.listen(PORT, () => {
  console.log("Server in running on 3000");
});

// app.post()

// const action = async (params) => {
app.use("/api", route);
// }
