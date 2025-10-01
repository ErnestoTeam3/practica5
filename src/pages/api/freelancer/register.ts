import { prisma } from "@/lib/prisma";
import bcrypt from "bcrypt";
import { NextApiRequest, NextApiResponse } from "next";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") return res.status(405).end();

  const { name, profilePic, skills, email, password } = req.body;

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    const freelancer = await prisma.freelancer.create({
      data: { name, profilePic, skills, email, password: hashedPassword },
    });

    res.status(200).json(freelancer);
  } catch (err) {
    res.status(400).json({ error: "Error al registrar freelancer", details: err });
  }
}
