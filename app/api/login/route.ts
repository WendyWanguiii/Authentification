import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectToDB } from "@/lib/db";
import User from "@/models/User";

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    await connectToDB();

    const user = await User.findOne({ email });

    if (!user) {
      return NextResponse.json(
        { message: "Invalid credentials (User not found)" },
        { status: 401 } 
      );
    }

    const isPasswordMatch = await bcrypt.compare(password, user.password);

    if (!isPasswordMatch) {
      return NextResponse.json(
        { message: "Invalid credentials (Wrong password)" },
        { status: 401 }
      );
    }
    return NextResponse.json({
      success: true,
      message: "Login successful! Welcome back.",
      user: { email: user.email }
    });

  } catch (error: any) {
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}