export default function Button({ children, variant = 'primary', className = '', ...props }) {
  const variants = {
    primary: 'bg-navy-800 text-white hover:bg-navy-700 shadow-sm',
    secondary: 'bg-white text-navy-800 ring-1 ring-inset ring-steel-200 hover:bg-steel-50',
    subtle: 'bg-navy-50 text-navy-800 hover:bg-navy-100'
  };

  return (
    <button
      className={`focus-ring inline-flex items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-bold transition disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
