import { NextResponse } from 'next/server';

const mockAlerts = [
  {
    id: "a1",
    risk: "RED",
    confidence: 94,
    title: "Suspicious activity",
    zone: "Electronics",
    timestamp: new Date(Date.now() - 5 * 60000).toISOString(),
    status: "New",
  },
  {
    id: "a2",
    risk: "ORANGE",
    confidence: 82,
    title: "Loitering",
    zone: "Pharmacy",
    timestamp: new Date(Date.now() - 15 * 60000).toISOString(),
    status: "New",
  },
  {
    id: "a3",
    risk: "YELLOW",
    confidence: 65,
    title: "Multiple items taken",
    zone: "Groceries",
    timestamp: new Date(Date.now() - 45 * 60000).toISOString(),
    status: "Under review",
  }
];

export async function GET() {
  return NextResponse.json({ alerts: mockAlerts });
}
