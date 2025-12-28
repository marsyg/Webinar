import React from 'react';
import { SignIn } from '@clerk/nextjs';

function Page() {
  return (
    <div className='min-h-screen bg-gradient-to-br from-background via-background to-secondary/30 flex items-center justify-center px-4 py-10'>
      <div className='w-full max-w-4xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-center'>
        <div className='hidden lg:flex flex-col gap-4 text-foreground'>
          <span className='inline-flex w-fit items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary'>Welcome back</span>
          <h1 className='text-3xl font-bold leading-tight lg:text-4xl'>Sign in to keep building high-converting webinars.</h1>
          <p className='text-muted-foreground text-base'>Access your dashboard, manage sessions, and track attendees with AI-powered insights.</p>
          <div className='rounded-xl border border-border/70 bg-muted/40 p-4 text-sm text-muted-foreground'>
            Tip: use the same email you registered with to sync your existing webinars.
          </div>
        </div>

        <div className='mx-auto w-full max-w-md rounded-2xl border border-border/70 bg-card/80 p-6 shadow-xl backdrop-blur'>
          <SignIn appearance={{ elements: { formButtonPrimary: 'bg-primary hover:bg-primary/90' } }} />
        </div>
      </div>
    </div>
  );
}

export default Page;
