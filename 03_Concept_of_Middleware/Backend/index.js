import express from "express";
import cors from "cors";
const app = express();
app.use(express.json());

// let password = "123456";
// app.use((req , res, next) => {
//   let authHeader = req.body.password;
//   if (authHeader !== password) {
//     return res.status(401).json({"error": "Invalid password"});
//   }
//   next();
// });

app.get("/", (req, res) => {
  res.set("x-userName", "alok");
  res.removeHeader("X-Powered-By");
  res.json({ name: "John", age: 30, city: "New York" });
});

// app.post("/", (req, res) => {
//   let data = req.body;
//   console.log(data);
//   res.status(201).send({"message": "Data received successfully"});
// });

app.post("/", (req, res) => {
  let data = req.body;
  console.log(data);

  res.json({ message: "Data received successfully" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
