import { useId } from "react";

interface LogoOrbytumProps {
  tamanho?: number;
  comNome?: boolean;
  vertical?: boolean;
  classeNome?: string;
  className?: string;
}

export function LogoOrbytum({
  tamanho = 32,
  comNome = false,
  vertical = false,
  classeNome = "text-lg",
  className = "",
}: LogoOrbytumProps) {
  const mascaraId = `orbytum-vao-${useId().replace(/:/g, "")}`;

  const simbolo = (
    <svg
      width={tamanho}
      height={tamanho}
      viewBox="0 0 64 64"
      aria-hidden={comNome ? true : undefined}
      role={comNome ? undefined : "img"}
      aria-label={comNome ? undefined : "Orbytum"}
      className="shrink-0"
    >
      <defs>
        <mask id={mascaraId}>
          <rect width="64" height="64" fill="#fff" />
          <circle cx="46.14" cy="17.86" r="10" fill="#000" />
        </mask>
      </defs>
      <circle cx="32" cy="32" r="20" fill="none" stroke="#ff8c42" strokeWidth="7.5" mask={`url(#${mascaraId})`} />
      <circle cx="46.14" cy="17.86" r="5.5" fill="#ff8c42" />
    </svg>
  );

  if (!comNome) {
    return <span className={`inline-flex ${className}`}>{simbolo}</span>;
  }

  return (
    <span
      className={`inline-flex items-center ${vertical ? "flex-col gap-3" : "gap-2"} ${className}`}
      aria-label="Orbytum"
      role="img"
    >
      {simbolo}
      <span className={`font-marca font-semibold tracking-tight leading-none text-foreground ${classeNome}`}>
        orbytum
      </span>
    </span>
  );
}
