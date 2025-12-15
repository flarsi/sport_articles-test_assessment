import Link from 'next/link';
import { ReactNode } from 'react';

interface PageLayoutProps {
  title: string;
  actions?: ReactNode;
  children: ReactNode;
}

export function PageLayout({ title, actions, children }: PageLayoutProps) {
  return (
    <div className="container">
      <header className="page-header">
        <div>
          <h1>{title}</h1>
          <p className="subtitle">
            <Link href="/">Sports Articles</Link>
          </p>
        </div>
        {actions && <div className="actions">{actions}</div>}
      </header>
      {children}
    </div>
  );
}
