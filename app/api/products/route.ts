import { NextResponse } from 'next/server';

const mockProducts = [
  {
    id: "p1",
    name: "Milk 1L",
    description: "Dairy Product",
    expiresInDays: 2,
    stock: 15,
    barcode: "84729103847"
  },
  {
    id: "p2",
    name: "Fresh Bread",
    description: "Bakery",
    expiresInDays: 5,
    stock: 24,
    barcode: "39482019483"
  },
  {
    id: "p3",
    name: "Apples 1kg",
    description: "Produce",
    expiresInDays: 10,
    stock: 45,
    barcode: "10293847562"
  },
  {
    id: "p4",
    name: "Chicken Breast",
    description: "Meat",
    expiresInDays: -1,
    stock: 0,
    barcode: "58392018475"
  }
];

export async function GET() {
  return NextResponse.json({ products: mockProducts });
}
