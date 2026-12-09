import express from "express";
import avventureRouter from "./routers/avventureRouter.js";
import episodiRouter from "./routers/episodiRouter.js";
import notFound from "./middlewares/notFound.js";
import errorHandler from "./middlewares/errorHandler.js";
import cors from "cors";

const server = express();
const port = process.env.PORT || 3000;

//Middleware per il parsing del corpo delle richieste JSON
server.use(cors({ origin: "http://localhost:5173" }));

server.use(express.static("public"));

server.use(express.json());

server.get("/", (req, res) => {
  res.send("Homepage");
});

//Utilizza il router per gestire le richieste relative alle avventure
server.use("/avventure", avventureRouter);
server.use("/avventure/:slugAvventura/episodi", episodiRouter);

server.use(errorHandler);
server.use(notFound);

server.listen(port, () => {
  console.log("Server in esecuzione su http://localhost:" + port);
});
