
"use client"

import { Button } from '@/components/ui/button'
import React, { useState } from 'react'

type propType = {
  heading: string,
  buttons: string[]
}

const SelectBtn = ({ heading, buttons }: propType) => {

  const [active,setActive] = useState(0)

  return (
    <div>
      <h3 className='text-zinc-700 mb-1.5'>{heading}</h3>
      <div className='flex gap-x-3'>
        {
          buttons.map((text, idx) => (
            <Button key={idx} variant={'outline'} className={`bg-white ${idx == active && 'border-primary'}`} onClick={() => setActive(idx)}>
              {text}
            </Button>
          ))
        }
      </div>
    </div>
  )
}

export default SelectBtn