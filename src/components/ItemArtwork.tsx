import { useState } from 'react';
import type { ArtworkKind } from '../types/order';

interface ItemArtworkProps {
  kind: ArtworkKind;
  src?: string;
  alt: string;
  className?: string;
}

export function ItemArtwork({ kind, src, alt, className = '' }: ItemArtworkProps) {
  const [imgError, setImgError] = useState(false);

  if (kind === 'photo' && src && !imgError) {
    return (
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setImgError(true)}
        className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${className}`}
      />
    );
  }

  return (
    <div
      className={`flex h-full w-full items-center justify-center overflow-hidden ${getBackdrop(kind)} ${className}`}
      role="img"
      aria-label={alt}
    >
      {renderIllustration(kind)}
    </div>
  );
}

function getBackdrop(kind: ArtworkKind): string {
  switch (kind) {
    case 'cup-300':
    case 'cup-500':
    case 'cup-700':
      return 'bg-[#F2ECF7]';
    case 'creme-ninho':
    case 'top-leite-po':
    case 'top-leite-cond':
      return 'bg-[#F7F3EA]';
    case 'creme-morango':
    case 'top-morango':
      return 'bg-[#FCEEF3]';
    case 'creme-chocolate':
    case 'creme-avela':
    case 'top-gotas':
      return 'bg-[#F2EBE8]';
    case 'creme-amendoim':
    case 'top-pacoca':
    case 'top-pasta-amendoim':
    case 'top-granola':
      return 'bg-[#F6EFE4]';
    case 'top-banana':
    case 'top-mel':
    case 'drink-laranja':
      return 'bg-[#FDF5E3]';
    case 'top-confete':
      return 'bg-[#F6EFFA]';
    case 'drink-agua':
    case 'drink-agua-gas':
      return 'bg-[#EDF3F7]';
    case 'drink-refri':
      return 'bg-[#F3ECF6]';
    default:
      return 'bg-[#F2ECF7]';
  }
}

function renderIllustration(kind: ArtworkKind) {
  switch (kind) {
    case 'cup-300':
      return <AcaiCupSvg scale={0.82} label="300 ml" layers={1} />;
    case 'cup-500':
      return <AcaiCupSvg scale={0.94} label="500 ml" layers={2} />;
    case 'cup-700':
      return <AcaiCupSvg scale={1.06} label="700 ml" layers={3} />;
    case 'creme-ninho':
      return <CremeBowlSvg fill="#F4EFE1" swirl="#E6DEC8" accent="#FFFDF7" />;
    case 'creme-morango':
      return <CremeBowlSvg fill="#E58CA8" swirl="#CC6B8B" accent="#FAD8E3" />;
    case 'creme-chocolate':
      return <CremeBowlSvg fill="#5C3628" swirl="#422318" accent="#8A5A46" />;
    case 'creme-avela':
      return <CremeBowlSvg fill="#6B3D26" swirl="#4A2717" accent="#A66E4E" hasNut />;
    case 'creme-amendoim':
      return <CremeBowlSvg fill="#C98A42" swirl="#A86D2A" accent="#E6B87A" />;
    case 'top-morango':
      return (
        <svg viewBox="0 0 160 120" className="h-full w-full max-w-[180px]" aria-hidden="true">
          <ellipse cx="80" cy="96" rx="46" ry="8" fill="#E8C6D3" />
          <g transform="translate(46, 28) rotate(-14)">
            <path d="M22 8C36 8 43 24 38 40C33 54 25 60 22 60C19 60 11 54 6 40C1 24 8 8 22 8Z" fill="#D93D5E" />
            <path d="M12 10L22 16L32 10L27 3L22 8L17 3Z" fill="#4F8A47" />
            <circle cx="15" cy="26" r="1.8" fill="#F9D99A" />
            <circle cx="28" cy="26" r="1.8" fill="#F9D99A" />
            <circle cx="21" cy="36" r="1.8" fill="#F9D99A" />
            <circle cx="16" cy="46" r="1.6" fill="#F9D99A" />
            <circle cx="27" cy="46" r="1.6" fill="#F9D99A" />
          </g>
          <g transform="translate(76, 36) rotate(12)">
            <path d="M24 6C38 6 45 24 40 40C35 55 27 60 24 60C21 60 13 55 8 40C3 24 10 6 24 6Z" fill="#E64F6E" />
            <path d="M24 11C33 11 36 25 32 39C29 49 25 54 24 54C23 54 19 49 16 39C12 25 15 11 24 11Z" fill="#FBE6EC" />
            <path d="M24 17C28 17 30 28 28 38C26 44 25 48 24 48C23 48 22 44 20 38C18 28 20 17 24 17Z" fill="#F08AA2" />
            <path d="M14 8L24 14L34 8L29 2L24 6L19 2Z" fill="#5A9A50" />
          </g>
        </svg>
      );
    case 'top-banana':
      return (
        <svg viewBox="0 0 160 120" className="h-full w-full max-w-[180px]" aria-hidden="true">
          <ellipse cx="80" cy="96" rx="46" ry="8" fill="#E8DAB4" />
          <g>
            <ellipse cx="62" cy="70" rx="22" ry="18" fill="#E6B948" />
            <ellipse cx="62" cy="68" rx="19" ry="15" fill="#FBF0C9" />
            <circle cx="62" cy="68" r="2.2" fill="#D4B07A" />
            <ellipse cx="94" cy="74" rx="22" ry="18" fill="#E6B948" />
            <ellipse cx="94" cy="72" rx="19" ry="15" fill="#FBF0C9" />
            <circle cx="94" cy="72" r="2.2" fill="#D4B07A" />
            <ellipse cx="80" cy="48" rx="23" ry="19" fill="#E6B948" />
            <ellipse cx="80" cy="46" rx="20" ry="16" fill="#FFF7D8" />
            <circle cx="80" cy="46" r="2.5" fill="#D4B07A" />
          </g>
        </svg>
      );
    case 'top-granola':
      return (
        <svg viewBox="0 0 160 120" className="h-full w-full max-w-[180px]" aria-hidden="true">
          <ellipse cx="80" cy="95" rx="46" ry="8" fill="#DFD1BA" />
          <path d="M40 60H120C120 82 103 94 80 94C57 94 40 82 40 60Z" fill="#FFFFFF" stroke="#DFD1BA" strokeWidth="2" />
          <circle cx="58" cy="56" r="10" fill="#B87E40" />
          <circle cx="72" cy="50" r="11" fill="#CFA061" />
          <circle cx="90" cy="52" r="10" fill="#A66D32" />
          <circle cx="104" cy="58" r="9" fill="#D9AE73" />
          <circle cx="80" cy="44" r="9" fill="#8C5828" />
          <ellipse cx="66" cy="58" rx="5" ry="3" transform="rotate(-20 66 58)" fill="#E6C694" />
          <ellipse cx="94" cy="46" rx="5" ry="2.8" transform="rotate(24 94 46)" fill="#6C4120" />
          <ellipse cx="82" cy="58" rx="6" ry="3.5" fill="#F0D8AA" />
        </svg>
      );
    case 'top-leite-po':
      return (
        <svg viewBox="0 0 160 120" className="h-full w-full max-w-[180px]" aria-hidden="true">
          <ellipse cx="80" cy="95" rx="46" ry="8" fill="#E3DAC6" />
          <path d="M36 86Q80 18 124 86Z" fill="#FFFDF6" stroke="#EAE2D0" strokeWidth="2" />
          <path d="M52 78Q80 34 108 78Z" fill="#F5EEDB" />
          <path d="M98 32L126 18L130 25L103 40Z" fill="#B48A5A" />
          <ellipse cx="95" cy="39" rx="14" ry="8" transform="rotate(-24 95 39)" fill="#C9A273" />
          <circle cx="48" cy="84" r="2" fill="#FFFDF6" />
          <circle cx="114" cy="84" r="2.2" fill="#FFFDF6" />
        </svg>
      );
    case 'top-leite-cond':
      return (
        <svg viewBox="0 0 160 120" className="h-full w-full max-w-[180px]" aria-hidden="true">
          <ellipse cx="80" cy="96" rx="44" ry="8" fill="#E2DAC8" />
          <path d="M54 34H106C106 34 114 48 114 64C114 82 102 92 80 92C58 92 46 82 46 64C46 48 54 34 54 34Z" fill="#FFFFFF" stroke="#E0D6C0" strokeWidth="2" />
          <path d="M52 58Q68 48 80 56Q94 64 108 55L108 66C108 80 96 88 80 88C64 88 52 80 52 66Z" fill="#F6E9BE" />
          <path d="M62 60C62 68 66 72 68 72C70 72 72 66 72 60Z" fill="#FFF8DD" />
          <ellipse cx="80" cy="34" rx="26" ry="7" fill="#F4E7B6" stroke="#E0D6C0" strokeWidth="2" />
        </svg>
      );
    case 'top-pacoca':
      return (
        <svg viewBox="0 0 160 120" className="h-full w-full max-w-[180px]" aria-hidden="true">
          <ellipse cx="80" cy="95" rx="46" ry="8" fill="#E0D0B6" />
          <rect x="44" y="48" width="44" height="36" rx="6" fill="#C48F55" />
          <ellipse cx="66" cy="48" rx="22" ry="7" fill="#D9A872" />
          <ellipse cx="66" cy="84" rx="22" ry="7" fill="#A8733D" />
          <circle cx="102" cy="78" r="9" fill="#C9965E" />
          <circle cx="116" cy="84" r="6" fill="#B57E46" />
          <circle cx="96" cy="86" r="5" fill="#DFB47F" />
          <circle cx="108" cy="64" r="4" fill="#A8733D" />
        </svg>
      );
    case 'top-gotas':
      return (
        <svg viewBox="0 0 160 120" className="h-full w-full max-w-[180px]" aria-hidden="true">
          <ellipse cx="80" cy="96" rx="46" ry="8" fill="#D9CDC8" />
          <path d="M56 38C56 38 74 62 74 74C74 84 66 90 56 90C46 90 38 84 38 74C38 62 56 38 56 38Z" fill="#4D2C20" />
          <path d="M98 32C98 32 118 58 118 72C118 82 109 89 98 89C87 89 78 82 78 72C78 58 98 32 98 32Z" fill="#3D2016" />
          <path d="M78 50C78 50 92 70 92 80C92 88 86 92 78 92C70 92 64 88 64 80C64 70 78 50 78 50Z" fill="#633A2B" />
          <ellipse cx="50" cy="71" rx="3" ry="6" transform="rotate(15 50 71)" fill="#8A5E4B" opacity="0.55" />
          <ellipse cx="91" cy="68" rx="3" ry="6" transform="rotate(15 91 68)" fill="#7A503F" opacity="0.55" />
        </svg>
      );
    case 'top-confete':
      return (
        <svg viewBox="0 0 160 120" className="h-full w-full max-w-[180px]" aria-hidden="true">
          <ellipse cx="80" cy="96" rx="46" ry="8" fill="#E3D7EE" />
          <circle cx="52" cy="70" r="14" fill="#D64B7A" />
          <circle cx="48" cy="65" r="4" fill="#FFFFFF" opacity="0.45" />
          <circle cx="78" cy="54" r="14" fill="#E8B948" />
          <circle cx="74" cy="49" r="4" fill="#FFFFFF" opacity="0.45" />
          <circle cx="106" cy="70" r="14" fill="#5E9C7B" />
          <circle cx="102" cy="65" r="4" fill="#FFFFFF" opacity="0.45" />
          <circle cx="76" cy="80" r="13" fill="#6A459E" />
          <circle cx="72" cy="75" r="3.5" fill="#FFFFFF" opacity="0.45" />
          <circle cx="104" cy="46" r="11" fill="#E07D4B" />
        </svg>
      );
    case 'top-pasta-amendoim':
      return <CremeBowlSvg fill="#B87A35" swirl="#945D20" accent="#DBAA6E" />;
    case 'top-mel':
      return (
        <svg viewBox="0 0 160 120" className="h-full w-full max-w-[180px]" aria-hidden="true">
          <ellipse cx="80" cy="96" rx="42" ry="8" fill="#E8D8B0" />
          <rect x="52" y="42" width="56" height="48" rx="14" fill="#E8A928" />
          <rect x="60" y="50" width="12" height="30" rx="6" fill="#F8CB60" opacity="0.65" />
          <rect x="58" y="30" width="44" height="12" rx="4" fill="#F3E5C2" stroke="#D8C292" strokeWidth="1.5" />
          <path d="M52 54Q68 62 80 54Q92 46 108 54" fill="none" stroke="#C48312" strokeWidth="3" strokeLinecap="round" />
          <circle cx="96" cy="68" r="3.5" fill="#FBD87A" />
        </svg>
      );
    case 'drink-agua':
      return <BottleSvg waterColor="#C9E5F2" sparkling={false} />;
    case 'drink-agua-gas':
      return <BottleSvg waterColor="#BDE0F0" sparkling />;
    case 'drink-laranja':
      return (
        <svg viewBox="0 0 160 120" className="h-full w-full max-w-[180px]" aria-hidden="true">
          <ellipse cx="80" cy="98" rx="34" ry="7" fill="#EBD7A8" />
          <line x1="92" y1="20" x2="80" y2="54" stroke="#4E1E63" strokeWidth="5" strokeLinecap="round" />
          <path d="M56 38H104L98 92C98 95 92 97 80 97C68 97 62 95 62 92Z" fill="#FFFFFF" stroke="#E0CFA6" strokeWidth="2" />
          <path d="M59 50H101L96 90C96 92 91 94 80 94C69 94 64 92 64 90Z" fill="#F29E2E" />
          <circle cx="98" cy="40" r="14" fill="#E68A1E" />
          <circle cx="98" cy="40" r="11" fill="#FCD684" />
        </svg>
      );
    case 'drink-refri':
      return (
        <svg viewBox="0 0 160 120" className="h-full w-full max-w-[180px]" aria-hidden="true">
          <ellipse cx="80" cy="98" rx="32" ry="7" fill="#DDD0E6" />
          <rect x="54" y="28" width="52" height="68" rx="8" fill="#4E1E63" />
          <rect x="58" y="24" width="44" height="7" rx="3" fill="#D5D0DA" />
          <rect x="58" y="92" width="44" height="6" rx="3" fill="#C4BEC9" />
          <path d="M54 58Q80 46 106 58V74Q80 62 54 74Z" fill="#C84D7C" opacity="0.9" />
          <circle cx="67" cy="42" r="2.2" fill="#FFFFFF" opacity="0.7" />
          <circle cx="92" cy="48" r="1.8" fill="#FFFFFF" opacity="0.6" />
          <circle cx="88" cy="82" r="2.4" fill="#FFFFFF" opacity="0.5" />
        </svg>
      );
    default:
      return <AcaiCupSvg scale={0.94} label="Açaíê" layers={2} />;
  }
}

function AcaiCupSvg({
  scale,
  label,
  layers,
}: {
  scale: number;
  label: string;
  layers: number;
}) {
  return (
    <svg
      viewBox="0 0 180 135"
      className="h-full w-full max-w-[220px] transition-transform duration-300 group-hover:-translate-y-0.5"
      aria-hidden="true"
    >
      <ellipse cx="90" cy="116" rx={36 * scale} ry="7" fill="#DCD0E8" />
      <g transform={`translate(90 70) scale(${scale}) translate(-90 -70)`}>
        {/* Creme de açaí no topo */}
        <path
          d="M52 54C52 38 68 28 90 28C112 28 128 38 128 54Z"
          fill="#4A1A5E"
        />
        <path
          d="M62 42C68 34 80 30 92 31C104 32 114 38 118 46"
          fill="none"
          stroke="#7B4591"
          strokeWidth="4"
          strokeLinecap="round"
        />
        {/* Morango e banana decorativos */}
        <path
          d="M66 36C72 30 80 33 78 42C76 47 70 49 67 45Z"
          fill="#D94868"
        />
        <circle cx="106" cy="40" r="8" fill="#F4D788" />
        {/* Copo */}
        <path
          d="M50 52H130L119 108C118 112 108 114 90 114C72 114 62 112 61 108Z"
          fill="#FFFFFF"
          stroke="#D7C7E4"
          strokeWidth="2.5"
        />
        {/* Camada interna de açaí */}
        <path
          d="M54 57H126L117 104C116 107 106 109 90 109C74 109 64 107 63 104Z"
          fill="#4E1E63"
        />
        {layers >= 2 && (
          <path d="M57 74H123L121 82H59Z" fill="#F4EDE0" opacity="0.92" />
        )}
        {layers >= 3 && (
          <path d="M60 90H120L119 96H61Z" fill="#E8A9C2" opacity="0.9" />
        )}
        {/* Etiqueta limpa no copo */}
        <rect x="68" y="64" width="44" height="22" rx="6" fill="#FFFFFF" />
        <text
          x="90"
          y="79"
          textAnchor="middle"
          fontSize="10"
          fontWeight="700"
          fill="#2B0F36"
          style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
        >
          {label}
        </text>
      </g>
    </svg>
  );
}

function CremeBowlSvg({
  fill,
  swirl,
  accent,
  hasNut = false,
}: {
  fill: string;
  swirl: string;
  accent: string;
  hasNut?: boolean;
}) {
  return (
    <svg viewBox="0 0 160 120" className="h-full w-full max-w-[180px]" aria-hidden="true">
      <ellipse cx="80" cy="96" rx="46" ry="8" fill="#DED6D0" opacity="0.65" />
      <path d="M38 60H122C122 83 104 95 80 95C56 95 38 83 38 60Z" fill="#FFFFFF" stroke="#E0D6CE" strokeWidth="2" />
      <ellipse cx="80" cy="58" rx="42" ry="14" fill={fill} />
      <path d="M56 56C62 46 80 42 94 48C104 52 104 60 92 62C78 64 66 56 76 50" fill="none" stroke={swirl} strokeWidth="5" strokeLinecap="round" />
      <path d="M68 48C74 42 88 42 92 48" fill="none" stroke={accent} strokeWidth="3.5" strokeLinecap="round" />
      {hasNut && (
        <>
          <circle cx="62" cy="58" r="5" fill="#9E6A3A" />
          <circle cx="96" cy="59" r="4.5" fill="#8C592C" />
        </>
      )}
    </svg>
  );
}

function BottleSvg({
  waterColor,
  sparkling,
}: {
  waterColor: string;
  sparkling: boolean;
}) {
  return (
    <svg viewBox="0 0 160 120" className="h-full w-full max-w-[180px]" aria-hidden="true">
      <ellipse cx="80" cy="98" rx="28" ry="6" fill="#CBDCE6" />
      <rect x="70" y="18" width="20" height="8" rx="2" fill="#4E83A6" />
      <path d="M72 26H88L98 44V88C98 93 93 96 80 96C67 96 62 93 62 88V44Z" fill="#FFFFFF" stroke="#B7D0DF" strokeWidth="2" />
      <path d="M64 52H96V87C96 91 92 94 80 94C68 94 64 91 64 87Z" fill={waterColor} />
      <rect x="62" y="60" width="36" height="16" fill="#FFFFFF" opacity="0.88" />
      {sparkling && (
        <>
          <circle cx="72" cy="84" r="2.2" fill="#FFFFFF" />
          <circle cx="84" cy="80" r="1.8" fill="#FFFFFF" />
          <circle cx="78" cy="88" r="1.5" fill="#FFFFFF" />
          <circle cx="89" cy="86" r="2.2" fill="#FFFFFF" />
        </>
      )}
    </svg>
  );
}
