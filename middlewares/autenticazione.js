import { claimEquals } from "express-oauth2-jwt-bearer";
import { auth } from "express-oauth2-jwt-bearer";

//verifica del token di autenticazione (jwt valido, non scaduto)
export const checkJWT = auth({
  issuerBaseURL: `https://${process.env.AUTH_DOMAIN}/`,
  audience: process.env.AUTH_AUDIENCE,
});

//validazione user, autenticato e autorizzato
export const isOwner = claimEquals("sub", process.env.USER_ID);
