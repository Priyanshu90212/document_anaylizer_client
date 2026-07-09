'use client';

import { Image } from 'antd'
import LogoImg from '@/asset/logo.png';
const Logo = () => {
  return (
    <div>
       <Image className='w-20! h-18!' preview={false} src={LogoImg.src}/>
    </div>
  )
}

export default Logo