import React from 'react'
import Image from 'next/image'
import logo from "@/public/images/logo.svg"
import { Menu } from 'lucide-react'
import Link from 'next/link';
import Button from './Button';
const navLinks = [
    { label: "Home", href: "#" },
    { label: "Features", href: "#features" },
    { label: "Integrations", href: "#integrations" },
    { label: "FAQs", href: "#faqs" },
];
const Navbar = () => {
  return (
    <nav className='py-10'>
        <div className=' container mx-auto flex justify-between items-center gap-10 px-6 py-2 border border-gray-600 rounded-full max-w-2xl md:max-w-4xl'>
             <Link 
             href="/">
            <Image src={logo} alt="logo-image" width={90} height={90} />
            </Link>
            <div  className='flex justify-between items-center gap-4 sm:hidden md:flex'>
                {navLinks.map((link)=>(
                    <Link key={link.label} href={link.href} 
                    className='text-md font-semibold ttransition-all duration-200  hover:text-lime-400'
                    >
                    {link.label}
                    </Link>
                ))}
            </div>
            <div>
                <Menu className='w-20 h-5  md:hidden '/>
            </div>
             <div className=' hidden  md:flex gap-2 w-auto h-auto'>
                <Button variant='secondary'> Log in </Button>
                <Button variant='primary'>Sign up</Button>
            </div>
        </div>
    </nav>
  )
}

export default Navbar