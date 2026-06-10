import { Link } from 'react-router-dom';

const styles = {
  primary: 'bg-saffron text-white hover:bg-copper',
  secondary: 'bg-ink text-white hover:bg-charcoal',
  ghost: 'bg-white/10 text-white ring-1 ring-white/40 hover:bg-white/20',
  outline: 'bg-transparent text-ink ring-1 ring-ink/20 hover:bg-ink hover:text-white',
};

function Button({ children, to, href, variant = 'primary', className = '', ...props }) {
  const classes = `focus-ring inline-flex items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-bold transition disabled:cursor-not-allowed disabled:opacity-60 ${styles[variant]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}

export default Button;
