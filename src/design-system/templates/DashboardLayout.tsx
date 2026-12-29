import type { ReactNode } from 'react';

import './DashboardLayout.scss';

interface DashboardLayoutProps {
  navigation: ReactNode;
  children: ReactNode;
}

function DashboardLayout({ navigation, children }: DashboardLayoutProps) {
  return (
    <div className="dashboard-layout">
      {navigation}
      <div className="dashboard-layout__content">{children}</div>
    </div>
  );
}

export default DashboardLayout;
