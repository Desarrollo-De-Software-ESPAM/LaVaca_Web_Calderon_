import type { ReactNode } from 'react';

import Logo from '../atoms/Logo';

import './AuthLayout.scss';

interface AuthLayoutProps {
  title: string;
  description: string;
  children: ReactNode;
  footer: ReactNode;
}

function AuthLayout({ title, description, children, footer }: AuthLayoutProps) {
  return (
    <main className="auth-layout">
      <section className="auth-layout__card">
        <div className="auth-layout__header">
          <Logo size={88} />
          <h1>LaVaca</h1>
          <p>Juntos hacemos realidad nuestras metas.</p>
        </div>

        <div className="auth-layout__content">
          <h2>{title}</h2>
          <p>{description}</p>
          {children}
        </div>

        <div className="auth-layout__footer">{footer}</div>
      </section>
    </main>
  );
}

export default AuthLayout;
