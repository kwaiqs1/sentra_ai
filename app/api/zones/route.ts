import { NextResponse } from 'next/server';

const mockZones = [
  { id: "z1", name: "ENTRANCE", peopleCount: 5, activeAlerts: 0, avgTime: "0:45", status: "normal" },
  { id: "z2", name: "ELECTRONICS", peopleCount: 3, activeAlerts: 1, avgTime: "3:20", status: "alert" },
  { id: "z3", name: "TICKET OFFICE", peopleCount: 8, activeAlerts: 0, avgTime: "2:10", status: "normal" },
  { id: "z4", name: "GROCERIES", peopleCount: 12, activeAlerts: 0, avgTime: "5:30", status: "normal" },
  { id: "z5", name: "PHARMACY", peopleCount: 2, activeAlerts: 1, avgTime: "4:00", status: "warning" },
  { id: "z6", name: "WAREHOUSE", peopleCount: 1, activeAlerts: 0, avgTime: "1:00", status: "locked" },
];

export async function GET() {
  return NextResponse.json({ zones: mockZones });
}
