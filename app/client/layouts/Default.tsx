import type { ReactNode } from "react";
import { Container } from "~/common/components/Container";

interface DefaultLayoutProps {
  children: ReactNode;
}

export function DefaultLayout({ children }: DefaultLayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <Container>
        {children}
      </Container>
    </div>
  );
}
