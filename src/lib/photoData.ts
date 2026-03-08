import sports1 from "@/assets/sports-1.jpg";
import sports2 from "@/assets/sports-2.jpg";
import sports3 from "@/assets/sports-3.jpg";
import sports4 from "@/assets/sports-4.jpg";
import sports5 from "@/assets/sports-5.jpg";
import sports6 from "@/assets/sports-6.jpg";
import sports7 from "@/assets/sports-7.jpg";
import sports8 from "@/assets/sports-8.jpg";

export interface Photo {
  id: string;
  src: string;
  title: string;
  category: string;
  price: number;
  aspectRatio: "portrait" | "landscape";
}

export const photos: Photo[] = [
  { id: "1", src: sports1, title: "The Slam Dunk", category: "Basketball", price: 49, aspectRatio: "portrait" },
  { id: "2", src: sports2, title: "Perfect Strike", category: "Soccer", price: 39, aspectRatio: "landscape" },
  { id: "3", src: sports3, title: "Full Speed", category: "Track & Field", price: 39, aspectRatio: "landscape" },
  { id: "4", src: sports4, title: "The Serve", category: "Tennis", price: 49, aspectRatio: "portrait" },
  { id: "5", src: sports5, title: "Rain Game", category: "Football", price: 45, aspectRatio: "landscape" },
  { id: "6", src: sports6, title: "Deep Dive", category: "Swimming", price: 55, aspectRatio: "landscape" },
  { id: "7", src: sports7, title: "Fight Night", category: "Boxing", price: 49, aspectRatio: "portrait" },
  { id: "8", src: sports8, title: "Mountain Stage", category: "Cycling", price: 45, aspectRatio: "landscape" },
];
