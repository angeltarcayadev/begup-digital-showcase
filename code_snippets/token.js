/**
 * Fragmento de muestra · BEGUP digital
 * Firma y verifica los tokens de la sesión y del QR con HMAC-SHA256,
 * sin guardarlos en la base. El secreto vive solo en las variables de entorno.
 */

import crypto from "node:crypto";
import { HttpError } from "./http.js";

/**
 * Tokens firmados con HMAC-SHA256 (sin base de datos):
 *   base64url(JSON) + "." + firma
 * Se usan para la sesión del estudiante (t: 'session') y para el QR que se renueva (t: 'qr').
 */
function secret() {
    const s = process.env.APP_SECRET;
    if (!s || s.length < 16) throw new HttpError(500, "Falta APP_SECRET (mínimo 16 caracteres)");
    return s;
}

const hmac = (data) => crypto.createHmac("sha256", secret()).update(data).digest("base64url");

export function sign(payload, ttlSeconds) {
    const body = Buffer.from(JSON.stringify({ ...payload, exp: Math.floor(Date.now() / 1000) + ttlSeconds })).toString("base64url");
    return `${body}.${hmac(body)}`;
}

export function verify(token, type) {
    if (typeof token !== "string" || !token.includes(".")) return null;
    const [body, sig] = token.split(".");
    const expected = hmac(body);
    if (!sig || sig.length !== expected.length) return null;
    if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null;

    let data;
    try { data = JSON.parse(Buffer.from(body, "base64url").toString("utf8")); } catch { return null; }
    if (!data.exp || data.exp < Date.now() / 1000) return null;
    if (type && data.t !== type) return null;
    return data;
}