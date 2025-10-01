import { prisma } from "@/lib/prisma";
import { NextApiRequest, NextApiResponse } from "next";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "PUT") return res.status(405).end();

  const { id, name, profilePic, skills } = req.body;

  try {
    const freelancer = await prisma.freelancer.update({
      where: { id },
      data: { name, profilePic, skills },
    });

    res.status(200).json(freelancer);
  } catch (err) {
    res.status(400).json({ error: "Error al actualizar perfil", details: err });
  }
}
