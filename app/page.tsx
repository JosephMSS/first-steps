import { Navbar } from "@/components/navbar/navbar";
export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <span className="text-5xl">Hello World</span>
      <Navbar className="max-h-16" />
      <div></div>
    </div>
  );
}
