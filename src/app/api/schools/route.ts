// src/app/api/schools/route.ts
import { NextResponse } from "next/server";
import connection from "@/db/db";
import fs from "fs";
import path from "path";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();

    const name = formData.get("name") as string;
    const address = formData.get("address") as string;
    const city = formData.get("city") as string;
    const state = formData.get("state") as string;
    const contact = formData.get("contact") as string;
    const email_id = formData.get("email_id") as string;
    const imageFile = formData.get("image") as File | null;

    // validations
    if (!name || !address || !city || !state || !contact || !email_id) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 });
    }

    let imagePath: string | null = null;
    if (imageFile) {
      const bytes = await imageFile.arrayBuffer();
      const buffer = Buffer.from(bytes);

      const uploadDir = path.join(process.cwd(), "public", "schoolImages");
      if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

      const fileName = `school_${Date.now()}_${imageFile.name}`;
      const filePath = path.join(uploadDir, fileName);

      fs.writeFileSync(filePath, buffer);
      imagePath = `/schoolImages/${fileName}`;
    }

    await connection.execute(
      "INSERT INTO schools (name, address, city, state, contact, image, email_id) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [name, address, city, state, contact, imagePath, email_id]
    );

    return NextResponse.json({ message: "School added successfully" }, { status: 201 });
  } catch (error: unknown) {
    console.error("Error adding school:", error);
    return NextResponse.json({ error: "Failed to add school" }, { status: 500 });
  }
}

export async function GET() {
  try {
    const [rows] = await connection.execute("SELECT * FROM schools ORDER BY state DESC");
    return NextResponse.json(rows, { status: 200 });
  } catch (error: unknown) {
    console.error("Error fetching schools:", error);
    return NextResponse.json({ error: "Failed to fetch schools" }, { status: 500 });
  }
}
