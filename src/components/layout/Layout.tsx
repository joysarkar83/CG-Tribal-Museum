import type { ReactNode } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

interface LayoutProps {
  children: ReactNode;
  backgroundStyle?: React.CSSProperties;
  footerClassName?: string;
}

export function Layout({ children, backgroundStyle, footerClassName }: LayoutProps) {
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden" style={backgroundStyle}>
      <Navbar />
      {children}
      <Footer className={footerClassName} />
    </div>
  );
}
