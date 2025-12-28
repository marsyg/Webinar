import React from 'react'

function Loading() {
  return (
    <div className='min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-secondary/30 px-4'>
      <div className='w-full max-w-md rounded-2xl border border-border/70 bg-card/80 p-6 text-center shadow-lg backdrop-blur'>
        <div className='mx-auto mb-3 h-10 w-10 animate-spin rounded-full border-4 border-primary/20 border-t-primary' />
        <p className='text-sm text-muted-foreground'>Preparing your session...</p>
      </div>
    </div>
  )
}

export default Loading