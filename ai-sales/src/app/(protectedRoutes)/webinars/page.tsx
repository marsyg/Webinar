
import React from 'react'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { HomeIcon, Webcam } from 'lucide-react'
import PageHeader from '@/components/ReusableComponents/LayoutComponents/PageHeader'
import { onAuthenticateUser } from '@/actions/auth'
import { redirect } from 'next/navigation'
import { getWebinarBypresnterId } from '@/actions/webinar'
import WebinarCard from './_components/WebinarCard'
import { Webinar } from '@prisma/client'
import CreateWebinar from '@/components/ReusableComponents/CreateWebinar'
type Props = {}

const page = async (props: Props) => {
    const userExist = await onAuthenticateUser();
    if (!userExist.user) {
        redirect('/sign-in');
    }

    const webinars = await getWebinarBypresnterId(userExist.user.id);
    return (
        <Tabs
            defaultValue='all'
            className='w-full flex flex-col gap-8 '>
            <PageHeader
                leftIcon={<HomeIcon className='h-4 w-4' />}
                mainIcon={<Webcam className='h-5 w-5' />}
                rightIcon={<Webcam className='h-4 w-4' />}
                heading="Your webinars, at a glance"
                placeholder="Search webinars">
                <div className='flex flex-wrap items-center gap-3'>
                    <TabsList className='bg-transparent space-x-2'>
                        <TabsTrigger value='all' className='bg-secondary/70 data-[state-active]:bg-primary data-[state-active]:text-primary-foreground px-6 py-3'>All</TabsTrigger>
                        <TabsTrigger value='upcoming' className='bg-secondary/70 data-[state-active]:bg-primary data-[state-active]:text-primary-foreground px-6 py-3'>Upcoming</TabsTrigger>
                        <TabsTrigger value='ended' className='bg-secondary/70 data-[state-active]:bg-primary data-[state-active]:text-primary-foreground px-6 py-3'>Ended</TabsTrigger>
                    </TabsList>
                    <CreateWebinar />
                </div>
            </PageHeader>
            <TabsContent value='all' className='w-full grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 place-items-center place-content-start gap-x-6 gap-y-10'>
                {webinars?.length ? (
                    webinars.map((webinar: Webinar, index: number) => (
                        <WebinarCard key={index} webinar={webinar} />
                    ))
                ) : (
                    <div className='w-full col-span-full h-[240px] flex flex-col justify-center items-center gap-3 text-primary font-semibold text-2xl bg-muted/40 rounded-lg border border-dashed border-primary/40'>
                        <p>No webinars yet</p>
                        <p className='text-base font-normal text-muted-foreground mt-1'>Kick off your first session to start collecting leads.</p>
                        <CreateWebinar />
                    </div>
                )}
            </TabsContent>

        </Tabs >
    )
}

export default page