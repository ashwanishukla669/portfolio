import { IconType } from "react-icons";

type SocialItem = {
  icon: IconType;
  href: string;
  label?: string;
  target?: string;
};

type SocialIconsProps = {
  items: SocialItem[];
  size?: number;  
};

export const SocialIcons = ({ items, size = 16 }: SocialIconsProps) => {
  return (
    <div className="flex gap-3 ">
      {items.map(({ icon: Icon, href, label, target }, index) => (
        <a
          key={index}
          href={href}
          target={target}         
          rel={target === "_blank" ? "noopener noreferrer" : undefined}
          aria-label={label}
          className="w-11 h-11 flex items-center justify-center rounded-full
                     border border-white/20 text-white/80
                     hover:border-accent hover:text-accent transition-colors"
        >
          <Icon size={size} strokeWidth={1.5} />
        </a>
      ))}
    </div>
  );
};
