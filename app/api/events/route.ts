import { NextResponse } from 'next/server';

const mockEvents = [
  { id: "e1", icon: "Camera", title: "Motion detected", time: "2 min ago" },
  { id: "e2", icon: "UserCheck", title: "Guard shift started", time: "1 hour ago" },
  { id: "e3", icon: "ShieldAlert", title: "Suspicious bag", time: "3 hours ago" },
  { id: "e4", icon: "Package", title: "Delivery received", time: "5 hours ago" },
  { id: "e5", icon: "DoorOpen", title: "Warehouse opened", time: "6 hours ago" },
];

export async function GET() {
  return NextResponse.json({ events: mockEvents });
}
