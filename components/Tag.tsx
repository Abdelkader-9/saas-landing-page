import { Plus } from 'lucide-react'
import { Over_the_Rainbow } from 'next/font/google'
import React, { HTMLAttributes } from 'react'
import { twMerge } from 'tailwind-merge'

const Tag = (props:HTMLAttributes<HTMLDivElement>) => {
    const {className,children,...otherProps}=props
  return (
    <div className={twMerge("flex items-center justify-center gap-2 border border-lime-400 text-lime-400 rounded-full  uppercase text-sm px-2 py-1 mb-2 w-[30%] ",className)}
    {...otherProps}
    >
        <Plus className="w-4 h-4" />
        <span > {children}</span>
        </div>
  )
}

export default Tag