import  { HTMLAttributes } from 'react'
import { twMerge } from 'tailwind-merge'

const Avatar = (props:HTMLAttributes<HTMLDivElement>) => {
    const{className, children, ...otherProps} = props;
  return (
    <div className={twMerge("rounded-full size-20 overflow-hidden border-4 border-blue-500 p-1  bg-neutral-900",className)} {...otherProps}>
        {children}
    </div>
  )
}

export default Avatar