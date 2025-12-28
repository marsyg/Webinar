import React from 'react'
import { Webinar } from '@prisma/client'
import Link from 'next/link'
import Image from 'next/image'
import { Rows3, Calendar, Clock, ArrowUpRight } from 'lucide-react'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

type Props = {
    webinar: Webinar
}

function WebinarCard({ webinar }: Props) {
    const start = webinar.startTime ? new Date(webinar.startTime) : null
    const dateText = start ? start.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) : 'TBD'
    const timeText = start ? start.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' }) : ''
    const hasThumb = Boolean(webinar.thumbnail)

    return (
        <Card className='group relative flex w-full flex-col overflow-hidden rounded-2xl border-border/70 bg-card/80 shadow-sm transition hover:-translate-y-1 hover:shadow-lg'>
            <div className='relative h-40 w-full overflow-hidden bg-gradient-to-br from-primary/15 via-secondary/10 to-background'>
                {hasThumb ? (
                    <Image
                        src={webinar.thumbnail as string}
                        alt={webinar.title}
                        fill
                        className='object-cover'
                    />
                ) : (
                    <div className='absolute inset-0 flex items-center justify-center text-sm text-muted-foreground'>
                        No cover image
                    </div>
                )}
                <div className='absolute left-3 top-3 flex items-center gap-2 rounded-full bg-background/80 px-3 py-1 text-xs font-semibold text-foreground shadow-sm'>
                    <Calendar className='h-4 w-4 text-primary' />
                    <span>{dateText}</span>
                    {timeText ? <span className='text-muted-foreground'>• {timeText}</span> : null}
                </div>
            </div>

            <CardHeader className='space-y-2'>
                <div className='flex items-start justify-between gap-3'>
                    <div className='flex-1'>
                        <CardTitle className='text-lg leading-tight line-clamp-2'>{webinar.title}</CardTitle>
                        <p className='mt-1 text-sm text-muted-foreground line-clamp-2'>{webinar.description || 'No description yet.'}</p>
                    </div>
                    <Link href={`/webinars/${webinar.id}/pipelines`} className='hidden sm:inline-flex'>
                        <Button size='icon' variant='ghost' className='h-9 w-9'>
                            <Rows3 className='h-4 w-4' />
                        </Button>
                    </Link>
                </div>
                {webinar.tags?.length ? (
                    <div className='flex flex-wrap gap-2'>
                        {webinar.tags.slice(0, 3).map((tag) => (
                            <Badge key={tag} variant='secondary' className='rounded-full px-3 py-1 text-xs'>
                                {tag}
                            </Badge>
                        ))}
                        {webinar.tags.length > 3 && (
                            <Badge variant='outline' className='rounded-full px-3 py-1 text-xs'>+{webinar.tags.length - 3}</Badge>
                        )}
                    </div>
                ) : null}
            </CardHeader>

            <CardContent className='pt-0'>
                <div className='flex items-center gap-3 text-sm text-muted-foreground'>
                    <Clock className='h-4 w-4 text-primary' />
                    <span>CTA: {webinar.ctaLabel || 'Not set'}</span>
                </div>
            </CardContent>

            <CardFooter className='flex items-center justify-between pt-0'>
                <Link href={`/live-webinar/${webinar.id}`} className='flex items-center gap-1 text-sm font-semibold text-primary hover:underline'>
                    Join live <ArrowUpRight className='h-4 w-4' />
                </Link>
                <Link href={`/webinars/${webinar.id}/pipelines`}>
                    <Button variant='outline' size='sm' className='gap-2'>
                        Pipelines <Rows3 className='h-4 w-4' />
                    </Button>
                </Link>
            </CardFooter>
        </Card>
    )
}

export default WebinarCard