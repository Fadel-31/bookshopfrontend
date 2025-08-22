// app/api/books/route.js
import { NextResponse } from "next/server";

const books = [
  { id: 1, title: "The Great Gatsby", author: "F. Scott Fitzgerald", price: 10, image: "/images/book2.png" },
  { id: 2, title: "1984", author: "George Orwell", price: 12, image: "/images/book3.png" },
  { id: 3, title: "To Kill a Mockingbird", author: "Harper Lee", price: 15, image: "/images/book4.png" },
];

export async function GET() {
  return NextResponse.json(books);
}
