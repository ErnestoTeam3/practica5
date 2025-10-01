import { prisma } from "@/lib/prisma";
import { NextApiRequest, NextApiResponse } from "next";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "PUT") return res.status(405).end();

  const { id, companyName, projectName, profilePic, projectDesc } = req.body;

  try {
    const client = await prisma.client.update({
      where: { id },
      data: { companyName, projectName, profilePic, projectDesc },
    });

    res.status(200).json(client);
  } catch (err) {
    res.status(400).json({ error: "Error al actualizar perfil", details: err });
  }
}
