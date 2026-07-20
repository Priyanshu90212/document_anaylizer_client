'use client';
import DocChatBox from '@/components/docChatBox'
import SummaryPoints from '@/components/summaryPoints';
import { Button } from 'antd';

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