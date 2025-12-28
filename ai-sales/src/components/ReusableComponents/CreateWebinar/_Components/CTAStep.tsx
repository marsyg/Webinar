"use client"
import React from 'react'
import useWebinarStore from '@/store/useWebinarStore'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { X } from 'lucide-react'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { CtaTypeEnum } from '@prisma/client'
import { cn } from '@/lib/utils'

function CTAStep() {
    const [tagInput, setTagInput] = useState('')
    const { formData, updateCTAFields, getStepValidationErrors, addTag, removeTag } = useWebinarStore()

    const { ctaType, ctaLabel, tags } = formData.cta

    const handleAddTag = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter' && tagInput.trim()) {
            e.preventDefault()
            addTag(tagInput.trim())
            setTagInput('')
        }
    }

    const errors = getStepValidationErrors('cta')

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { value, name } = e.target
        updateCTAFields(name as keyof typeof formData.cta, value)
    }

    function handleSelectCTAType(value: string) {
        updateCTAFields('ctaType', value as CtaTypeEnum)
    }

    return (
        <div className="space-y-6">
            <div className='space-y-1'>
                <Label htmlFor='ctaLabel' className={errors.ctaLabel ? 'text-destructive' : ''}>
                    CTA label <span className='text-destructive'>*</span>
                </Label>
                <Input
                    id='ctaLabel'
                    value={ctaLabel || ''}
                    name='ctaLabel'
                    onChange={handleChange}
                    placeholder='Ex: Save your seat'
                    className={cn('pl-3', errors.ctaLabel && 'border-destructive focus-visible:ring-destructive')}
                />
                <p className='text-xs text-muted-foreground'>This appears on your webinar card and live CTA.</p>
                {errors.ctaLabel && <p className='text-sm text-destructive'>{errors.ctaLabel}</p>}
            </div>

            <div className='space-y-2'>
                <Label htmlFor='tags' className={errors.ctaLabel ? 'text-destructive' : ''}>
                    Tags <span className='text-destructive'>*</span>
                </Label>
                <Input
                    onKeyDown={handleAddTag}
                    id='tags'
                    value={tagInput || ''}
                    name='tags'
                    onChange={(e) => setTagInput(e.target.value)}
                    placeholder='Press Enter to add a tag'
                    className={cn('pl-3', errors.ctaLabel && 'border-destructive focus-visible:ring-destructive')}
                />
                {tags?.length ? (
                    <div className='flex flex-wrap gap-2 pt-1'>
                        {tags.map((tag: string, index: number) => (
                            <span
                                key={`${tag}-${index}`}
                                className='flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-sm text-primary'
                            >
                                {tag}
                                <Button
                                    type='button'
                                    size='icon'
                                    variant='ghost'
                                    className='h-6 w-6 text-primary hover:text-primary-foreground hover:bg-primary'
                                    onClick={() => removeTag(tag)}
                                    aria-label={`Remove tag ${tag}`}
                                >
                                    <X className='h-3 w-3' />
                                </Button>
                            </span>
                        ))}
                    </div>
                ) : (
                    <p className='text-xs text-muted-foreground'>Add a few tags to improve discovery and routing.</p>
                )}
            </div>

            <div className='space-y-2'>
                <Label>CTA type</Label>
                <Tabs
                    defaultValue={ctaType || CtaTypeEnum.BOOK_A_CALL}
                    className='w-full'
                >
                    <TabsList className='w-full bg-muted/40 p-1'>
                        <TabsTrigger
                            value={CtaTypeEnum.BOOK_A_CALL}
                            className='w-1/2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground'
                            onClick={() => handleSelectCTAType(CtaTypeEnum.BOOK_A_CALL)}
                        >
                            Book a call
                        </TabsTrigger>
                        <TabsTrigger
                            value={CtaTypeEnum.BUY_NOW}
                            className='w-1/2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground'
                            onClick={() => handleSelectCTAType(CtaTypeEnum.BUY_NOW)}
                        >
                            Buy now
                        </TabsTrigger>
                    </TabsList>
                </Tabs>
                <p className='text-xs text-muted-foreground'>Choose the action you want attendees to take after the webinar.</p>
            </div>
        </div>
    )
}

export default CTAStep

