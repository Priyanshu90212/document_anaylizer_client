'use client';
import DocChatBox from '@/components/docChatBox'
import SummaryPoints from '@/components/summaryPoints';
import React from 'react'

const Page = () => {
  return (
    <div className='grid grid-cols-2'>
        <DocChatBox/>
        <SummaryPoints/>
    </div>
  )
}

export default Page