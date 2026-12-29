import type { ReactNode } from 'react';

import Header from '../organisms/Header';

import './PageTemplate.scss';

interface PageTemplateProps {
  children: ReactNode;
  onSearch: (value: string) => void;
}

function PageTemplate({
  children,
  onSearch,
}: PageTemplateProps) {
  return (
    <div className="page-template">
      <Header onSearch={onSearch} />

      <main className="page-template__content">
        {children}
      </main>
    </div>
  );
}

export default PageTemplate;