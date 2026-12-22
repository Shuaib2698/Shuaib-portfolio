// src/app/api/portfolio/route.js
import { NextResponse } from "next/server";
import { portfolioStore } from "@/app/utils/dataStorage";

export const dynamic = "force-dynamic";

export async function GET() {
  const data = portfolioStore.get();
  return NextResponse.json(data);
}

export async function POST(request) {
  const authCookie = request.cookies.get("adminAuth");
  if (!authCookie || authCookie.value !== "true") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { section, data } = await request.json();
    const allowedSections = [
      "hero",
      "about",
      "experiences",
      "projects",
      "skills",
      "contact",
      "achievements",
    ];

    if (!allowedSections.includes(section)) {
      return NextResponse.json({ error: "Invalid section" }, { status: 400 });
    }

    const updated = portfolioStore.updateSection(section, data);
    if (!updated) {
      return NextResponse.json({ error: "Failed to save data" }, { status: 500 });
    }

    return NextResponse.json({ success: true, data: updated[section] });
  } catch (error) {
    console.error("Portfolio save error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}