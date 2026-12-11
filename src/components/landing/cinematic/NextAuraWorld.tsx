import type { ReactNode } from "react";

interface NextAuraWorldProps {
  children: ReactNode;
}

export function NextAuraWorld({ children }: NextAuraWorldProps) {
  return (
    <div className="nextaura-editorial relative min-h-screen w-full selection:bg-violet-200 selection:text-slate-900">
      <div className="relative z-10 w-full overflow-hidden">{children}</div>
    </div>
  );
}
