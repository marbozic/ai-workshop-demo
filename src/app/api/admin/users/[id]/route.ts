import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "../../../../../lib/auth";
import { prisma } from "../../../../../lib/prisma";

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // Require admin authentication
    await requireAdmin();

    const { id } = await params;
    const body = await request.json();
    const { role, deactivated } = body;

    // Validation
    if (role !== undefined && role !== "USER" && role !== "ADMIN") {
      return NextResponse.json(
        { error: "Role must be USER or ADMIN" },
        { status: 400 }
      );
    }

    if (deactivated !== undefined && typeof deactivated !== "boolean") {
      return NextResponse.json(
        { error: "deactivated must be a boolean" },
        { status: 400 }
      );
    }

    // Check if user exists
    const existingUser = await prisma.user.findUnique({
      where: { id },
    });

    if (!existingUser) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // Build update data
    const updateData: { role?: "USER" | "ADMIN"; deactivated?: boolean } = {};
    if (role !== undefined) updateData.role = role;
    if (deactivated !== undefined) updateData.deactivated = deactivated;

    // Update user
    const updatedUser = await prisma.user.update({
      where: { id },
      data: updateData,
      select: {
        id: true,
        email: true,
        role: true,
        deactivated: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    return NextResponse.json({ user: updatedUser });
  } catch (error: any) {
    if (error.message === "Unauthorized" || error.message.includes("Forbidden")) {
      return NextResponse.json(
        { error: error.message },
        { status: error.message.includes("Forbidden") ? 403 : 401 }
      );
    }

    console.error("Update user error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

