import React from 'react';
import { Card } from '@/components/ui/card';
import { OnBoardingSteps } from '@/lib/data';
import { Badge } from '@/components/ui/badge';

function OnBoarding() {
  return (
    <div className='w-full max-w-lg space-y-4 rounded-2xl border border-border/70 bg-card/70 p-5 shadow-md backdrop-blur'>
      <div className='space-y-2'>
        <p className='inline-flex rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary'>Onboarding</p>
        <h2 className='text-2xl font-bold text-foreground'>Get your maximum conversions</h2>
        <p className='text-sm text-muted-foreground'>Follow these quick steps to launch your next webinar with confidence.</p>
      </div>

      <div className='space-y-3'>
        {OnBoardingSteps.map((step, index) => (
          <Card key={step.id} className='flex items-center gap-3 rounded-xl border border-border/60 bg-background/70 p-4 shadow-sm'>
            <div className='flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary'>
              <step.icon className='h-5 w-5' />
            </div>
            <div className='flex flex-1 flex-col'>
              <div className='flex items-center gap-2'>
                <span className='text-base font-semibold text-foreground'>{step.title}</span>
                <Badge variant='secondary'>Step {index + 1}</Badge>
              </div>
              <p className='text-sm text-muted-foreground'>{step.link.replace('/', '').replace('-', ' ') || 'Start'}</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default OnBoarding;
