import { Navbar } from "@/components/navbar/navbar";

export default function GeneralLayout(props: LayoutProps<"/">) {
  return (
    <>
      <Navbar className="max-h-16" />
      <main className="flex flex-col items-center p-24">
        <span className="text-2xl font-bold">General Layout</span>
        {props.children}
      </main>
    </>
  );
}
