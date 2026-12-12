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
import { checkJWT, isOwner } from "../middlewares/autenticazione.js";

const router = express.Router({ mergeParams: true }); //mergeParams: true permette di accedere ai parametri dell'URL padre

//INDEX (Read) - lista degli episodi
router.get("/", episodiIndex);

//SHOW (Read) - dettaglio di uno specifico episodio
router.get("/:slugEpisodio", episodiShow);

//STORE (Create) - creazione di un nuovo episodio
router.post(
  "/",
  checkJWT,
  isOwner,
  upload.single("immagineEpisodio"),
  episodiStore,
);

//UPDATE (Update) - modifica di uno specifico episodio
router.patch(
  "/:slugEpisodio",
  checkJWT,
  isOwner,
  upload.single("immagineEpisodio"),
  episodiUpdate,
);

//DESTROY (Destroy) - eliminazione di uno specifico episodio
router.delete("/:slugEpisodio", checkJWT, isOwner, episodiDestroy);

export default router;
