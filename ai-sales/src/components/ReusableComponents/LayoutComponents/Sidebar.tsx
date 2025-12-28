'use client';
import React from 'react';
import { usePathname } from 'next/navigation';
import { sidebarData } from '@/lib/data';
import Link from 'next/link';
import Icon from '../Icon';
import { UserButton } from '@clerk/nextjs';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter
} from "@/components/ui/sidebar";
import { cn } from '@/lib/utils';

function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className='text-xs font-semibold uppercase tracking-wide text-muted-foreground'>Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {sidebarData.map((item) => {
                const active = pathname.startsWith(item.link);
                return (
                  <SidebarMenuItem key={item.id}>
                    <SidebarMenuButton asChild className={cn(
                      'group relative rounded-xl px-3 py-2 transition',
                      active ? 'bg-primary/10 text-primary' : 'hover:bg-muted'
                    )}>
                      <Link href={item.link} aria-current={active ? 'page' : undefined} className='flex items-center gap-3'>
                        <span className={cn('flex h-9 w-9 items-center justify-center rounded-lg bg-muted text-foreground transition group-hover:scale-105',
                          active && 'bg-primary/15 text-primary')}>
                          <Icon icon={item.icon} />
                        </span>
                        <span className='hidden text-sm font-semibold sm:inline'>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className='border-t border-border/70 px-3 py-4'>
        <div className='flex items-center justify-between rounded-xl bg-muted/60 px-3 py-2'>
          <span className='text-xs font-medium text-muted-foreground'>Account</span>
          <UserButton />
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}

export default AppSidebar;
