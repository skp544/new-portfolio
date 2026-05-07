import { motion } from 'framer-motion';

const variants = {
  primary:
    'text-white bg-grad-primary bg-[length:200%_100%] hover:bg-[position:100%_0] shadow-glow',
  outline:
    'text-text-primary border border-border-strong hover:border-accent-violet/60 hover:bg-white/[0.03]',
  ghost: 'text-text-primary hover:bg-white/[0.05]',
};

export function GradientButton({
  as: Tag = 'button',
  variant = 'primary',
  icon: Icon,
  iconRight: IconRight,
  children,
  className = '',
  ...rest
}) {
  return (
    <motion.div
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      className="inline-block"
    >
      <Tag
        className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium tracking-wide transition-all duration-300 ${variants[variant]} ${className}`}
        {...rest}
      >
        {Icon ? <Icon size={16} strokeWidth={2.2} /> : null}
        <span>{children}</span>
        {IconRight ? <IconRight size={16} strokeWidth={2.2} /> : null}
      </Tag>
    </motion.div>
  );
}
