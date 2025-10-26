import { Star} from 'lucide-react'
import React from 'react'
import Button from './Button'

const Hero = () => {
  return (
   <section className='py-15'>
    <div className='container flex justify-center items-center flex-col'>
      <div className='flex items-center gap-1 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full px-4 py-1 text-neutral-950 font-semibold'>
        <Star className='text-yellow-300 w-4 h-4'/>
        <span >$7.5 seed round raised</span>
      </div>
      <h1 className='text-6xl font-medium text-center mt-6 md:text-7xl lg:text-8xl'>Imapctful design,<br/> created effotlessly</h1>
      <p className='text-xl  text-white/50 text-center mt-8  '>
        Design tools shouldn&apos;t slow you down. layers
        powerful <br/>features with an intuitive inteface that
        in your creative flow.
      </p>
      <form className='flex border border-white/15 rounded-full p-1 mt-8'>
        <input type="email"
          name="email" 
            placeholder='Enter your email'
            className='bg-transparent px-4 outline-none'
            />
        <Button type="submit"
          variant='primary'
          className='whitespace-nowrap'
          size='sm'
          >Sign up</Button>
      </form>
    </div>
   </section>
  )
}

export default Hero