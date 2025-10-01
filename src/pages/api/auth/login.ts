import { prisma } from "@/lib/prisma";
import bcrypt from "bcrypt";
import { NextApiRequest, NextApiResponse } from "next";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") return res.status(405).end();

  const { email, password, role } = req.body; // role = "client" o "freelancer"

  try {
    const user =
      role === "client"
        ? await prisma.client.findUnique({ where: { email } })
        : await prisma.freelancer.findUnique({ where: { email } });

    if (!user) return res.status(401).json({ error: "Usuario no encontrado" });

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(401).json({ error: "Contraseña incorrecta" });

    res.status(200).json({ user, role });
  } catch (err) {
    res.status(400).json({ error: "Error en login", details: err });
  }
}
