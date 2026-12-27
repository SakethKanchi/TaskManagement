import { Prisma } from "@prisma/client";
import prisma from "@/app/utils/connect";
import { auth } from "@clerk/nextjs";
import { NextResponse } from "next/server"

export async function DELETE(
    res: Request,
    { params }: { params: { id: string } }
) {
    try {
        const { userId } = auth();
        const { id } = params;

        if (!userId) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const task = await prisma.task.delete({
            where: { id, userId },
        });
        return NextResponse.json(task);
    } catch (error) {
        if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
            return NextResponse.json({ error: "Task not found" }, { status: 404 });
        }
        console.error("Error mutating task");
        return NextResponse.json({ error: "Error deleting task" }, { status: 500 })
    }
}