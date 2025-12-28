import { onAuthenticateUser } from '@/actions/auth';
import { redirect } from 'next/navigation';
import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import AppSidebar from '@/components/ReusableComponents/LayoutComponents/Sidebar';
import React from 'react';
import Header from '@/components/ReusableComponents/LayoutComponents/Header';
type Props = {
  children?: React.ReactNode;
};
export const dynamic = 'force-dynamic';
const Layout = async ({ children }: Props) => {
  const userExist = await onAuthenticateUser();
  if (!userExist.user) {
    redirect('/sign-in');
  }

  return (
    <div className='flex min-h-screen bg-background'>
      <SidebarProvider>
        <AppSidebar />
        <div className='flex w-full flex-col'>
          <Header user={userExist.user} />
          <div className='flex w-full flex-col overflow-y-auto'>
            <SidebarTrigger className='self-start px-4 pt-2' />
            <div className='p-4 lg:p-6'>{children}</div>
          </div>
        </div>
      </SidebarProvider>
    </div>
  );
};
export default Layout;
