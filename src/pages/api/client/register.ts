import { prisma } from "@/lib/prisma";
import bcrypt from "bcrypt";
import { NextApiRequest, NextApiResponse } from "next";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") return res.status(405).end();

  const { companyName, projectName, profilePic, projectDesc, email, password } = req.body;

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    const client = await prisma.client.create({
      data: { companyName, projectName, profilePic, projectDesc, email, password: hashedPassword },
    });

    res.status(200).json(client);
  } catch (err) {
    res.status(400).json({ error: "Error al registrar cliente", details: err });
  }
}
