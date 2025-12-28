'use client';
import React from 'react';
import { usePathname, useRouter } from 'next/navigation';
import CreateWebinar from '../CreateWebinar';
import { User } from '@/lib/type';
import { ArrowLeft, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Icon from '../Icon';
import { cn } from '@/lib/utils';

type HeaderProps = { user: User };

function Header({ user }: HeaderProps) {
  const pathname = usePathname();
  const router = useRouter();
  const pathLabel = pathname === '/' ? 'Dashboard' : pathname.split('/')[1]?.replace('-', ' ') || 'Dashboard';
  const showBack = pathname.includes('/pipeline');

  return (
    <div className='sticky top-0 z-20 flex w-full items-center justify-between gap-4 border-b border-border/70 bg-background/85 px-4 py-4 backdrop-blur supports-[backdrop-filter]:backdrop-blur-md'>
      <div className='flex items-center gap-3'>
        {showBack ? (
          <Button size='icon' variant='ghost' onClick={() => router.push('/webinars')} aria-label='Back to webinars'>
            <ArrowLeft className='h-4 w-4' />
          </Button>
        ) : null}
        <div className='flex flex-col gap-1'>
          <div className='inline-flex items-center gap-2'>
            <span className='inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary'>
              {pathLabel}
            </span>
            <span className='text-sm text-muted-foreground'>Signed in as {user.name || 'user'}</span>
          </div>
          <p className='text-base font-semibold text-foreground'>Welcome back!</p>
        </div>
      </div>

      <div className='flex items-center gap-3'>
        <div className={cn('hidden sm:flex items-center gap-2 rounded-full bg-secondary/60 px-3 py-2 text-sm font-medium text-foreground shadow-sm')}>
          <Icon icon={Zap} />
          <span>Boost your next session</span>
        </div>
        <CreateWebinar />
      </div>
    </div>
  );
}

export default Header;
