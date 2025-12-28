import Link from 'next/link';

export default function Home() {
  return (
    <main className='min-h-screen bg-gradient-to-br from-background via-background to-secondary/30'>
      <div className='mx-auto flex max-w-6xl flex-col gap-12 px-6 py-16 sm:px-10 lg:px-14 lg:py-20'>
        <div className='flex flex-col gap-6 text-center sm:text-left'>
          <span className='inline-flex items-center gap-2 self-center rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold text-primary sm:self-start'>
            Elevate every webinar
          </span>
          <h1 className='text-4xl font-bold leading-tight text-foreground sm:text-5xl lg:text-6xl'>
            Convert audiences into customers with smarter webinars.
          </h1>
          <p className='max-w-3xl text-base text-muted-foreground sm:text-lg'>
            Plan, host, and analyze high-converting sessions with AI-powered tools, actionable insights, and streamlined lead capture built into your workflow.
          </p>
          <div className='flex flex-col items-center gap-4 sm:flex-row sm:items-start'>
            <Link
              href='/sign-up'
              className='inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 text-base font-semibold text-primary-foreground shadow-md transition hover:shadow-lg hover:brightness-105'
            >
              Get started free
            </Link>
            <Link
              href='/sign-in'
              className='inline-flex items-center justify-center rounded-lg border border-input px-6 py-3 text-base font-semibold text-foreground transition hover:bg-muted'
            >
              Already have an account?
            </Link>
          </div>
        </div>

        <section className='grid gap-6 rounded-2xl border border-border/60 bg-card/70 p-6 shadow-lg backdrop-blur sm:grid-cols-2 lg:grid-cols-3'>
          {[{
            title: 'Launch quickly',
            desc: 'Spin up polished webinars with templates, AI nudges, and guided checklists.',
            badge: 'Speed'
          }, {
            title: 'Engage live',
            desc: 'Chat controls, CTAs, and breakout routing keep attendees focused and converting.',
            badge: 'Engagement'
          }, {
            title: 'Measure & iterate',
            desc: 'Unified analytics for attendance, CTA clicks, and follow-ups to inform your next event.',
            badge: 'Insights'
          }].map((item) => (
            <div key={item.title} className='rounded-xl border border-border/60 bg-background/70 p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md'>
              <span className='inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary'>{item.badge}</span>
              <h3 className='mt-3 text-xl font-semibold text-foreground'>{item.title}</h3>
              <p className='mt-2 text-sm text-muted-foreground'>{item.desc}</p>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}
