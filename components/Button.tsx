import { HTMLAttributes } from "react"
import { cva } from "class-variance-authority"
const classes = cva('border rounded-full h-12 px-3 font-medium ',{
  variants:{
    variant:{
      primary:"bg-lime-400 text-neutral-900 border-lime-400 transition ease-in-out hover:bg-lime-300",
      secondry:"border-white text-white bg-transparnet transition ease-in-out hover:bg-lime-400 hover:text-black",
    }
  }
})
const Button = (props:{variant:"primary"| "secondry"}& HTMLAttributes<HTMLButtonElement>) => {
  const{variant,className, ...otherProps} = props;
  return (
    <button
    className={classes({
      variant,
      className
    })}
    {...otherProps}
    />
  )
}

export default Button