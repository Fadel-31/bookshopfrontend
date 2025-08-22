// app/api/books/[id]/route.js
import { NextResponse } from "next/server";

// Example "database"
const books = [
  { id: 1, title: "The Great Gatsby", author: "F. Scott Fitzgerald", price: 10, image: "/images/book2.png" },
  { id: 2, title: "1984", author: "George Orwell", price: 12, image: "/images/book3.png" },
  { id: 3, title: "To Kill a Mockingbird", author: "Harper Lee", price: 15, image: "/images/book4.png" },
];

export async function GET(req, { params }) {
  const { id } = params;
  const book = books.find((b) => b.id === parseInt(id));

  if (!book) {
    return NextResponse.json({ error: "Book not found" }, { status: 404 });
  }

  return NextResponse.json(book);
}
