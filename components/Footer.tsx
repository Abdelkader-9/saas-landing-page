import Link from 'next/link'
import React from 'react'
import logo from "@/public/images/logo.svg"
import Image from 'next/image'
import { Facebook, Instagram, Linkedin, Twitter } from 'lucide-react'
const Footer = () => {
  return (
    <footer className='py-15'>
        <div className='container flex justify-between items-center '>
            <Link href="/">
            <Image src={logo} alt="logo-image" width={120} height={120}/>
            </Link>
            <div className='flex justify-between items-center gap-2'>
                <div className='bg-neutral-950 border border-lime-400 w-10 h-10 rounded-full items-center flex justify-center transition-all duration-300 hover:bg-lime-400 '>
                    <Link href="/"><Facebook className='text-lime-400 hover:text-white'/></Link>
                </div>
                <div className='bg-neutral-950 border border-lime-400 w-10 h-10 rounded-full items-center flex justify-center transition-all duration-300 hover:bg-lime-400'>
                    <Link href="/"><Instagram className='text-lime-400 hover:text-white'/></Link>
                </div>
                <div className='bg-neutral-950 border border-lime-400 w-10 h-10 rounded-full items-center flex justify-center transition-all duration-300 hover:bg-lime-400'>
                    <Link href="/"><Twitter className='text-lime-400 hover:text-white'/></Link>
                </div>
                <div className='bg-neutral-950 border border-lime-400 w-10 h-10 rounded-full items-center flex justify-center transition-all duration-300 hover:bg-lime-400'>
                    <Link href="/"><Linkedin className='text-lime-400 hover:text-white'/></Link>
                </div>
            </div>
        </div>
    </footer>
  )
}

export default Footer