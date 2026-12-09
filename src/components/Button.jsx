export const Button = ({
    className = "",
    size = "default",
    children,
    ...props
}) => {
    const baseClasses =
        "relative overflow-hidden rounded-full bg-primary font-medium text-primary-foreground transition hover:bg-primary/85 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ";
    const sizeClasses = {
        sm: "px-4 py-2 text-sm",
        default: "px-5 py-2.5 text-sm",
        lg: "px-6 py-3 text-base",
    };

    return (
        <button
            type="button"
            className={`${baseClasses} ${sizeClasses[size] ?? sizeClasses.default} ${className}`}
            {...props}
        >
            <span className="relative flex cursor-pointer items-center justify-center gap-2 text-primary-foreground">
                {children}
            </span>
        </button>
    );
};
export default Button;