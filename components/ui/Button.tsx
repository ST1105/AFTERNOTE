type ButtonProps = {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline";
  href?: string;
  className?: string;
};

const variants = {
  primary:
    "bg-primary text-white hover:bg-primary-dark shadow-md shadow-primary/20",
  secondary:
    "bg-secondary text-white hover:bg-secondary-dark shadow-md shadow-secondary/20",
  outline:
    "border-2 border-primary text-primary hover:bg-primary hover:text-white",
};

export function Button({
  children,
  variant = "primary",
  href,
  className = "",
}: ButtonProps) {
  const classes = `inline-block rounded-full px-8 py-3 text-center font-medium transition-all duration-200 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${variants[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return <button className={classes}>{children}</button>;
}
