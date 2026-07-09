import logoUrl from "../assets/logo.svg";
import logoIconUrl from "../assets/logo-icon.svg";

type LogoProps = {
  compact?: boolean;
};

export function Logo({ compact = false }: LogoProps) {
  return (
    <img
      className={compact ? "logo logo-compact" : "logo"}
      src={compact ? logoIconUrl : logoUrl}
      alt="Excel Top Dicas"
    />
  );
}
