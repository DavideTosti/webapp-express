import express from "express";
//controllers
import {
  episodiDestroy,
  episodiIndex,
  episodiShow,
  episodiStore,
  episodiUpdate,
} from "../controllers/episodiController.js";
import upload from "../middlewares/upload.js";

const router = express.Router({ mergeParams: true }); //mergeParams: true permette di accedere ai parametri dell'URL padre

//INDEX (Read) - lista degli episodi
router.get("/", episodiIndex);

//SHOW (Read) - dettaglio di uno specifico episodio
router.get("/:slugEpisodio", episodiShow);

//STORE (Create) - creazione di un nuovo episodio
router.post("/", upload.single("immagineEpisodio"), episodiStore);

//UPDATE (Update) - modifica di uno specifico episodio
router.patch(
  "/:slugEpisodio",
  upload.single("immagineEpisodio"),
  episodiUpdate,
);

//DESTROY (Destroy) - eliminazione di uno specifico episodio
router.delete("/:slugEpisodio", episodiDestroy);

export default router;
