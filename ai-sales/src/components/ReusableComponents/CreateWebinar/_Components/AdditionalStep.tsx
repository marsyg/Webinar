'use client'
import React from 'react'
import useWebinarStore from '@/store/useWebinarStore'

import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Input } from '@/components/ui/input'
import { Info } from 'lucide-react'
import { cn } from '@/lib/utils'

function AdditionalStep() {
    const { formData, updateAdditionalInfo, getStepValidationErrors } = useWebinarStore()
    const { lookChat, couponCode, couponEnabled } = formData.additionalInfo ?? {}

    const errors = getStepValidationErrors('additionalInfo')

    return (
        <div className='space-y-8'>
            <div className='flex items-center justify-between rounded-lg border border-border/70 bg-muted/40 p-4'>
                <div>
                    <Label className='text-base font-medium'>Lock chat</Label>
                    <p className='text-sm text-muted-foreground'>Keep chat read-only for attendees to avoid noise.</p>
                </div>
                <Switch
                    id='lock-chat'
                    onCheckedChange={(checked) => updateAdditionalInfo('lookChat', checked)}
                    checked={lookChat || false}
                />
            </div>

            <div className='space-y-4 rounded-lg border border-border/70 bg-muted/40 p-4'>
                <div className='flex items-center justify-between'>
                    <div>
                        <Label htmlFor='coupon-enabled' className='text-base font-medium'>Coupon code</Label>
                        <p className='text-sm text-muted-foreground'>Enable a discount for your attendees.</p>
                    </div>
                    <Switch
                        id='coupon-enabled'
                        onCheckedChange={(checked) => updateAdditionalInfo('couponEnabled', checked)}
                        checked={couponEnabled || false}
                    />
                </div>

                {couponEnabled && (
                    <div className='space-y-2'>
                        <Input
                            id='coupon-code'
                            value={couponCode || ''}
                            onChange={(event) => updateAdditionalInfo('couponCode', event.target.value)}
                            placeholder='Paste or type the code'
                            className={cn(errors.couponCode && 'border-destructive focus-visible:ring-destructive')}
                        />
                        {errors.couponCode && (<p className='text-sm text-destructive'>{errors.couponCode}</p>)}
                        <div className='flex items-start gap-2 text-xs text-muted-foreground'>
                            <Info className='h-4 w-4 mt-0.5' />
                            <p>Share this code in follow-up emails or during the live session to boost conversions.</p>
                        </div>
                    </div>
                )}
            </div>

        </div>
    )
}

export default AdditionalStep