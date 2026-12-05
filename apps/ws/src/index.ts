import { prismaClient } from "@repo/db/client";
import { WebSocketServer } from "ws";

const wss = new WebSocketServer({ port: 3001 });

wss.on("connection", async (ws : any) => {
    
    ws.send("Welcome to the WebSocket server!");
    await prismaClient.user.create({
        data: {
            name: Math.random().toString(),
            password: Math.random().toString()
        }
    })
   console.log("Client connected");
});