import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Smart Ticket FE",
  description: "Front End for Smart Ticket Application",
};

export default function Home() {
  return (
    <div className="flex items-center justify-center h-screen text-4xl font-bold">
      Smart Ticket FE
    </div>
  );
}
