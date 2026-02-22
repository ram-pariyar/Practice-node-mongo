const express = require("express");
const users = require("./MOCK_DATA.json");
const fs = require("fs");

const app = express();
const PORT = 8000;

app.use(express.urlencoded({ extended: false }));

app.use((req, res, next) => {
  fs.appendFile("./log.txt", `\n${Date.now()} ${req.method}`, (err, data) => {
    next();
  });
});

//returning html docs for browser rendering
app.get("/users", (req, res) => {
  const html = `
  <ul> 
  ${users.map((user) => `<li>${user.first_name}<li>`).join("")}
  </ul>`;
  res.send(html);
});

//Rest API
app.get("/api/users", (req, res) => {
  return res.json(users);
});

app
  .route("/api/users/:id")
  .get((req, res) => {
    const id = Number(req.params.id);
    const user = users.find((user) => user.id === id);
    if (!user) return res.status(404).json({ error: "user not found" });
    return res.json(user);
  })
  .patch((req, res) => {
    //TO edit  delete with id
    return res.json({ status: "pending" });
  })
  .delete((req, res) => {
    //TO delete  delete with id
    return res.json({ status: "pending" });
  });

app.post("/api/users", (req, res) => {
  const body = req.body;
  let idUser = users.length + 1;
  if (
    !body ||
    !body.first_name ||
    !body.last_name ||
    !body.gender ||
    !body.email ||
    !body.job_title
  ) {
    return res.status(401).json({ status: "all fields required" });
  }
  users.push({ ...body, id: idUser });
  fs.writeFile("./MOCK_DATA.json", JSON.stringify(users), (err, data) => {
    return res.status(201).json({ stats: "success", id: users.length });
  });
});

app.listen(PORT, () => console.log(`Server Started`));

//http://localhost:8000/?name=Ram
