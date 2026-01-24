import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectToDB } from "@/lib/db";
import User from "@/models/User";

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json({ message: "Missing fields" }, { status: 400 });
    }

    await connectToDB();

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return NextResponse.json(
        { message: "Email already registered. Try logging in." },
        { status: 409 } 
      );
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
   

    const newUser = await User.create({
      email,
      password: hashedPassword,
    });

    return NextResponse.json(
      { success: true, message: "User created!", userId: newUser._id },
      { status: 201 }
    );
  } catch (error: any) {

  console.log("Error in /api/register:", error);
  
  if (error.name === "MongooseServerSelectionError") {
    console.error("DETAILED: Your IP is probably not whitelisted in Atlas!");
  }

  return NextResponse.json(
    { success: false, message: error.message || "Internal Server Error" }, 
    { status: 500 }
  );
}
}