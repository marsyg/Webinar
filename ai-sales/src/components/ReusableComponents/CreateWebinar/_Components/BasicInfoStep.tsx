'use client'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import useWebinarStore from '@/store/useWebinarStore'
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover'
import { Button } from '@/components/ui/button'
import { CalendarIcon, Upload } from 'lucide-react'
import { format } from 'date-fns'
import { Calendar } from '@/components/ui/calendar'
import { toast } from 'sonner'
import { Select, SelectContent, SelectItem, SelectTrigger } from '@/components/ui/select'
import { SelectValue } from '@radix-ui/react-select'
import { cn } from '@/lib/utils'


type Props = {}

function BasicInfoStep({ }: Props) {


  const { formData, updateBasicInfo, getStepValidationErrors } = useWebinarStore()
  const { webinarName, date, time, timeFormat, description } = formData.basicInfo
  const handleTimeFormatChange = (value: string) => {
    updateBasicInfo('timeFormat', value as 'AM' | 'PM')
  }
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target as HTMLInputElement | HTMLTextAreaElement
    updateBasicInfo(name as keyof typeof formData.basicInfo, value)
  }
  const handleDateChange = (newDate: Date | undefined) => {
    updateBasicInfo('date', newDate)
    if (newDate) {
      const today = new Date()
      today.setHours(0, 0, 0,)
      if (newDate < today) {

        toast.error('Webinar has been set in past ')
      }
    }
  }
  const errors = getStepValidationErrors('basicInfo')
  return (
    <div className='space-y-6'>
      <div className='space-y-1'>
        <Label
          htmlFor="webinarName"
          className={errors.webinarName ? 'text-destructive' : ''} >
          Webinar name <span className='text-destructive'>*</span>
        </Label>
        <Input
          id='webinarName'
          name='webinarName'
          value={webinarName || ''}
          onChange={handleChange}
          type="text"
          placeholder='Ex: AI Sales Masterclass'
          className={cn(errors.webinarName && 'border-destructive focus-visible:ring-destructive')}
        />
        <p className='text-xs text-muted-foreground'>Choose a clear, benefit-driven title for higher conversions.</p>
        {errors.webinarName && (
          <p className='text-sm text-destructive'>{errors.webinarName}</p>
        )}
      </div>

      <div className='space-y-1'>
        <Label
          htmlFor="description"
          className={errors.description ? 'text-destructive' : ''} >
          Description <span className='text-destructive'>*</span>
        </Label>
        <Textarea
          id='description'
          name='description'
          value={description || ''}
          onChange={handleChange}
          placeholder='Tell attendees what they will learn and why it matters.'
          className={cn('min-h-[120px]', errors.description && 'border-destructive focus-visible:ring-destructive')}
        />
        <p className='text-xs text-muted-foreground'>Keep it concise (2-3 sentences) and outcome-focused.</p>
        {errors.description && (
          <p className='text-sm text-destructive'>{errors.description}</p>
        )}
      </div>

      <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
        <div className='space-y-2'>
          <Label className={errors.date ? 'text-destructive' : ''}> Date <span className='text-destructive'>*</span> </Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant={'outline'}
                className={cn('w-full justify-start gap-2', !date && 'text-muted-foreground', errors.date && 'border-destructive focus-visible:ring-destructive')}
              >
                <CalendarIcon className='h-4 w-4' />
                {date ? format(date, 'PPP') : 'Select date'}
              </Button>
            </PopoverTrigger>
            <PopoverContent className='w-auto p-0 bg-background border border-input'>
              <Calendar
                mode='single'
                onSelect={handleDateChange}
                selected={date}
                initialFocus
                className='bg-background'
                disabled={(date) => {
                  const today = new Date()
                  today.setHours(0, 0, 0, 0)
                  return date < today
                }}
              />
            </PopoverContent>
          </Popover>
          {errors.date && <p className='text-sm text-destructive'>Select a future date.</p>}
        </div>

        <div className='space-y-2'>
          <Label className={errors.time ? 'text-destructive' : ''}>
            Webinar time <span className='text-destructive'>*</span>
          </Label>
          <div className='flex items-center space-x-2'>
            <Input
              id='time'
              name='time'
              value={time || ''}
              onChange={handleChange}
              type="time"
              className={cn(errors.time && 'border-destructive focus-visible:ring-destructive')}
            />
            <Select
              value={timeFormat}
              onValueChange={handleTimeFormatChange}
            >
              <SelectTrigger className='w-20 bg-background border-input'>
                <SelectValue placeholder='AM' />
              </SelectTrigger>
              <SelectContent className='w-20 bg-background border-input'>
                <SelectItem value='AM'>
                  AM
                </SelectItem>
                <SelectItem value='PM'>
                  PM
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
          {errors.time && <p className='text-sm text-destructive'>Add a start time.</p>}
        </div>
      </div>

      <div className='flex flex-col gap-3 rounded-lg border border-dashed border-border/70 bg-muted/40 p-4'>
        <div className='flex items-center gap-2 text-sm text-muted-foreground'>
          <Upload className='h-4 w-4' />
          Optional: upload a cover image or deck
        </div>
        <Button variant='outline' className='relative w-fit'>
          Upload file
          <Input id='file-upload' type="file" title=" " className='absolute inset-0 cursor-pointer opacity-0' />
        </Button>
      </div>

    </div>
  )
}

export default BasicInfoStep