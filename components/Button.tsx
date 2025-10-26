import { ButtonHTMLAttributes } from "react"
import { cva } from "class-variance-authority"
const classes = cva('border rounded-full h-12 px-3 font-medium text-md md:text-lg',{
  variants:{
    variant:{
      primary:"bg-lime-400 text-neutral-900 border-lime-400 transition-all duration-200 hover:bg-lime-300 transition-transform hover:scale-105 active:scale-95",
      secondary:"border-white/50 text-white bg-transparent  transition-all duration-200 hover:bg-lime-400 hover:text-black transition-transform hover:scale-105 active:scale-95 ",
    },
    size:{
      sm: "h-7",
    },
  }
})
const Button = (props:{variant:"primary"| "secondary";
  size?:"sm" 
}
  & ButtonHTMLAttributes<HTMLButtonElement>) => {
  const{variant,className,size, ...otherProps} = props;
  return (
    <button
    className={classes({
      variant,
      className,
      size,
    })}
    {...otherProps}
    />
  )
}

export default Button