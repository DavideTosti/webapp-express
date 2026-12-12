import express from "express";
import {
  avventureDestroy,
  avventureIndex,
  avventureShow,
  avventureStore,
  avventureUpdate,
} from "../controllers/avventureController.js";
import upload from "../middlewares/upload.js";
import { checkJWT, isOwner } from "../middlewares/autenticazione.js";

const router = express.Router();

//INDEX (Read)
router.get("/", avventureIndex);

//SHOW (Read)
router.get("/:slugAvventura", avventureShow);

//STORE (Create)
router.post(
  "/",
  checkJWT,
  isOwner,
  upload.single("immagineAvventura"),
  avventureStore,
);

//UPDATE (Update)
router.patch(
  "/:slugAvventura",
  checkJWT,
  isOwner,
  upload.single("immagineAvventura"),
  avventureUpdate,
);

//DESTROY (Destroy)
router.delete("/:slugAvventura", checkJWT, isOwner, avventureDestroy);

export default router;
