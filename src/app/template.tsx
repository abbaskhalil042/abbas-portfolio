import { InkObserver } from "@/components/InkObserver";

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <div className="page-in">
      <InkObserver />
      {children}
    </div>
  );
}
