/////////    NODE JS    ///////////
// import http from 'http';

// const server = http.createServer((req, res) => {
//     if(req.url === '/'){
//         res.writeHead(200, {'Content-Type': 'text/plain'});
//         res.end('Welcome to the Home Page!\n');
//     }else if(req.url === '/about'){
//         res.writeHead(200, {'Content-Type': 'text/plain'});
//         res.end('Welcome to the About Page!\n');
//     }else{
//         res.writeHead(404, {'Content-Type': 'text/plain'});
//         res.end('404 Not Found\n');
//     }
// });

// server.listen(3000, () => {
//     console.log('Server is running on http://localhost:3000');
// });

/////////      EXPRESS JS      ///////////
import express from "express";
const app = express();
app.use(express.json());
// app.[http method]('[route]', (req, res) => {
//     res.send('[response]');
// });

// let users = [
//   { id: 1, name: "Rahul", department: "IT", salary: 50000 },
//   { id: 2, name: "Priya", department: "HR", salary: 45000 },
//   { id: 3, name: "Amit", department: "Finance", salary: 60000 },
//   { id: 4, name: "Sneha", department: "Marketing", salary: 55000 },
//   { id: 5, name: "Arjun", department: "Sales", salary: 48000 },
// ];

// app.get("/users", (req, res) => {
//   res.send(users);
// });

// app.get("/users/:id", (req, res) => {
//     let id = req.params.id;
//     let newUser = users.find((user) => user.id == id);
//     if(newUser){
//         res.send(newUser);
//     }else{
//         res.status(404).send({ message: "User not found" });
//     }
// });



// app.get("/search", (req, res) => {
//   let query = req.query;
//   let results = users.filter((user) => {
//     return (
//       user.name.toLowerCase().includes(query.name.toLowerCase()) ||
//       user.department.toLowerCase().includes(query.department.toLowerCase())
//     );
//   });
//   res.send(query);
// console.log(req.query);
// });

// app.post("/", (req, res) => {
//   let data = req.body;
//   data = JSON.stringify(data);
//   res.send({ data });
//   console.log(data);
//   res.send("Welcome to the Home Page! Post");
// });

app.get("/", (req, res) => {
  res.send("<h1>Welcome to the Home Page!</h1>");
});

app.get("/about", (req, res) => {
  res.send("Welcome to the About Page!");
});

app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});
