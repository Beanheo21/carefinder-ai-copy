import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva } from "class-variance-authority";

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        // .btn-3d (see index.css) gives solid-fill buttons a chunky raised
        // edge that depresses on press — the literal "3D button" feel.
        default:
          "btn-3d bg-primary text-primary-foreground hover:bg-primary/90",
        destructive:
          "btn-3d bg-destructive text-destructive-foreground hover:bg-destructive/90",
        // The highest-visibility variant, reserved for life-safety CTAs like "Call 911" —
        // a slow breathing glow (see .pulse-glow-red in index.css) combined with the
        // same 3D press feel, so it reads as both urgent and unmistakably tappable.
        emergency:
          "btn-3d bg-red-600 text-white font-bold ring-2 ring-red-300 hover:bg-red-700 pulse-glow-red",
        outline:
          "btn-3d-outline border-2 border-input bg-background hover:border-primary/50 hover:bg-accent hover:text-accent-foreground",
        secondary:
          "btn-3d bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "active:scale-[0.97] hover:bg-accent hover:text-accent-foreground",
        link: "active:scale-[0.97] text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 px-3 text-xs",
        lg: "h-10 px-8",
        icon: "h-9 w-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

const Button = React.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : "button"
  return (
    (<Comp
      className={cn(buttonVariants({ variant, size, className }))}
      ref={ref}
      {...props} />)
  );
})
Button.displayName = "Button"

export { Button, buttonVariants }
