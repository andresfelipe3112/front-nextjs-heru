'use client';

import { lazy, ReactNode } from 'react';

// next
import { usePathname } from 'next/navigation';

// material-ui
const Header = lazy(() => import('./Header'));
const FooterBlock = lazy(() => import('./FooterBlock'));

// project-imports
import Loader from 'components/Loader';
import { useGetMenuMaster } from 'api/menu';

// ==============================|| LAYOUTS - STRUCTURE ||============================== //

interface Props {
  children: ReactNode;
}

export default function SimpleLayout({ children }: Props) {
  const { menuMasterLoading } = useGetMenuMaster();


  if (menuMasterLoading) return <Loader />;

  return (
    <>
      {children}
    </>
  );
}
