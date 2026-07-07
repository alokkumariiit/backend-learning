import express from "express";
import cors from "cors";
const app = express();
app.use(express.json());
app.use(cors({
    origin: "http://localhost:5173"
}));

app.get("/", (req, res) => {
  res.json({"name": "John", "age": 30, "city": "New York"});
});

app.post("/", (req, res) => {
  let data = req.body;
  console.log(data);
  
  res.json({"message": "Data received successfully"});
}); 

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});