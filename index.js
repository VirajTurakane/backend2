import express from "express";
import { config } from "dotenv";
config();

import { todos } from "./db.js";
import { todoValidation } from "./validation.js";

const app = express();
const PORT = process.env.PORT;

//NOTE: Remember
app.use(express.json());

// GET - fetch todos
app.get("/", (req, res) => {
  return res.json({
    success: true,
    todos: todos,
  });
});

// POST - add todo
app.post("/add", (req, res) => {
  const body = todoValidation.safeParse(req.body);
  if (!body.success) {
    return res.json({
      success: false,
      msg: "Invlid Data",
    });
  }

  todos.push(body.data); // Pushes todo into an array

  return res.json({
    todo: body.data,
    success: true,
    message: "Todo added successfully",
  });
});

app.listen(PORT, () => console.log(`Server is running on port : ${PORT}`));
