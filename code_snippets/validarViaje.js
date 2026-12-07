/**
 * Fragmento de muestra · BEGUP digital
 * Valida un viaje en la máquina Point: acepta el QR de la app (token firmado
 * que vence a los 45 s) o el código del carnet, y descuenta 1 boleto.
 * Depende de utilidades internas (lib/) que no se incluyen en esta muestra.
 */

import { route, readBody, requireFields, HttpError, check } from "../../lib/http.js";
import { db } from "../../lib/supabase.js";
import { requireChofer } from "../../lib/auth.js";
import { verify } from "../../lib/token.js";
import { getSaldo, periodoActual } from "../../lib/begup.js";

const ANTI_DOBLE_SEG = 60; // evita descontar dos veces la misma lectura

/**
 * POST /api/viajes/validar  { codigo, sentido: 'ida'|'vuelta', interno }
 * codigo = token del QR de la app, o "CARNET:XXXXXXXX" (QR impreso / NFC del carnet).
 * Lo usa la máquina Point del chofer. Solo descuenta boletos BEGUP.
 */
export default route({
    async POST(req) {
        requireChofer(req);
        const body = readBody(req);
        requireFields(body, ["codigo", "sentido"]);
        if (!["ida", "vuelta"].includes(body.sentido)) throw new HttpError(400, "Sentido inválido.");

        const sb = db();
        const codigo = String(body.codigo).trim();
        let estudiante;
        let medio;

        if (codigo.toUpperCase().startsWith("CARNET:")) {
            medio = "carnet";
            const carnet = codigo.slice(7).trim().toUpperCase();
            estudiante = check(await sb.from("estudiantes").select("*").eq("carnet_codigo", carnet).maybeSingle());
            if (!estudiante) throw new HttpError(404, "Carnet no registrado.");
            if (estudiante.carnet_bloqueado) throw new HttpError(409, "Carnet bloqueado por el titular. Pedile el QR de la app.");
        } else {
            medio = "qr";
            const data = verify(codigo, "qr");
            if (!data) throw new HttpError(401, "QR vencido o inválido. Pedile que lo actualice.");
            estudiante = check(await sb.from("estudiantes").select("*").eq("id", data.sid).maybeSingle());
            if (!estudiante) throw new HttpError(404, "Estudiante no encontrado.");
        }

        const tramite = check(
            await sb.from("tramites").select("estado").eq("estudiante_id", estudiante.id).eq("periodo", periodoActual()).maybeSingle(),
        );
        if (tramite?.estado !== "aprobado") throw new HttpError(409, "No tiene el BEGUP vigente. Se cobra pasaje común.");

        const { saldo } = await getSaldo(sb, estudiante.id);
        if (saldo <= 0) throw new HttpError(409, "No le quedan boletos este mes. Se cobra pasaje común.");

        const desde = new Date(Date.now() - ANTI_DOBLE_SEG * 1000).toISOString();
        const reciente = check(
            await sb.from("movimientos").select("id").eq("estudiante_id", estudiante.id).eq("tipo", "viaje").gte("created_at", desde).limit(1),
        );
        if (reciente.length) throw new HttpError(409, "Lectura repetida: este boleto ya se descontó hace menos de un minuto.");

        const mov = check(
            await sb
                .from("movimientos")
                .insert({
                    estudiante_id: estudiante.id,
                    tipo: "viaje",
                    cantidad: 1,
                    detalle: estudiante.tramo,
                    sentido: body.sentido,
                    medio,
                    interno: body.interno ? String(body.interno).slice(0, 10) : null,
                })
                .select("created_at")
                .single(),
        );

        return {
            ok: true,
            estudiante: { nombre: estudiante.nombre, nivel: estudiante.nivel },
            medio,
            sentido: body.sentido,
            saldo: saldo - 1,
            hora: mov.created_at,
        };
    },
});