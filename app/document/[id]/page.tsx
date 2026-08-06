'use client';
import DocChatBox from '@/components/docChatBox'
import SummaryPoints from '@/components/summaryPoints';
import { Button } from 'antd';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';

const Page = () => {

  return (
    <>
    <div className='grid grid-cols-2 h-[80vh]'>
        <DocChatBox/>
        <SummaryPoints/>
    </div>
    </>
  )
}

export default Page