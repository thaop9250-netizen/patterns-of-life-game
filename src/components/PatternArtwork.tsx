import { useId, useState } from 'react';
import {
  ContextKey,
  GarmentKey,
  HomeKey,
  PALETTES,
  PaletteKey,
  PATTERNS,
  PatternKey,
  RhythmKey,
  ShiftKey,
} from '../data/campaign';

const GARMENT_IMAGES: Record<GarmentKey, { src: string; alt: string; label: string }> = {
  shirt: {
    src: '/src/assets/images/garment_shirt_studio_1798052531824.jpg',
    alt: 'Áo sơ mi cotton trắng dáng chuẩn Canifa',
    label: 'Áo sơ mi',
  },
  windbreaker: {
    src: '/src/assets/images/garment_windbreaker_studio_1798052532373.jpg',
    alt: 'Áo khoác gió unisex màu đá sáng Canifa',
    label: 'Áo khoác gió',
  },
  set: {
    src: '/src/assets/images/garment_set_studio_1798052533571.jpg',
    alt: 'Set đồ ứng dụng Thu Đông gồm áo len và quần dài Canifa',
    label: 'Set đồ Thu Đông',
  },
  hoodie: {
    src: '/src/assets/images/garment_hoodie_studio_1798055376931.jpg',
    alt: 'Áo hoodie nỉ cotton màu trắng ngà Canifa',
    label: 'Áo hoodie',
  },
  polo: {
    src: '/src/assets/images/garment_polo_studio_1798055164713.jpg',
    alt: 'Áo polo dài tay cotton pique màu trắng ngà Canifa',
    label: 'Áo polo dài tay',
  },
  puffer: {
    src: '/src/assets/images/garment_puffer_studio_1798055165267.jpg',
    alt: 'Áo phao chần bông siêu nhẹ màu đá ấm Canifa',
    label: 'Áo phao',
  },
};

export interface RealProductEdition {
  id: string;
  garment: GarmentKey;
  pattern: PatternKey;
  palette: PaletteKey;
  src: string;
  alt: string;
  label: string;
}

/** Photorealistic studio product replacements where patterns & palettes are physically woven/printed/quilted into real Canifa garments */
export const REAL_PRODUCT_EDITIONS: RealProductEdition[] = [
  {
    id: 'shirt_dot_soft',
    garment: 'shirt',
    pattern: 'dot',
    palette: 'soft',
    src: '/src/assets/images/shirt_dot_soft_1798055997234.jpg',
    alt: 'Áo sơ mi oxford Canifa dệt họa tiết Dot rêu dịu và hồng đất trên nền yến mạch',
    label: 'Áo sơ mi · Dot',
  },
  {
    id: 'shirt_line_bold',
    garment: 'shirt',
    pattern: 'line',
    palette: 'bold',
    src: '/src/assets/images/shirt_line_bold_1798058655164.jpg',
    alt: 'Áo sơ mi dài tay cotton oxford Canifa màu trắng ngà nhấn 3 đường kẻ ngang Line than chì – đỏ Canifa – than chì vắt ngang ngực và tay áo',
    label: 'Áo sơ mi · Line (Nổi bật)',
  },
  {
    id: 'shirt_line_balanced',
    garment: 'shirt',
    pattern: 'line',
    palette: 'balanced',
    src: '/src/assets/images/shirt_line_balanced_1798058656976.jpg',
    alt: 'Áo sơ mi dài tay cotton oxford Canifa màu đá ấm nhấn 3 đường kẻ ngang Line xanh denim – nâu caramel – xanh denim vắt ngang ngực và tay áo',
    label: 'Áo sơ mi · Line (Cân bằng)',
  },
  {
    id: 'shirt_line_soft',
    garment: 'shirt',
    pattern: 'line',
    palette: 'soft',
    src: '/src/assets/images/shirt_line_soft_1798058658412.jpg',
    alt: 'Áo sơ mi dài tay cotton oxford Canifa màu yến mạch nhấn 3 đường kẻ ngang Line rêu dịu – hồng đất – rêu dịu vắt ngang ngực và tay áo',
    label: 'Áo sơ mi · Line (Dịu mắt)',
  },
  {
    id: 'shirt_grid_bold',
    garment: 'shirt',
    pattern: 'grid',
    palette: 'bold',
    src: '/src/assets/images/shirt_grid_bold_1798059170881.jpg',
    alt: 'Áo sơ mi dạ nỉ cotton kẻ ô Grid đen – trắng tương phản cao với hai túi ngực cắt xéo 45 độ Canifa',
    label: 'Áo sơ mi · Grid (Nổi bật)',
  },
  {
    id: 'shirt_grid_balanced',
    garment: 'shirt',
    pattern: 'grid',
    palette: 'balanced',
    src: '/src/assets/images/shirt_grid_balanced_1798059173834.jpg',
    alt: 'Áo sơ mi dạ nỉ cotton kẻ ô Grid xanh denim – nâu caramel – đá ấm với hai túi ngực cắt xéo 45 độ Canifa',
    label: 'Áo sơ mi · Grid (Cân bằng)',
  },
  {
    id: 'shirt_grid_soft',
    garment: 'shirt',
    pattern: 'grid',
    palette: 'soft',
    src: '/src/assets/images/shirt_grid_soft_1798059172588.jpg',
    alt: 'Áo sơ mi dạ nỉ cotton kẻ ô Grid rêu dịu – yến mạch – hồng đất với hai túi ngực cắt xéo 45 độ Canifa',
    label: 'Áo sơ mi · Grid (Dịu mắt)',
  },
  {
    id: 'windbreaker_checker_bold',
    garment: 'windbreaker',
    pattern: 'checker',
    palette: 'bold',
    src: '/src/assets/images/windbreaker_checker_bold_1798055999278.jpg',
    alt: 'Áo khoác gió Canifa cắt phối mảng Checker đỏ Canifa, kem ngà và than chì',
    label: 'Áo khoác gió · Checker',
  },
  {
    id: 'windbreaker_line_balanced',
    garment: 'windbreaker',
    pattern: 'line',
    palette: 'balanced',
    src: '/src/assets/images/windbreaker_line_balanced_1798056350280.jpg',
    alt: 'Áo khoác gió Canifa nền đá ấm phối dải kẻ chéo Line xanh denim, nâu caramel và viền đỏ',
    label: 'Áo khoác gió · Line',
  },
  {
    id: 'windbreaker_plain_soft',
    garment: 'windbreaker',
    pattern: 'plain',
    palette: 'soft',
    src: '/src/assets/images/windbreaker_plain_soft_1798057702769.jpg',
    alt: 'Áo khoác gió có mũ dáng rộng trơn màu be yến mạch Canifa lót mũ rêu dịu',
    label: 'Áo khoác gió · Trơn (Dịu mắt)',
  },
  {
    id: 'windbreaker_plain_bold',
    garment: 'windbreaker',
    pattern: 'plain',
    palette: 'bold',
    src: '/src/assets/images/windbreaker_plain_bold_1798057679767.jpg',
    alt: 'Áo khoác gió có mũ dáng rộng trơn màu vàng đất mù tạt phối khóa và lót mũ than chì',
    label: 'Áo khoác gió · Trơn (Nổi bật)',
  },
  {
    id: 'windbreaker_plain_balanced',
    garment: 'windbreaker',
    pattern: 'plain',
    palette: 'balanced',
    src: '/src/assets/images/windbreaker_plain_balanced_1798057678947.jpg',
    alt: 'Áo khoác gió có mũ dáng rộng trơn màu xanh denim Canifa lót mũ đá ấm và tay kéo nâu đất',
    label: 'Áo khoác gió · Trơn (Cân bằng)',
  },
  {
    id: 'set_grid_balanced',
    garment: 'set',
    pattern: 'grid',
    palette: 'balanced',
    src: '/src/assets/images/set_grid_balanced_1798055999775.jpg',
    alt: 'Set đồ len ứng dụng Thu Đông Canifa dệt ô lưới Grid xanh denim và nâu đất',
    label: 'Set Thu Đông · Grid',
  },
  {
    id: 'set_dot_soft',
    garment: 'set',
    pattern: 'dot',
    palette: 'soft',
    src: '/src/assets/images/set_dot_soft_1798056349580.jpg',
    alt: 'Set đồ len Thu Đông Canifa dệt chấm bi Dot rêu dịu và hồng đất trên nền yến mạch phối quần rêu',
    label: 'Set Thu Đông · Dot',
  },
  {
    id: 'set_line_balanced',
    garment: 'set',
    pattern: 'line',
    palette: 'balanced',
    src: '/src/assets/images/set_line_balanced_1798057958157.jpg',
    alt: 'Set đồ Thu Đông Canifa áo cotton kẻ ngang Line bản to xanh denim và đá ấm phối quần xanh denim',
    label: 'Set Thu Đông · Line (Cân bằng)',
  },
  {
    id: 'set_line_bold',
    garment: 'set',
    pattern: 'line',
    palette: 'bold',
    src: '/src/assets/images/set_line_bold_1798058133299.jpg',
    alt: 'Set đồ Thu Đông Canifa áo cotton kẻ ngang Line bản to vàng đất mù tạt và kem ngà phối quần than chì',
    label: 'Set Thu Đông · Line (Nổi bật)',
  },
  {
    id: 'set_line_soft',
    garment: 'set',
    pattern: 'line',
    palette: 'soft',
    src: '/src/assets/images/set_line_soft_1798057960029.jpg',
    alt: 'Set đồ Thu Đông Canifa áo cotton kẻ ngang Line bản to rêu dịu và yến mạch phối quần yến mạch',
    label: 'Set Thu Đông · Line (Dịu mắt)',
  },
  {
    id: 'hoodie_checker_soft',
    garment: 'hoodie',
    pattern: 'checker',
    palette: 'soft',
    src: '/src/assets/images/hoodie_checker_soft_1798056006691.jpg',
    alt: 'Áo hoodie nỉ cotton Canifa dệt mảng Checker rêu dịu và hồng đất trên nền yến mạch',
    label: 'Áo hoodie · Checker',
  },
  {
    id: 'hoodie_dot_bold',
    garment: 'hoodie',
    pattern: 'dot',
    palette: 'bold',
    src: '/src/assets/images/hoodie_dot_bold_1798056350595.jpg',
    alt: 'Áo hoodie nỉ cotton Canifa màu than chì điểm chấm bi Dot đỏ Canifa, kem ngà và vàng đất',
    label: 'Áo hoodie · Dot',
  },
  {
    id: 'polo_line_bold',
    garment: 'polo',
    pattern: 'line',
    palette: 'bold',
    src: '/src/assets/images/polo_line_bold_1798056907271.jpg',
    alt: 'Áo polo dài tay Canifa kẻ sọc ngang Line trắng trên nền đỏ Canifa, cổ và nẹp cúc trắng',
    label: 'Áo polo · Line (Nổi bật)',
  },
  {
    id: 'polo_line_balanced',
    garment: 'polo',
    pattern: 'line',
    palette: 'balanced',
    src: '/src/assets/images/polo_line_balanced_1798056909872.jpg',
    alt: 'Áo polo dài tay Canifa kẻ sọc ngang Line đá ấm và nâu caramel trên nền xanh denim, cổ và nẹp cúc kem',
    label: 'Áo polo · Line (Cân bằng)',
  },
  {
    id: 'polo_line_soft',
    garment: 'polo',
    pattern: 'line',
    palette: 'soft',
    src: '/src/assets/images/polo_line_soft_1798056908218.jpg',
    alt: 'Áo polo dài tay Canifa kẻ sọc ngang Line yến mạch và hồng đất trên nền rêu dịu, cổ và nẹp cúc kem',
    label: 'Áo polo · Line (Dịu mắt)',
  },
  {
    id: 'polo_grid_soft',
    garment: 'polo',
    pattern: 'grid',
    palette: 'soft',
    src: '/src/assets/images/polo_grid_soft_1798058357339.jpg',
    alt: 'Áo polo dài tay cotton pique Canifa màu yến mạch phối cổ kẻ ô Grid rêu dịu và hồng đất cùng viền nẹp cúc tinh tế',
    label: 'Áo polo · Grid (Dịu mắt)',
  },
  {
    id: 'polo_grid_balanced',
    garment: 'polo',
    pattern: 'grid',
    palette: 'balanced',
    src: '/src/assets/images/polo_grid_balanced_1798058358068.jpg',
    alt: 'Áo polo dài tay cotton pique Canifa màu đá ấm phối cổ kẻ ô Grid xanh denim và nâu đất cùng viền nẹp cúc xanh',
    label: 'Áo polo · Grid (Cân bằng)',
  },
  {
    id: 'polo_grid_bold',
    garment: 'polo',
    pattern: 'grid',
    palette: 'bold',
    src: '/src/assets/images/polo_grid_bold_1798058358057.jpg',
    alt: 'Áo polo dài tay cotton pique Canifa màu than chì phối cổ kẻ ô Grid đỏ Canifa, kem ngà và vàng đất cùng viền nẹp kem',
    label: 'Áo polo · Grid (Nổi bật)',
  },
  {
    id: 'puffer_grid_bold',
    garment: 'puffer',
    pattern: 'grid',
    palette: 'bold',
    src: '/src/assets/images/puffer_grid_bold_1798056003645.jpg',
    alt: 'Áo phao chần bông ô lưới Grid đỏ Canifa phối vai than chì và chỉ kem nổi',
    label: 'Áo phao · Grid',
  },
  {
    id: 'puffer_checker_balanced',
    garment: 'puffer',
    pattern: 'checker',
    palette: 'balanced',
    src: '/src/assets/images/puffer_checker_balanced_1798056350611.jpg',
    alt: 'Áo phao chần bông phối ô Checker xanh denim, đá ấm và nâu caramel kèm tay kéo khóa đỏ',
    label: 'Áo phao · Checker',
  },
  {
    id: 'puffer_plain_balanced',
    garment: 'puffer',
    pattern: 'plain',
    palette: 'balanced',
    src: '/src/assets/images/puffer_plain_balanced_1798057390095.jpg',
    alt: 'Áo phao trơn vải gió mờ dáng hộp màu xanh denim Canifa viền cổ đá ấm và tay kéo khóa đỏ',
    label: 'Áo phao · Trơn (Cân bằng)',
  },
  {
    id: 'puffer_plain_bold',
    garment: 'puffer',
    pattern: 'plain',
    palette: 'bold',
    src: '/src/assets/images/puffer_plain_bold_1798057387689.jpg',
    alt: 'Áo phao trơn vải gió mờ dáng hộp màu đỏ Canifa phối khóa kéo và cổ trong than chì',
    label: 'Áo phao · Trơn (Nổi bật)',
  },
  {
    id: 'puffer_plain_soft',
    garment: 'puffer',
    pattern: 'plain',
    palette: 'soft',
    src: '/src/assets/images/puffer_plain_soft_1798057388327.jpg',
    alt: 'Áo phao trơn vải gió mờ dáng hộp màu xanh rêu dịu Canifa viền cổ trong yến mạch',
    label: 'Áo phao · Trơn (Dịu mắt)',
  },
];

function getEditionPaletteFilter(basePalette: PaletteKey, targetPalette: PaletteKey): string {
  if (basePalette === targetPalette) return 'none';

  if (basePalette === 'bold') {
    return targetPalette === 'balanced'
      ? 'contrast(0.95) saturate(0.72) hue-rotate(195deg) brightness(1.04)'
      : 'contrast(0.88) saturate(0.46) hue-rotate(112deg) brightness(1.08)';
  }

  if (basePalette === 'balanced') {
    return targetPalette === 'bold'
      ? 'contrast(1.18) saturate(1.42) brightness(0.94)'
      : 'contrast(0.92) saturate(0.68) brightness(1.06)';
  }

  // basePalette === 'soft'
  return targetPalette === 'bold'
    ? 'contrast(1.2) saturate(1.75) hue-rotate(-22deg) brightness(0.95)'
    : 'contrast(1.1) saturate(1.28) hue-rotate(-12deg) brightness(0.98)';
}

const SCARF_IMAGE = {
  src: '/src/assets/images/accessory_scarf_studio_1798052531173.jpg',
  alt: 'Khăn len phối lớp giữ ấm Thu Đông',
};

const CONTEXT_SCENES: Record<ContextKey, { src: string; alt: string; label: string; subtitle: string }> = {
  work: {
    src: '/src/assets/images/scene_work_study_1798053623453.jpg',
    alt: 'Không gian làm việc và học tập ngập ánh sáng tự nhiên mùa Thu',
    label: 'Đi làm - học',
    subtitle: 'Không gian gọn gàng, ngập sáng tự nhiên',
  },
  street: {
    src: '/src/assets/images/scene_street_cafe_1798053624847.jpg',
    alt: 'Góc phố cà phê mùa Thu Hà Nội tràn nắng chiều',
    label: 'Dạo phố - gặp gỡ',
    subtitle: 'Góc phố thu nắng ấm, phóng khoáng tự nhiên',
  },
  family: {
    src: '/src/assets/images/scene_family_home_1798053624900.jpg',
    alt: 'Phòng khách gia đình ấm cúng tràn nắng chiều mùa Thu',
    label: 'Cả nhà sum họp',
    subtitle: 'Phòng khách ấm áp, gần gũi đa thế hệ',
  },
};

function PatternDef({
  id,
  pattern,
  palette,
  scale = 1,
}: {
  id: string;
  pattern: PatternKey;
  palette: PaletteKey;
  scale?: number;
}) {
  const theme = PALETTES[palette];
  const s = 32 * scale;

  if (pattern === 'dot') {
    return (
      <pattern id={id} width={s} height={s} patternUnits="userSpaceOnUse">
        <rect width={s} height={s} fill={theme.bg} />
        <circle cx={s * 0.25} cy={s * 0.25} r={s * 0.13} fill={theme.primary} />
        <circle cx={s * 0.75} cy={s * 0.75} r={s * 0.13} fill={theme.primary} />
        <circle cx={s * 0.75} cy={s * 0.25} r={s * 0.06} fill={theme.secondary} opacity={0.75} />
        <circle cx={s * 0.25} cy={s * 0.75} r={s * 0.06} fill={theme.accent} opacity={0.85} />
      </pattern>
    );
  }

  if (pattern === 'line') {
    return (
      <pattern id={id} width={s} height={s} patternUnits="userSpaceOnUse" patternTransform="rotate(-18)">
        <rect width={s} height={s} fill={theme.bg} />
        <line x1={s * 0.2} y1={0} x2={s * 0.2} y2={s} stroke={theme.primary} strokeWidth={s * 0.1} />
        <line x1={s * 0.56} y1={0} x2={s * 0.56} y2={s} stroke={theme.secondary} strokeWidth={s * 0.05} opacity={0.85} />
        <line x1={s * 0.82} y1={0} x2={s * 0.82} y2={s} stroke={theme.accent} strokeWidth={s * 0.035} opacity={0.9} />
      </pattern>
    );
  }

  if (pattern === 'grid') {
    return (
      <pattern id={id} width={s} height={s} patternUnits="userSpaceOnUse">
        <rect width={s} height={s} fill={theme.bg} />
        <rect x={0} y={0} width={s * 0.5} height={s * 0.5} fill={theme.primary} opacity={0.12} />
        <path d={`M ${s} 0 L 0 0 0 ${s}`} fill="none" stroke={theme.primary} strokeWidth={s * 0.055} />
        <path d={`M ${s * 0.5} 0 L ${s * 0.5} ${s}`} fill="none" stroke={theme.secondary} strokeWidth={s * 0.03} opacity={0.7} />
        <path d={`M 0 ${s * 0.5} L ${s} ${s * 0.5}`} fill="none" stroke={theme.secondary} strokeWidth={s * 0.03} opacity={0.7} />
        <rect x={s * 0.43} y={s * 0.43} width={s * 0.14} height={s * 0.14} fill={theme.accent} />
      </pattern>
    );
  }

  if (pattern === 'plain') {
    return (
      <pattern id={id} width={s} height={s} patternUnits="userSpaceOnUse">
        <rect width={s} height={s} fill={theme.primary} />
      </pattern>
    );
  }

  // checker
  return (
    <pattern id={id} width={s * 1.1} height={s * 1.1} patternUnits="userSpaceOnUse">
      <rect width={s * 1.1} height={s * 1.1} fill={theme.bg} />
      <rect x={0} y={0} width={s * 0.55} height={s * 0.55} fill={theme.primary} />
      <rect x={s * 0.55} y={s * 0.55} width={s * 0.55} height={s * 0.55} fill={theme.secondary} opacity={0.85} />
      <rect x={s * 0.55} y={0} width={s * 0.55} height={s * 0.55} fill={theme.accent} opacity={0.18} />
    </pattern>
  );
}

/** Tailored SVG clip paths (viewBox 0 0 300 400 matching 3:4 studio photos) so pattern prints directly over real fabric folds */
function GarmentClipPath({ id, garment }: { id: string; garment: GarmentKey }) {
  if (garment === 'shirt') {
    return (
      <clipPath id={id}>
        <path d="M123 45 C140 43 160 43 177 45 L186 58 L226 78 C242 86 248 102 252 126 L269 278 L272 342 L238 342 L226 240 L218 148 L215 322 C192 355 108 355 85 322 L82 148 L74 240 L62 342 L28 342 L31 278 L48 126 C52 102 58 86 74 78 L114 58 Z" />
      </clipPath>
    );
  }

  if (garment === 'windbreaker') {
    // Signature Lê Hà panel print across chest & torso + subtle sleeves
    return (
      <clipPath id={id}>
        <path d="M112 46 L188 46 L192 78 L244 98 C258 106 264 126 268 158 L277 352 L244 352 L228 242 L222 152 L223 336 L77 336 L78 152 L72 242 L56 352 L23 352 L32 158 C36 126 42 106 56 98 L108 78 Z" />
      </clipPath>
    );
  }

  if (garment === 'hoodie') {
    return (
      <clipPath id={id}>
        <path d="M108 52 C128 46 172 46 192 52 L208 88 L236 108 C248 118 254 138 258 168 L266 350 L232 350 L224 238 L218 164 L216 336 L84 336 L82 164 L76 238 L68 350 L34 350 L42 168 C46 138 52 118 64 108 L92 88 Z" />
      </clipPath>
    );
  }

  if (garment === 'polo') {
    return (
      <clipPath id={id}>
        <path d="M118 44 C138 42 162 42 182 44 L190 58 L230 78 C244 86 249 104 252 132 L268 346 L236 346 L225 236 L220 142 L218 338 L82 338 L80 142 L75 236 L64 346 L32 346 L48 132 C51 104 56 86 70 78 L110 58 Z" />
      </clipPath>
    );
  }

  if (garment === 'puffer') {
    return (
      <clipPath id={id}>
        <path d="M114 52 L186 52 L192 84 L236 102 C250 112 256 134 260 166 L268 346 L232 346 L224 236 L218 156 L220 330 L80 330 L82 156 L76 236 L68 346 L32 346 L40 166 C44 134 50 112 64 102 L108 84 Z" />
      </clipPath>
    );
  }

  // set: apply pattern cleanly across the crewneck knit sweater top so trousers remain tailored contrast!
  return (
    <clipPath id={id}>
      <path d="M122 33 C140 31 160 31 178 33 L206 52 C218 62 224 80 227 104 L236 198 L212 198 L198 118 L196 196 L104 196 L102 118 L88 198 L64 198 L73 104 C76 80 82 62 94 52 Z" />
    </clipPath>
  );
}

export function GeometricSwatchTile({
  pattern,
  palette,
  className = '',
  scale = 1,
}: {
  pattern: PatternKey;
  palette: PaletteKey;
  className?: string;
  scale?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const patId = `swatch-${uid}`;
  const theme = PALETTES[palette];

  if (pattern === 'plain') {
    return (
      <div
        className={`w-full h-full ${className}`}
        style={{
          background: `linear-gradient(135deg, ${theme.bg} 0%, ${theme.primary}22 50%, ${theme.bg} 100%)`,
        }}
        aria-hidden="true"
      />
    );
  }

  return (
    <svg
      viewBox="0 0 160 160"
      className={`block w-full h-full ${className}`}
      aria-hidden="true"
    >
      <defs>
        <PatternDef id={patId} pattern={pattern} palette={palette} scale={scale} />
      </defs>
      <rect width="160" height="160" fill={`url(#${patId})`} />
    </svg>
  );
}

interface LivingGarmentProps {
  rhythm?: RhythmKey;
  context?: ContextKey;
  garment: GarmentKey;
  pattern: PatternKey;
  palette: PaletteKey;
  shift?: ShiftKey;
  home?: HomeKey;
  stepReached: number;
  compact?: boolean;
}

const CONTEXT_LABELS: Record<ContextKey, string> = {
  work: 'Đi làm - học',
  street: 'Dạo phố - gặp gỡ',
  family: 'Cả nhà sum họp',
};

const SHIFT_LABELS: Record<ShiftKey, string> = {
  add_layer: 'Thêm lớp giữ ấm',
  remove_layer: 'Mặc đơn gọn gàng',
  switch_stop: 'Đổi điểm nhấn linh hoạt',
};

export function LivingGarmentCanvas({
  rhythm = 'balance',
  context,
  garment,
  pattern,
  palette,
  shift = 'remove_layer',
  home = 'family_layer',
  stepReached,
  compact = false,
}: LivingGarmentProps) {
  const uid = useId().replace(/:/g, '');
  const patId = `garment-pat-${uid}`;
  const patScarfId = `scarf-pat-${uid}`;
  const clipId = `garment-clip-${uid}`;
  const warpFilterId = `garment-warp-${uid}`;
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const [sceneError, setSceneError] = useState<string | null>(null);
  const [scarfError, setScarfError] = useState(false);

  const theme = PALETTES[palette];
  const garmentInfo = GARMENT_IMAGES[garment];
  const patternInfo = PATTERNS[pattern];
  const sceneInfo = context ? CONTEXT_SCENES[context] : undefined;
  const hasScene = Boolean(sceneInfo && stepReached >= 2 && sceneError !== sceneInfo.src);
  const isSceneFocusMode = hasScene && stepReached < 3;
  const hasPattern = stepReached >= 4;
  const hasPalette = stepReached >= 5;
  const showLayerScarf = stepReached >= 6 && shift === 'add_layer';
  const showRemoveLayer = stepReached >= 6 && shift === 'remove_layer';
  const showSwitchTrim = stepReached >= 6 && shift === 'switch_stop';
  const showHomeNote = stepReached >= 7;

  // Prefer exact real studio replacement garment (garment + pattern + palette), then fall back to garment + pattern
  const matchingEdition = hasPattern
    ? (hasPalette
        ? REAL_PRODUCT_EDITIONS.find(
            (e) => e.garment === garment && e.pattern === pattern && e.palette === palette
          )
        : undefined) ??
      REAL_PRODUCT_EDITIONS.find((e) => e.garment === garment && e.pattern === pattern)
    : undefined;
  const useRealVariantPhoto = Boolean(matchingEdition && failedSrc !== matchingEdition.src);
  const activePhotoSrc = useRealVariantPhoto && matchingEdition ? matchingEdition.src : garmentInfo.src;
  const activePhotoAlt = useRealVariantPhoto && matchingEdition ? matchingEdition.alt : garmentInfo.alt;
  const imgError = failedSrc === activePhotoSrc;

  const editionColorFilter =
    useRealVariantPhoto && matchingEdition && hasPalette
      ? getEditionPaletteFilter(matchingEdition.palette, palette)
      : 'none';

  const secondaryPattern: PatternKey =
    pattern === 'dot'
      ? 'line'
      : pattern === 'line'
      ? 'grid'
      : pattern === 'grid'
      ? 'dot'
      : pattern === 'plain'
      ? 'grid'
      : 'line';

  const frameMotion =
    rhythm === 'break'
      ? 'animate-rhythm-break'
      : rhythm === 'slow'
      ? 'animate-rhythm-calm'
      : '';

  const patternOpacity =
    !hasPattern || useRealVariantPhoto
      ? 0
      : pattern === 'plain'
      ? hasPalette
        ? palette === 'bold'
          ? 0.44
          : palette === 'balanced'
          ? 0.34
          : 0.24
        : 0
      : hasPalette
      ? palette === 'bold'
        ? 0.56
        : palette === 'balanced'
        ? 0.46
        : 0.38
      : 0.32;

  return (
    <div
      className={`relative overflow-hidden border border-line bg-[#F5F5F5] shadow-[0_22px_48px_-22px_rgba(31,26,26,0.28)] ${
        compact ? 'aspect-[4/3.6]' : 'aspect-[3/4]'
      }`}
    >
      {/* Matching Step 2 real-world background scene */}
      {hasScene && sceneInfo ? (
        <div className="absolute inset-0 overflow-hidden" aria-hidden={!isSceneFocusMode}>
          <img
            key={sceneInfo.src}
            src={sceneInfo.src}
            alt={sceneInfo.alt}
            onError={() => setSceneError(sceneInfo.src)}
            referrerPolicy="no-referrer"
            className={`w-full h-full object-cover animate-enter transition-all duration-500 ${
              isSceneFocusMode
                ? 'scale-100 brightness-100 blur-0'
                : 'scale-[1.06] brightness-[0.88] blur-[2px]'
            }`}
          />
          <div
            className={`absolute inset-0 transition-opacity duration-300 ${
              isSceneFocusMode
                ? 'bg-gradient-to-t from-black/60 via-black/15 to-transparent'
                : 'bg-black/12'
            }`}
          />
        </div>
      ) : (
        /* Subtle studio lighting gradient backdrop before Step 2 context is chosen */
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              rhythm === 'break'
                ? 'radial-gradient(circle at 25% 15%, rgba(225,37,27,0.08), transparent 55%), linear-gradient(180deg, #F8F8F8 0%, #EFEFEF 100%)'
                : rhythm === 'slow'
                ? 'radial-gradient(circle at 50% 40%, rgba(106,122,101,0.09), transparent 62%), linear-gradient(180deg, #F9F8F6 0%, #EFECE7 100%)'
                : 'radial-gradient(circle at 50% 30%, rgba(59,81,100,0.06), transparent 60%), linear-gradient(180deg, #F8F8F8 0%, #EFEFEF 100%)',
          }}
          aria-hidden="true"
        />
      )}

      {/* Full-bleed scene editorial caption when user is picking Step 2 context */}
      {isSceneFocusMode && sceneInfo && (
        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-white animate-enter">
          <p className="text-[11px] font-mono uppercase tracking-wider text-white/85">
            Bối cảnh đã chọn
          </p>
          <p className="font-display text-2xl font-semibold mt-1 leading-tight">
            {sceneInfo.label}
          </p>
          <p className="text-xs text-white/85 mt-1">{sceneInfo.subtitle}</p>
        </div>
      )}

      {/* Ambient editorial framing geometry for Step 1 rhythm when no scene covers frame */}
      {!hasScene && (
        <svg
          viewBox="0 0 300 400"
          className="absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden="true"
        >
          {rhythm === 'break' ? (
            <g opacity="0.2" stroke={hasPalette ? theme.primary : '#E1251B'} strokeWidth="1">
              <line x1="0" y1="320" x2="300" y2="80" />
              <line x1="0" y1="360" x2="300" y2="120" />
            </g>
          ) : rhythm === 'slow' ? (
            <g opacity="0.22" stroke={hasPalette ? theme.secondary : '#6A7A65'} strokeWidth="1" fill="none">
              <circle cx="150" cy="195" r="126" strokeDasharray="4 6" />
            </g>
          ) : (
            <g opacity="0.16" stroke={hasPalette ? theme.primary : '#3B5164'} strokeWidth="1" fill="none">
              <rect x="16" y="16" width="268" height="368" />
            </g>
          )}
        </svg>
      )}

      {/* Main Real Product Photo + Live Pattern Fabric Overlay */}
      {!isSceneFocusMode && (
        <div
          className={`relative w-full h-full flex items-center justify-center transition-all duration-300 ${
            hasScene ? 'p-6 sm:p-8' : ''
          }`}
        >
          <div
            className={`relative w-full h-full transition-transform duration-300 ${
              hasScene
                ? 'bg-[#F5F5F5] border-4 border-white shadow-[0_26px_54px_-16px_rgba(15,12,12,0.45)] overflow-hidden'
                : ''
            } ${frameMotion}`}
            style={{ transformOrigin: '50% 50%' }}
          >
            {!imgError ? (
              <img
                key={activePhotoSrc}
                src={activePhotoSrc}
                alt={activePhotoAlt}
                onError={() => setFailedSrc(activePhotoSrc)}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover select-none transition-all duration-300 animate-enter"
                style={{
                  filter: [
                    editionColorFilter !== 'none' ? editionColorFilter : '',
                    showRemoveLayer
                      ? 'brightness(1.03) contrast(1.03) drop-shadow(0 18px 24px rgba(31,26,26,0.16))'
                      : 'drop-shadow(0 20px 28px rgba(31,26,26,0.18))',
                  ]
                    .filter(Boolean)
                    .join(' '),
                }}
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center gap-3 bg-surface-muted">
                <div className="w-24 h-24 border border-line overflow-hidden shadow-md">
                  <GeometricSwatchTile pattern={pattern} palette={palette} />
                </div>
                <p className="text-sm font-medium text-ink">{garmentInfo.label}</p>
              </div>
            )}

            {/* Fabric-drape fallback ONLY when no photorealistic woven/printed replacement photo exists for this garment+pattern */}
            {!useRealVariantPhoto && hasPattern && patternOpacity > 0 && !imgError && (
              <>
                <svg
                  viewBox="0 0 300 400"
                  className="absolute inset-0 w-full h-full pointer-events-none transition-opacity duration-300"
                  style={{
                    mixBlendMode: 'multiply',
                    opacity: patternOpacity,
                  }}
                  aria-hidden="true"
                >
                  <defs>
                    <PatternDef
                      id={patId}
                      pattern={pattern}
                      palette={hasPalette ? palette : 'balanced'}
                      scale={garment === 'set' ? 0.68 : 0.78}
                    />
                    <GarmentClipPath id={clipId} garment={garment} />
                    <filter id={warpFilterId} x="-5%" y="-5%" width="110%" height="110%">
                      <feTurbulence
                        type="fractalNoise"
                        baseFrequency="0.016 0.012"
                        numOctaves="2"
                        seed="7"
                        result="noise"
                      />
                      <feDisplacementMap
                        in="SourceGraphic"
                        in2="noise"
                        scale={pattern === 'plain' ? 0 : 7}
                        xChannelSelector="R"
                        yChannelSelector="G"
                      />
                    </filter>
                  </defs>
                  <g clipPath={`url(#${clipId})`} filter={pattern === 'plain' ? undefined : `url(#${warpFilterId})`}>
                    <rect x="0" y="0" width="300" height="400" fill={`url(#${patId})`} />
                  </g>
                </svg>

                {/* Highlight & seam recovery pass so real garment folds, collars, buttons, and zippers stay crisp over the pattern */}
                <img
                  src={garmentInfo.src}
                  alt=""
                  aria-hidden="true"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
                  style={{
                    mixBlendMode: 'soft-light',
                    opacity: 0.45,
                    filter: 'grayscale(1) contrast(1.25)',
                  }}
                />
              </>
            )}

            {/* Subtle color tint wash on trousers when Set + Palette selected (only in fallback mode) */}
            {!useRealVariantPhoto && garment === 'set' && hasPalette && !imgError && (
              <svg
                viewBox="0 0 300 400"
                className="absolute inset-0 w-full h-full pointer-events-none transition-opacity duration-300"
                style={{ mixBlendMode: 'multiply', opacity: 0.34 }}
                aria-hidden="true"
              >
                <path
                  d="M104 168 L194 168 L202 368 L160 368 L150 232 L140 368 L98 368 Z"
                  fill={theme.secondary}
                />
              </svg>
            )}
          </div>
        </div>
      )}

      {/* Top-left floating Pattern Swatch close-up card (Step 4+) */}
      {hasPattern && (
        <div className="absolute top-3.5 left-3.5 bg-white/95 backdrop-blur-xs border border-line p-1.5 flex items-center gap-2 shadow-[0_10px_24px_-8px_rgba(31,26,26,0.22)] animate-enter">
          <div className="w-8 h-8 border border-line overflow-hidden shrink-0">
            <GeometricSwatchTile pattern={pattern} palette={hasPalette ? palette : 'balanced'} scale={0.5} />
          </div>
          <div className="pr-1 leading-tight">
            <p className="text-[10px] font-mono text-ink-subtle">{patternInfo.label}</p>
            <p className="text-[11px] font-semibold text-ink">{patternInfo.viName}</p>
          </div>
        </div>
      )}

      {/* Top-right context label (Step 2+) */}
      {stepReached >= 2 && context && (
        <div className="absolute top-3.5 right-3.5 bg-white/95 backdrop-blur-xs border border-line px-2.5 py-1.5 text-[11px] font-medium text-ink shadow-[0_8px_20px_-8px_rgba(31,26,26,0.18)]">
          {CONTEXT_LABELS[context]}
        </div>
      )}

      {/* Step 6: Floating Real Accessory Card (Scarf for add_layer, crisp note for remove_layer / switch_stop) */}
      {showLayerScarf && (
        <div className="absolute bottom-14 right-3.5 bg-white border border-line p-2 w-28 shadow-[0_14px_28px_-10px_rgba(31,26,26,0.28)] animate-enter">
          <div className="relative aspect-[4/3] overflow-hidden bg-[#F7F7F7] border border-line/60">
            {!scarfError ? (
              <>
                <img
                  src={SCARF_IMAGE.src}
                  alt={SCARF_IMAGE.alt}
                  onError={() => setScarfError(true)}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <svg
                  viewBox="0 0 120 90"
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  style={{ mixBlendMode: 'multiply', opacity: 0.45 }}
                  aria-hidden="true"
                >
                  <defs>
                    <PatternDef id={patScarfId} pattern={secondaryPattern} palette={palette} scale={0.55} />
                  </defs>
                  <rect x="18" y="14" width="84" height="62" fill={`url(#${patScarfId})`} />
                </svg>
              </>
            ) : (
              <GeometricSwatchTile pattern={secondaryPattern} palette={palette} scale={0.6} />
            )}
          </div>
          <p className="text-[10px] font-medium text-ink mt-1.5 text-center leading-tight">
            + Khăn phối lớp
          </p>
        </div>
      )}

      {(showRemoveLayer || showSwitchTrim) && (
        <div className="absolute bottom-14 right-3.5 bg-white/95 backdrop-blur-xs border border-line px-3 py-2 shadow-[0_12px_24px_-10px_rgba(31,26,26,0.24)] animate-enter">
          <p className="text-[10px] text-brand font-semibold">Biến số linh hoạt</p>
          <p className="text-xs font-medium text-ink mt-0.5">{SHIFT_LABELS[shift]}</p>
        </div>
      )}

      {/* Step 7: Family Pairing Floating Card */}
      {showHomeNote && (
        <div className="absolute bottom-3.5 left-3.5 bg-white/95 backdrop-blur-xs border border-line p-2.5 flex items-center gap-2.5 shadow-[0_12px_26px_-10px_rgba(31,26,26,0.24)] animate-enter">
          {home === 'family_layer' ? (
            <div className="flex items-end gap-1 h-7">
              <span className="w-2.5 h-7" style={{ backgroundColor: theme.primary }} />
              <span className="w-2.5 h-5" style={{ backgroundColor: theme.secondary }} />
              <span className="w-2.5 h-3.5" style={{ backgroundColor: theme.accent }} />
            </div>
          ) : home === 'budget' ? (
            <div className="flex flex-col gap-1 w-7">
              <span className="h-1.5 w-full" style={{ backgroundColor: theme.primary }} />
              <span className="h-1.5 w-full" style={{ backgroundColor: theme.secondary }} />
              <span className="h-1.5 w-full" style={{ backgroundColor: theme.accent }} />
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-0.5 w-7 h-7">
              <span style={{ backgroundColor: theme.primary }} />
              <span style={{ backgroundColor: theme.accent }} />
              <span style={{ backgroundColor: theme.secondary }} />
              <span className="rounded-full" style={{ backgroundColor: theme.primary }} />
            </div>
          )}
          <div className="leading-tight">
            <p className="text-[10px] text-ink-subtle">Chung nhà</p>
            <p className="text-[11px] font-semibold text-ink">
              {home === 'family_layer'
                ? 'Phối lớp cả nhà'
                : home === 'budget'
                ? 'Tủ đồ lõi'
                : 'Tự do đa sắc'}
            </p>
          </div>
        </div>
      )}

      {/* Bottom-right Palette Color Chips (Step 5+) */}
      {hasPalette && (
        <div
          className="absolute bottom-3.5 right-3.5 flex items-center bg-white border border-line p-1 shadow-[0_8px_20px_-8px_rgba(31,26,26,0.22)] animate-enter"
          aria-label={`Bảng màu ${theme.label}`}
        >
          {theme.swatches.map((hex) => (
            <span
              key={hex}
              className="w-4 h-4 border border-black/10"
              style={{ backgroundColor: hex }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
