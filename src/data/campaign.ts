export type BranchId = 'branch_1' | 'branch_2' | 'branch_3';
export type PatternKey = 'dot' | 'line' | 'grid' | 'checker' | 'plain';
export type GarmentKey = 'shirt' | 'windbreaker' | 'set' | 'hoodie' | 'polo' | 'puffer';
export type PaletteKey = 'bold' | 'balanced' | 'soft';
export type RhythmKey = 'slow' | 'break' | 'balance';
export type ContextKey = 'work' | 'street' | 'family';
export type ShiftKey = 'add_layer' | 'remove_layer' | 'switch_stop';
export type HomeKey = 'experiment' | 'family_layer' | 'budget';

export interface StepWeights {
  branch_1: number;
  branch_2: number;
  branch_3: number;
}

export interface StepOption {
  id: string;
  label: string;
  shortDesc: string;
  feedbackLayer1: string;
  feedbackLayer2: string;
  weights: StepWeights;
  visualMeta?: {
    rhythm?: RhythmKey;
    context?: ContextKey;
    garment?: GarmentKey;
    pattern?: PatternKey;
    palette?: PaletteKey;
    shift?: ShiftKey;
    home?: HomeKey;
  };
}

export interface GameStep {
  number: number; // 1 to 7
  code: string; // B1..B7
  title: string;
  prompt: string;
  messageGroup: string;
  messageGroupTag: string;
  options: StepOption[];
}

export interface PaletteTheme {
  id: PaletteKey;
  label: string;
  shortLabel: string;
  desc: string;
  bg: string;
  surface: string;
  primary: string;
  secondary: string;
  accent: string;
  stroke: string;
  text: string;
  swatches: string[];
}

export interface PatternInfo {
  id: PatternKey;
  label: string;
  viName: string;
  rhythmNote: string;
  visualEffect: string;
  pairingTip: string;
  idealFor: string;
}

export interface OutfitSuggestion {
  title: string;
  items: string[];
  pattern: PatternKey;
  garment: GarmentKey;
  palette: PaletteKey;
  note: string;
  occasion: string;
  budgetHint: string;
}

export interface BranchResult {
  id: BranchId;
  branchLabel: string;
  title: string;
  subtitle: string;
  campaignRole: string;
  portrait: string;
  stylingDirection: string;
  ctaShareLabel: string;
  ctaExploreLabel: string;
  accentColor: string;
  softBg: string;
  defaultPalette: PaletteKey;
  defaultPattern: PatternKey;
  defaultGarment: GarmentKey;
  keywords: string[];
  outfits: OutfitSuggestion[];
  familyPairingTip: string;
  complements: { branchId: BranchId; note: string }[];
  criteriaSummary: string[];
}

export interface SavedResultRecord {
  id: string;
  playerName: string;
  createdAt: string;
  branchId: BranchId;
  answers: Record<number, string>;
  scores: StepWeights;
}

export const PALETTES: Record<PaletteKey, PaletteTheme> = {
  bold: {
    id: 'bold',
    label: 'Tương phản nổi bật',
    shortLabel: 'Tương phản cao',
    desc: 'Đỏ Canifa × Trắng ngà × Than chì — điểm nhấn thị giác dứt khoát, giàu năng lượng.',
    bg: '#FBF7F7',
    surface: '#1F1B1A',
    primary: '#DA251D',
    secondary: '#1F1B1A',
    accent: '#D8A24A',
    stroke: '#FFFFFF',
    text: '#FFFFFF',
    swatches: ['#DA251D', '#1F1B1A', '#FFFFFF', '#D8A24A'],
  },
  balanced: {
    id: 'balanced',
    label: 'Điểm nhấn vừa đủ',
    shortLabel: 'Điểm nhấn tinh tế',
    desc: 'Đá ấm × Xanh denim × Nâu đất — linh hoạt giữa công sở, dạo phố và sum họp.',
    bg: '#F3F1EE',
    surface: '#3B5164',
    primary: '#3B5164',
    secondary: '#B27A45',
    accent: '#DA251D',
    stroke: '#FFFFFF',
    text: '#1E1917',
    swatches: ['#3B5164', '#B27A45', '#DA251D', '#F3F1EE'],
  },
  soft: {
    id: 'soft',
    label: 'Dịu mắt hài hòa',
    shortLabel: 'Dịu mắt',
    desc: 'Yến mạch × Rêu dịu × Hồng đất — nhẹ nhàng, thư thái và dễ ghép nối mọi thế hệ.',
    bg: '#F6F2EB',
    surface: '#6A7A65',
    primary: '#6A7A65',
    secondary: '#C79B8E',
    accent: '#8F6F5B',
    stroke: '#F8F5F0',
    text: '#2B2825',
    swatches: ['#6A7A65', '#C79B8E', '#8F6F5B', '#F6F2EB'],
  },
};

export const PATTERNS: Record<PatternKey, PatternInfo> = {
  dot: {
    id: 'dot',
    label: 'Dot',
    viName: 'Nhịp Chấm Bi',
    rhythmNote: 'Nhẹ nhàng · Linh hoạt · Mềm hóa cấu trúc',
    visualEffect: 'Tạo cảm giác thư thái, gần gũi và khơi mở sự ngẫu hứng trên phom dáng quen thuộc.',
    pairingTip: 'Đẹp nhất khi đi cùng sơ mi trơn hoặc set mặc nhà Thu Đông, điểm xuyết khăn hay tất chấm bi.',
    idealFor: 'Những ngày chậm rãi, cà phê dạo phố và khoảnh khắc sum họp gần gũi.',
  },
  line: {
    id: 'line',
    label: 'Line',
    viName: 'Nhịp Đường Kẻ',
    rhythmNote: 'Chuyển động · Mạch lạc · Thanh thoát',
    visualEffect: 'Dẫn hướng ánh nhìn theo phương dọc hoặc chéo, giúp trang phục gọn gàng và năng động.',
    pairingTip: 'Dễ phối cùng áo khoác gió hoặc sơ mi layering, tạo chiều sâu mà không gây rối mắt.',
    idealFor: 'Lịch trình chuyển tiếp từ sáng đi làm đến tối gặp gỡ hoặc đổi gió cuối tuần.',
  },
  grid: {
    id: 'grid',
    label: 'Grid',
    viName: 'Nhịp Ô Lưới',
    rhythmNote: 'Cân bằng · Hệ thống · Gắn kết',
    visualEffect: 'Xây dựng bố cục ổn định, gợi cảm giác chỉn chu và rất dễ đồng điệu giữa nhiều thành viên.',
    pairingTip: 'Phù hợp làm lớp nền cho trang phục gia đình — mỗi người một sắc độ nhưng chung một ô lưới.',
    idealFor: 'Đi làm - đi học và những dịp cả nhà cần sự hài hòa, tiết kiệm thời gian phối đồ.',
  },
  checker: {
    id: 'checker',
    label: 'Checker',
    viName: 'Nhịp Cờ Carô',
    rhythmNote: 'Táo bạo · Cá tính · Bứt phá',
    visualEffect: 'Tạo tương phản thị giác rõ nét, giúp chiếc áo quen thuộc lập tức trở thành tâm điểm.',
    pairingTip: 'Dùng làm mảng nhấn trên áo khoác gió, gile len hoặc viền cổ áo trên nền trung tính.',
    idealFor: 'Những ngày muốn làm mới năng lượng, thể hiện rõ dấu ấn riêng trên phố.',
  },
  plain: {
    id: 'plain',
    label: 'Trơn',
    viName: 'Sắc Đơn Tối Giản',
    rhythmNote: 'Tối giản · Linh hoạt · Dễ phối lớp',
    visualEffect: 'Giữ trọn bề mặt vải sạch sẽ, tôn đường cắt và tạo khoảng thở thị giác trên phom dáng quen.',
    pairingTip: 'Dễ dàng kết hợp cùng mọi họa tiết Dot, Line, Grid, Checker hoặc làm nền cho khăn và phụ kiện tương phản.',
    idealFor: 'Những ngày chuộng vẻ gọn gàng, thanh lịch và dễ xoay vòng trong tủ đồ gia đình.',
  },
};

export const MESSAGE_PHASES = [
  {
    range: 'Bước 1 – 2',
    title: '“Giữ nhịp sống riêng”',
    goal: 'Lắng nghe đồng hồ sinh học & bối cảnh thường ngày của riêng bạn trước khi nói về trang phục.',
    role: 'Tạo sự đồng cảm tự nhiên, không áp đặt.',
  },
  {
    range: 'Bước 3 – 5',
    title: '“Nới khung quen, chen nhịp mới”',
    goal: 'Làm mới những món đồ cơ bản qua ngôn ngữ thiết kế của NTK Lê Hà: Dot, Line, Grid, Checker & tương phản màu.',
    role: 'Kích thích khám phá cá tính sáng tạo trên nền quen thuộc.',
  },
  {
    range: 'Bước 6 – 7',
    title: '“Để chung nhà thêm trọn vẹn”',
    goal: 'Gắn trải nghiệm cá nhân với nhu cầu layering linh hoạt, tính kinh tế và sự kết nối đa thế hệ.',
    role: 'Chuyển từ cái tôi riêng sang bức tranh chung gia đình.',
  },
];

export const GAME_STEPS: GameStep[] = [
  {
    number: 1,
    code: 'B1',
    title: 'Nhịp đồng hồ hôm nay',
    prompt: 'Nhịp đồng hồ của bạn cho ngày thu đông hôm nay thế nào?',
    messageGroup: '“Giữ nhịp sống riêng”',
    messageGroupTag: 'Bước 1 – 2',
    options: [
      {
        id: 'b1_slow',
        label: 'Chậm rãi',
        shortDesc: 'Thư thái, ưu tiên cảm giác dễ chịu và tận hưởng từng khoảnh khắc.',
        feedbackLayer1: 'Một nhịp sống chậm rãi luôn bắt đầu từ sự dễ chịu tự nhiên trên làn da.',
        feedbackLayer2: 'Khi không vội vàng, những món đồ quen thuộc càng có khoảng thở để bạn khéo léo thêm điểm nhấn cá nhân.',
        weights: { branch_1: 0, branch_2: 1, branch_3: 3 },
        visualMeta: { rhythm: 'slow' },
      },
      {
        id: 'b1_break',
        label: 'Bứt phá',
        shortDesc: 'Năng động, dứt khoát và luôn sẵn sàng thử điều mới giữa lịch trình.',
        feedbackLayer1: 'Nhịp bứt phá phản ánh nguồn năng lượng chủ động và rõ nét trong cách bạn xuất hiện.',
        feedbackLayer2: 'Trang phục gọn gàng, linh hoạt chuyển đổi lớp sẽ giúp bạn bắt nhịp mọi thay đổi mà không bị giới hạn.',
        weights: { branch_1: 3, branch_2: 0, branch_3: 1 },
        visualMeta: { rhythm: 'break' },
      },
      {
        id: 'b1_balance',
        label: 'Cân bằng',
        shortDesc: 'Không phải một ngày nhàn nhã nhưng chẳng cần quá vội vã',
        feedbackLayer1: 'Bạn trân trọng sự ổn định thông minh — không quá gò bó, cũng không quá cầu kỳ.',
        feedbackLayer2: 'Sự linh hoạt trong phom dáng và cách phối lớp sẽ giữ nhịp ngày mới của bạn luôn trôi chảy và thoải mái.',
        weights: { branch_1: 1, branch_2: 3, branch_3: 0 },
        visualMeta: { rhythm: 'balance' },
      },
    ],
  },
  {
    number: 2,
    code: 'B2',
    title: 'Lịch trình hôm nay',
    prompt: 'Khoảnh khắc nào quan trọng nhất trong ngày hôm nay của bạn?',
    messageGroup: '“Giữ nhịp sống riêng”',
    messageGroupTag: 'Bước 1 – 2',
    options: [
      {
        id: 'b2_work',
        label: 'Đi làm - học',
        shortDesc: 'Môi trường chỉn chu, cần sự tự tin suốt nhiều giờ liền.',
        feedbackLayer1: 'Với bối cảnh đi làm hoặc đi học, trang phục đóng vai trò như một khung nền gọn gàng.',
        feedbackLayer2: 'Chỉ cần nới nhẹ cấu trúc quen bằng họa tiết tinh tế, vẻ ngoài chỉn chu bỗng có thêm sức sống mới.',
        weights: { branch_1: 2, branch_2: 2, branch_3: 0 },
        visualMeta: { context: 'work' },
      },
      {
        id: 'b2_street',
        label: 'Dạo phố - gặp gỡ',
        shortDesc: 'Không gian mở, nơi bạn muốn trò chuyện và thể hiện sắc thái riêng.',
        feedbackLayer1: 'Khi dạo phố hay hẹn gặp, quần áo trở thành cầu nối thị giác giàu cảm xúc.',
        feedbackLayer2: 'Phom dáng nhẹ nhàng kết hợp chi tiết tương phản vừa đủ giúp bạn nổi bật một cách tự nhiên.',
        weights: { branch_1: 2, branch_2: 0, branch_3: 2 },
        visualMeta: { context: 'street' },
      },
      {
        id: 'b2_family',
        label: 'Cả nhà sum họp',
        shortDesc: 'Khoảnh khắc ấm áp, ưu tiên sự đồng điệu giữa nhiều thế hệ.',
        feedbackLayer1: 'Trong không gian gia đình, vai trò đẹp nhất của trang phục là sự gắn kết thoải mái.',
        feedbackLayer2: 'Những thiết kế dễ mặc chung ngôn ngữ họa tiết giúp cả nhà cùng nổi bật theo cách riêng mà vẫn hài hòa.',
        weights: { branch_1: 0, branch_2: 2, branch_3: 2 },
        visualMeta: { context: 'family' },
      },
    ],
  },
  {
    number: 3,
    code: 'B3',
    title: 'Chọn món đồ quen',
    prompt: 'Trong tủ đồ Thu Đông hiện tại, món cơ bản nào bạn luôn với tay lấy đầu tiên?',
    messageGroup: '“Nới khung quen, chen nhịp mới”',
    messageGroupTag: 'Bước 3 – 5',
    options: [
      {
        id: 'b3_shirt',
        label: 'Áo sơ mi',
        shortDesc: 'Thanh lịch, dễ mặc đơn lẻ hoặc mở cúc làm lớp khoác ngoài.',
        feedbackLayer1: 'Áo sơ mi là “khung quen” kinh điển nhất trong mọi tủ đồ Việt.',
        feedbackLayer2: 'Khi được thổi thêm đường kẻ hoặc ô lưới của NTK Lê Hà, sơ mi lập tức trở thành điểm nhấn đa dụng từ sáng tới tối.',
        weights: { branch_1: 1, branch_2: 2, branch_3: 2 },
        visualMeta: { garment: 'shirt' },
      },
      {
        id: 'b3_windbreaker',
        label: 'Áo khoác gió',
        shortDesc: 'Gọn nhẹ, chắn gió tốt và đồng hành mọi cung đường chuyển mùa.',
        feedbackLayer1: 'Áo khoác gió mang lại tinh thần năng động và sẵn sàng dịch chuyển.',
        feedbackLayer2: 'Một mảng họa tiết hình học dứt khoát trên nền vải gió nhẹ biến món đồ thực dụng thành tuyên ngôn phong cách.',
        weights: { branch_1: 3, branch_2: 1, branch_3: 0 },
        visualMeta: { garment: 'windbreaker' },
      },
      {
        id: 'b3_set',
        label: 'Set đồ ứng dụng Thu Đông',
        shortDesc: 'Áo len, nỉ hoặc bộ mặc thường ngày ấm áp và tiết kiệm thời gian phối.',
        feedbackLayer1: 'Set đồ ứng dụng Thu Đông giải phóng bạn khỏi câu hỏi “hôm nay mặc gì”.',
        feedbackLayer2: 'Khi thêm nhịp chấm bi hay ô lưới dịu mắt, sự ấm áp quen thuộc bỗng trở nên tươi mới và đầy cảm hứng.',
        weights: { branch_1: 0, branch_2: 3, branch_3: 2 },
        visualMeta: { garment: 'set' },
      },
      {
        id: 'b3_hoodie',
        label: 'Áo hoodie',
        shortDesc: 'Ấm áp, phối mũ thời trang, tiện lợi cho ngày trở gió',
        feedbackLayer1: 'Áo hoodie mang lại tinh thần năng động, thoải mái và gần gũi với nhiều thế hệ.',
        feedbackLayer2: 'Chỉ cần thêm điểm nhấn họa tiết hình học trên nền nỉ sáng, chiếc hoodie quen thuộc bỗng có nhịp điệu rất riêng.',
        weights: { branch_1: 2, branch_2: 1, branch_3: 3 },
        visualMeta: { garment: 'hoodie' },
      },
      {
        id: 'b3_polo',
        label: 'Áo polo dài tay',
        shortDesc: 'Gọn gàng hơn áo thun, thoải mái hơn sơ mi — cân bằng nhiều hoàn cảnh.',
        feedbackLayer1: 'Áo polo dài tay là cầu nối lý tưởng giữa vẻ chỉn chu và sự tự nhiên.',
        feedbackLayer2: 'Một nét họa tiết hình học tinh tế nơi cổ áo hoặc thân áo giúp bạn chuyển mượt từ đi làm sang hẹn gặp.',
        weights: { branch_1: 1, branch_2: 3, branch_3: 1 },
        visualMeta: { garment: 'polo' },
      },
      {
        id: 'b3_puffer',
        label: 'Áo phao',
        shortDesc: 'Siêu nhẹ, giữ ấm tốt khi gió mùa về và dễ khoác ngoài nhiều lớp.',
        feedbackLayer1: 'Áo phao giúp bạn luôn chủ động và ấm áp trước mọi biến đổi thời tiết Thu Đông.',
        feedbackLayer2: 'Phối cùng sắc độ tương phản hoặc họa tiết ô lưới ở lớp trong sẽ làm tổng thể trang phục nổi bật và nhẹ mắt hơn.',
        weights: { branch_1: 3, branch_2: 2, branch_3: 0 },
        visualMeta: { garment: 'puffer' },
      },
    ],
  },
  {
    number: 4,
    code: 'B4',
    title: 'Cấu trúc hình học',
    prompt: 'Chọn một họa tiết để chúng ta cùng làm mới món đồ quen nhé',
    messageGroup: '“Nới khung quen, chen nhịp mới”',
    messageGroupTag: 'Bước 3 – 5',
    options: [
      {
        id: 'b4_dot',
        label: 'Dot',
        shortDesc: 'Chấm bi nhịp nhàng — mềm mại, tự do và giàu tính ngẫu hứng.',
        feedbackLayer1: 'Dot mang sắc thái thị giác nhẹ bẫng, giúp phá vỡ sự cứng nhắc của những đường cắt quen thuộc.',
        feedbackLayer2: 'Đây là họa tiết lý tưởng để thể hiện cá tính sáng tạo một cách tinh tế, không phô trương.',
        weights: { branch_1: 0, branch_2: 1, branch_3: 3 },
        visualMeta: { pattern: 'dot' },
      },
      {
        id: 'b4_line',
        label: 'Line',
        shortDesc: 'Đường kẻ dẫn hướng — thanh thoát, mạch lạc và luôn chuyển động.',
        feedbackLayer1: 'Line tạo cảm giác trật tự đầy sinh động, kéo ánh nhìn thanh thoát hơn theo từng bước chân.',
        feedbackLayer2: 'Rất linh hoạt để kết nối giữa phong cách cá nhân năng động và sự hài hòa khi đi cùng người thân.',
        weights: { branch_1: 2, branch_2: 2, branch_3: 1 },
        visualMeta: { pattern: 'line' },
      },
      {
        id: 'b4_grid',
        label: 'Grid',
        shortDesc: 'Ô lưới cân đối — vững vàng, hiện đại và dễ đồng điệu đa thế hệ.',
        feedbackLayer1: 'Grid gợi lên cấu trúc kiến trúc cân bằng và cảm giác chỉn chu ngay từ cái nhìn đầu tiên.',
        feedbackLayer2: 'Khi áp dụng lên đồ gia đình, mỗi người có thể mang một mật độ ô lưới riêng mà tổng thể vẫn gắn kết.',
        weights: { branch_1: 1, branch_2: 3, branch_3: 1 },
        visualMeta: { pattern: 'grid' },
      },
      {
        id: 'b4_checker',
        label: 'Checker',
        shortDesc: 'Cờ carô tương phản — rõ nét, giàu năng lượng và giàu dấu ấn.',
        feedbackLayer1: 'Checker tạo điểm nhấn thị giác mạnh mẽ nhờ nhịp đan xen sáng – tối đầy dứt khoát.',
        feedbackLayer2: 'Tùy bảng màu bạn chọn, Checker có thể bùng nổ đầy cá tính hoặc dịu lại thành nét chấm phá thú vị.',
        weights: { branch_1: 3, branch_2: 0, branch_3: 2 },
        visualMeta: { pattern: 'checker' },
      },
      {
        id: 'b4_plain',
        label: 'Trơn',
        shortDesc: 'Tối giản không họa tiết — gọn gàng, dễ mặc và tôn trọn sắc độ trang phục.',
        feedbackLayer1: 'Sự tối giản không họa tiết luôn là khoảng thở đắt giá trong mọi tủ đồ Thu Đông.',
        feedbackLayer2: 'Khi giữ bề mặt vải trơn, bạn dễ dàng tôn lên bảng màu yêu thích và làm nền hoàn hảo cho những lớp phối cùng người thân.',
        weights: { branch_1: 0, branch_2: 3, branch_3: 1 },
        visualMeta: { pattern: 'plain' },
      },
    ],
  },
  {
    number: 5,
    code: 'B5',
    title: 'Bảng màu tương phản',
    prompt: 'Bạn muốn họa tiết ấy “cất tiếng” ở mức độ sắc thái nào trên trang phục?',
    messageGroup: '“Nới khung quen, chen nhịp mới”',
    messageGroupTag: 'Bước 3 – 5',
    options: [
      {
        id: 'b5_bold',
        label: 'Tương phản nổi bật',
        shortDesc: 'Đỏ đô Canifa × Kem ngà × Than chì — rõ nét và đầy sức sống.',
        feedbackLayer1: 'Cách phối màu tương phản nổi bật giúp bạn khẳng định năng lượng ngay từ ánh nhìn đầu tiên.',
        feedbackLayer2: 'Đặt cạnh một item trung tính, mảng nhấn đậm sẽ vừa hiện đại vừa cực kỳ dễ ứng dụng hàng ngày.',
        weights: { branch_1: 3, branch_2: 0, branch_3: 0 },
        visualMeta: { palette: 'bold' },
      },
      {
        id: 'b5_balanced',
        label: 'Điểm nhấn vừa đủ',
        shortDesc: 'Đá ấm × Xanh denim × Nâu đất — tinh tế và chuyển đổi linh hoạt.',
        feedbackLayer1: 'Điểm nhấn vừa đủ tạo nên sự cân đối thông minh giữa chất riêng và tính ứng dụng lâu dài.',
        feedbackLayer2: 'Bảng màu này giúp bạn dễ phối chéo nhiều món trong tủ đồ mà không lo lỗi nhịp theo hoàn cảnh.',
        weights: { branch_1: 1, branch_2: 2, branch_3: 2 },
        visualMeta: { palette: 'balanced' },
      },
      {
        id: 'b5_soft',
        label: 'Dịu mắt hài hòa',
        shortDesc: 'Yến mạch × Rêu dịu × Hồng đất — ấm áp, nhẹ nhàng và dễ gần.',
        feedbackLayer1: 'Bảng màu dịu mắt mở ra cảm giác bình yên, dễ chịu cho cả người mặc lẫn người đối diện.',
        feedbackLayer2: 'Đây cũng là lựa chọn cực kỳ lý tưởng khi cả nhà muốn đồng điệu trang phục mà vẫn tự nhiên.',
        weights: { branch_1: 0, branch_2: 2, branch_3: 3 },
        visualMeta: { palette: 'soft' },
      },
    ],
  },
  {
    number: 6,
    code: 'B6',
    title: 'Biến số đổi gió / đổi lịch',
    prompt: 'Giữa ngày bỗng trở gió lạnh hoặc phát sinh lịch hẹn mới, phương án bạn ưu tiên là gì?',
    messageGroup: '“Để chung nhà thêm trọn vẹn”',
    messageGroupTag: 'Bước 6 – 7',
    options: [
      {
        id: 'b6_add',
        label: 'Thêm lớp giữ ấm',
        shortDesc: 'Khoác thêm áo gió, cardigan hoặc khăn họa tiết để sẵn sàng đón gió.',
        feedbackLayer1: 'Tư duy thêm lớp giữ ấm chứng tỏ bạn ưu tiên sự chủ động và tính ứng dụng thực tế.',
        feedbackLayer2: 'Kỹ thuật layering với cùng một họ họa tiết giúp bộ đồ dày dặn hơn mà vẫn nhẹ nhàng, gọn mắt.',
        weights: { branch_1: 2, branch_2: 2, branch_3: 0 },
        visualMeta: { shift: 'add_layer' },
      },
      {
        id: 'b6_remove',
        label: 'Bớt lớp linh hoạt',
        shortDesc: 'Cởi áo ngoài hoặc xắn tay sơ mi để vẫn chỉn chu khi vào không gian ấm.',
        feedbackLayer1: 'Mỗi lớp trang phục của bạn đều cần đủ đẹp ngay cả khi đứng độc lập.',
        feedbackLayer2: 'Đó chính là chìa khóa của tủ đồ thông minh: bớt một lớp, vẫn giữ nguyên tinh thần và họa tiết chủ đạo.',
        weights: { branch_1: 2, branch_2: 2, branch_3: 2 },
        visualMeta: { shift: 'remove_layer' },
      },
      {
        id: 'b6_switch',
        label: 'Đổi điểm dừng',
        shortDesc: 'Linh hoạt xoay chuyển điểm nhấn từ công sở sang dạo phố hay về nhà.',
        feedbackLayer1: 'Bạn giỏi ứng biến theo nhịp cảm xúc và không để trang phục bó buộc một lịch trình cố định.',
        feedbackLayer2: 'Chỉ cần giữ nguyên khung quen và thay đổi nhỏ ở phụ kiện hay độ mở cúc áo, diện mạo đã sẵn sàng cho điểm dừng mới.',
        weights: { branch_1: 2, branch_2: 1, branch_3: 2 },
        visualMeta: { shift: 'switch_stop' },
      },
    ],
  },
  {
    number: 7,
    code: 'B7',
    title: 'Nhịp giao thoa nhà mình',
    prompt: 'Khi đưa tinh thần “Patterns of Life” về với cả gia đình, bạn mong muốn trải nghiệm nào nhất?',
    messageGroup: '“Để chung nhà thêm trọn vẹn”',
    messageGroupTag: 'Bước 6 – 7',
    options: [
      {
        id: 'b7_experiment',
        label: 'Tự do thử nghiệm',
        shortDesc: 'Mỗi người tự chọn họa tiết yêu thích để ghép thành bức tranh đa sắc.',
        feedbackLayer1: 'Sự tự do thể hiện cá tính riêng làm nên nét đáng yêu và chân thật nhất của mỗi thành viên.',
        feedbackLayer2: 'Khi cùng chia sẻ một dải màu Thu Đông, khác biệt họa tiết không hề rời rạc mà càng tôn nhau lên.',
        weights: { branch_1: 2, branch_2: 0, branch_3: 3 },
        visualMeta: { home: 'experiment' },
      },
      {
        id: 'b7_family',
        label: 'Gợi ý phối lớp cả nhà',
        shortDesc: 'Có sẵn công thức layering ăn ý cho bố, mẹ và con theo cùng chủ đề.',
        feedbackLayer1: 'Bạn đề cao sự gắn kết gọn gàng, giúp cả nhà nhanh chóng đồng điệu mà không tốn công suy nghĩ.',
        feedbackLayer2: 'Một công thức chung trên nền sơ mi, áo khoác và đồ len Canifa giúp chung nhà thêm trọn vẹn mỗi dịp ra ngoài.',
        weights: { branch_1: 1, branch_2: 3, branch_3: 1 },
        visualMeta: { home: 'family_layer' },
      },
      {
        id: 'b7_budget',
        label: 'Chọn theo ngân sách',
        shortDesc: 'Tối ưu giá trị mặc lặp nhiều mùa và dễ xoay vòng trong gia đình.',
        feedbackLayer1: 'Sự tinh tế thực sự nằm ở tính kinh tế và khả năng mặc đẹp lâu dài qua nhiều mùa.',
        feedbackLayer2: 'Những món đồ cơ bản phối họa tiết hình học Canifa dễ kết hợp chéo, giảm mua sắm thừa mà vẫn luôn mới mẻ.',
        weights: { branch_1: 0, branch_2: 3, branch_3: 1 },
        visualMeta: { home: 'budget' },
      },
    ],
  },
];

export const BRANCH_RESULTS: Record<BranchId, BranchResult> = {
  branch_1: {
    id: 'branch_1',
    branchLabel: 'Nhánh 1',
    title: 'Nhịp Chuyển Động Bứt Phá',
    subtitle: 'Năng động · Dứt khoát · Tương phản rõ nét',
    campaignRole: 'Tôn vinh cá tính năng động, đổi mới nhịp sống.',
    portrait:
      'Bạn yêu thích sự chủ động, lịch trình linh hoạt và những điểm nhấn thị giác không nhầm lẫn. Với bạn, nới khung quen nghĩa là giữ nguyên sự thoải mái cốt lõi nhưng dám đặt một nhịp hình học rõ nét để làm mới mỗi ngày.',
    stylingDirection:
      'Ưu tiên áo khoác gió hoặc sơ mi phom gọn kết hợp họa tiết Checker / Line cùng sắc độ tương phản nổi bật trên nền trung tính.',
    ctaShareLabel: 'Chia sẻ thẻ kết quả',
    ctaExploreLabel: 'Xem gợi ý BST Thu Đông 2026',
    accentColor: '#DA251D',
    softBg: '#FFF1F0',
    defaultPalette: 'bold',
    defaultPattern: 'checker',
    defaultGarment: 'windbreaker',
    keywords: ['Năng động', 'Checker & Line', 'Tương phản rõ', 'Chuyển đổi nhanh'],
    familyPairingTip:
      'Khi đi cùng gia đình, hãy để chiếc áo khoác gió họa tiết đậm của bạn làm điểm nhấn năng lượng, kết nối với sắc trung tính hoặc đường kẻ mảnh từ các thành viên khác.',
    complements: [
      { branchId: 'branch_2', note: 'Mang lại sự hài hòa và làm dịu nhịp tương phản khi đi cùng nhau.' },
      { branchId: 'branch_3', note: 'Bổ sung nét ngẫu hứng mềm mại, giúp bức tranh chung thêm giàu cảm xúc.' },
    ],
    criteriaSummary: [
      'Nhịp Bứt phá chuyển động (B1)',
      'Đi làm - học hoặc dạo phố năng động (B2)',
      'Áo khoác gió / sơ mi ứng dụng (B3)',
      'Họa tiết Checker hoặc Line (B4)',
      'Bảng màu tương phản nổi bật (B5)',
    ],
    outfits: [
      {
        title: 'Bản phối Đổi Gió Trên Phố',
        items: ['Áo khoác gió nhấn mảng Checker đỏ đô', 'Áo thun cổ tròn kem ngà cơ bản', 'Quần kaki tối màu gọn gàng'],
        pattern: 'checker',
        garment: 'windbreaker',
        palette: 'bold',
        note: 'Giữ trọn khả năng chắn gió, chỉ cần mở khóa áo là thấy ngay chiều sâu tương phản giữa lớp trong và ngoài.',
        occasion: 'Dạo phố - gặp gỡ cuối tuần',
        budgetHint: 'Linh hoạt đầu tư 1 lớp khoác nhấn',
      },
      {
        title: 'Bản phối Chuyển Nhịp Công Sở',
        items: ['Áo sơ mi đường kẻ Line tương phản', 'Áo gile len dệt trơn than chì', 'Quần âu ống đứng linh hoạt'],
        pattern: 'line',
        garment: 'shirt',
        palette: 'bold',
        note: 'Chỉn chu trong giờ làm việc, bỏ lớp gile hoặc xắn tay áo là sẵn sàng cho cuộc hẹn buổi tối.',
        occasion: 'Đi làm - học đến tối hẹn gặp',
        budgetHint: 'Phối chéo tốt với tủ đồ sẵn có',
      },
    ],
  },
  branch_2: {
    id: 'branch_2',
    branchLabel: 'Nhánh 2',
    title: 'Nhịp Giao Thoa Cân Bằng',
    subtitle: 'Hài hòa · Ứng dụng cao · Gắn kết đa thế hệ',
    campaignRole: 'Nhấn mạnh tính ứng dụng, tiện lợi đa thế hệ.',
    portrait:
      'Bạn đề cao sự hài hòa, thông minh và đồng điệu giữa nhịp sống cá nhân với cả gia đình. Bạn biến những món đồ cơ bản thành hệ tủ đồ linh hoạt: mặc đẹp một mình, càng trọn vẹn hơn khi sánh bước cùng người thân.',
    stylingDirection:
      'Ưu tiên bản phối Grid / Line theo cấu trúc layering linh hoạt, tối ưu số lần mặc lặp và đồng bộ nhiều mức ngân sách cho cả nhà.',
    ctaShareLabel: 'Chia sẻ với gia đình',
    ctaExploreLabel: 'Xem gợi ý BST Thu Đông 2026',
    accentColor: '#3B5164',
    softBg: '#EEF2F5',
    defaultPalette: 'balanced',
    defaultPattern: 'grid',
    defaultGarment: 'set',
    keywords: ['Hài hòa', 'Grid & Line', 'Layering cả nhà', 'Tối ưu ngân sách'],
    familyPairingTip:
      'Chọn chung một trục họa tiết Grid trên bảng màu đá ấm – denim – nâu đất: bố khoác ngoài sơ mi, mẹ nhấn bằng áo len, bé mặc set đồ nỉ đồng bộ.',
    complements: [
      { branchId: 'branch_1', note: 'Thêm một mảng màu tương phản để khung hình gia đình thêm rạng rỡ.' },
      { branchId: 'branch_3', note: 'Gợi mở thêm các điểm nhấn chấm bi nhẹ nhàng cho bé và những ngày thư giãn.' },
    ],
    criteriaSummary: [
      'Nhịp Cân bằng linh hoạt (B1)',
      'Đi làm - học hoặc cả nhà sum họp (B2)',
      'Áo sơ mi / set đồ ứng dụng Thu Đông (B3)',
      'Họa tiết Grid hoặc Line (B4)',
      'Ưu tiên phối lớp cả nhà hoặc ngân sách (B7)',
    ],
    outfits: [
      {
        title: 'Bản phối Chung Nhịp Gia Đình',
        items: ['Set đồ ứng dụng Thu Đông dệt Grid mảnh', 'Áo sơ mi xanh denim lót trong', 'Áo khoác trung tính dễ mặc lặp'],
        pattern: 'grid',
        garment: 'set',
        palette: 'balanced',
        note: 'Mỗi thành viên chỉ cần đổi một sắc độ hoặc mật độ ô lưới là tạo thành tổng thể gắn kết tự nhiên.',
        occasion: 'Cả nhà sum họp · Cuối tuần',
        budgetHint: 'Tối ưu bộ nền mặc lặp nhiều mùa',
      },
      {
        title: 'Bản phối Layering Kinh Tế',
        items: ['Áo sơ mi kẻ Line nền đá ấm', 'Áo khoác gió nhẹ chống sương', 'Quần cơ bản xoay vòng cả tuần'],
        pattern: 'line',
        garment: 'shirt',
        palette: 'balanced',
        note: 'Dễ dàng thêm hoặc bớt lớp khi thời tiết chuyển mùa từ sáng se lạnh sang trưa hửng nắng.',
        occasion: 'Đi làm - học thường ngày',
        budgetHint: 'Dễ ghép nối với đồ cơ bản có sẵn',
      },
    ],
  },
  branch_3: {
    id: 'branch_3',
    branchLabel: 'Nhánh 3',
    title: 'Nhịp Sắc Màu Tự Do',
    subtitle: 'Thư thái · Sáng tạo · Tự do thử nghiệm',
    campaignRole: 'Khuyến khích tự do thể hiện sắc thái cá nhân.',
    portrait:
      'Bạn chuộng nhịp sống chậm rãi, cởi mở và đầy cảm hứng sáng tạo. Với bạn, thời trang không có khuôn mẫu cứng nhắc — chỉ cần giữ sự mềm mại, dễ chịu làm gốc rồi tự do điểm xuyết Dot, Checker nhẹ và bảng màu dịu mắt.',
    stylingDirection:
      'Mix & match các item mặc hằng ngày với Dot, Line, Grid hoặc Checker nhẹ trên nền màu yến mạch, rêu dịu và hồng đất.',
    ctaShareLabel: 'Chia sẻ & rủ người thân ghép nhịp',
    ctaExploreLabel: 'Xem gợi ý BST Thu Đông 2026',
    accentColor: '#5A6B57',
    softBg: '#EEF1EC',
    defaultPalette: 'soft',
    defaultPattern: 'dot',
    defaultGarment: 'shirt',
    keywords: ['Thư thái', 'Dot & Checker nhẹ', 'Dịu mắt', 'Tự do thử nghiệm'],
    familyPairingTip:
      'Rủ người thân chọn mỗi người một họa tiết khác nhau trên cùng bảng màu dịu mắt — gia đình sẽ trở thành một bảng ghép họa tiết đầy sống động.',
    complements: [
      { branchId: 'branch_1', note: 'Góp thêm điểm dừng thị giác chắc chắn cho tổng thể ngẫu hứng.' },
      { branchId: 'branch_2', note: 'Giữ khung phom gọn gàng để bạn thoải mái thử nghiệm mà vẫn dễ ứng dụng.' },
    ],
    criteriaSummary: [
      'Nhịp Chậm rãi thư thái (B1)',
      'Dạo phố, gặp gỡ hoặc sum họp (B2)',
      'Đồ mặc hằng ngày hoặc áo sơ mi (B3)',
      'Họa tiết Dot hoặc Checker nhẹ (B4)',
      'Dịu mắt hài hòa hoặc tự do thử nghiệm (B5, B7)',
    ],
    outfits: [
      {
        title: 'Bản phối Cà Phê Sáng Chậm Rãi',
        items: ['Áo sơ mi họa tiết Dot trên nền yến mạch', 'Cardigan mỏng rêu dịu khoác hờ', 'Quần suông chất liệu mềm thoáng'],
        pattern: 'dot',
        garment: 'shirt',
        palette: 'soft',
        note: 'Mềm hóa hoàn toàn đường nét sơ mi truyền thống, mang đến cảm giác nhẹ bẫng suốt cả buổi hẹn.',
        occasion: 'Dạo phố - gặp gỡ bạn bè',
        budgetHint: 'Điểm nhấn tinh tế trên đồ quen',
      },
      {
        title: 'Bản phối Sáng Tạo Dịu Mắt',
        items: ['Set đồ ứng dụng Thu Đông phối Checker nhẹ', 'Khăn hoặc tất họa tiết tương đồng', 'Áo lót kem ấm tôn sắc hồng đất'],
        pattern: 'checker',
        garment: 'set',
        palette: 'soft',
        note: 'Họa tiết Checker được làm dịu bằng bảng màu trung tính ấm, vui tươi nhưng rất dễ mặc hằng ngày.',
        occasion: 'Cuối tuần sum họp · Tự do trải nghiệm',
        budgetHint: 'Kết hợp phụ kiện nhỏ để làm mới',
      },
    ],
  },
};

export function calculateBranchResult(answers: Record<number, string>): {
  branchId: BranchId;
  scores: StepWeights;
  percentages: StepWeights;
} {
  const scores: StepWeights = { branch_1: 0, branch_2: 0, branch_3: 0 };

  for (const step of GAME_STEPS) {
    const selectedId = answers[step.number];
    const opt = step.options.find((o) => o.id === selectedId);
    if (opt) {
      scores.branch_1 += opt.weights.branch_1;
      scores.branch_2 += opt.weights.branch_2;
      scores.branch_3 += opt.weights.branch_3;
    }
  }

  const total = Math.max(1, scores.branch_1 + scores.branch_2 + scores.branch_3);
  const percentages: StepWeights = {
    branch_1: Math.round((scores.branch_1 / total) * 100),
    branch_2: Math.round((scores.branch_2 / total) * 100),
    branch_3: 0,
  };
  percentages.branch_3 = Math.max(0, 100 - percentages.branch_1 - percentages.branch_2);

  // Tie-breaking strictly honors PDF logic: B1 rhythm -> B4 pattern -> B5 contrast -> order
  const b1 = answers[1];
  const b4 = answers[4];
  const b5 = answers[5];

  const candidates: BranchId[] = ['branch_1', 'branch_2', 'branch_3'];
  candidates.sort((a, b) => {
    if (scores[b] !== scores[a]) return scores[b] - scores[a];

    const tiePriority = (id: BranchId) => {
      let bonus = 0;
      if (id === 'branch_1') {
        if (b1 === 'b1_break') bonus += 3;
        if (b4 === 'b4_checker') bonus += 2;
        if (b5 === 'b5_bold') bonus += 1;
      } else if (id === 'branch_2') {
        if (b1 === 'b1_balance') bonus += 3;
        if (b4 === 'b4_grid' || b4 === 'b4_plain') bonus += 2;
        if (b5 === 'b5_balanced') bonus += 1;
      } else {
        if (b1 === 'b1_slow') bonus += 3;
        if (b4 === 'b4_dot') bonus += 2;
        if (b5 === 'b5_soft') bonus += 1;
      }
      return bonus;
    };

    return tiePriority(b) - tiePriority(a);
  });

  return {
    branchId: candidates[0],
    scores,
    percentages,
  };
}

export function extractVisualChoices(answers: Record<number, string>): {
  rhythm: RhythmKey;
  context: ContextKey;
  garment: GarmentKey;
  pattern: PatternKey;
  palette: PaletteKey;
  shift: ShiftKey;
  home: HomeKey;
} {
  const findMeta = (stepNum: number) => {
    const step = GAME_STEPS.find((s) => s.number === stepNum);
    return step?.options.find((o) => o.id === answers[stepNum])?.visualMeta;
  };

  return {
    rhythm: findMeta(1)?.rhythm ?? 'balance',
    context: findMeta(2)?.context ?? 'street',
    garment: findMeta(3)?.garment ?? 'shirt',
    pattern: findMeta(4)?.pattern ?? 'grid',
    palette: findMeta(5)?.palette ?? 'balanced',
    shift: findMeta(6)?.shift ?? 'remove_layer',
    home: findMeta(7)?.home ?? 'family_layer',
  };
}

export function getOptionLabel(stepNum: number, optionId?: string): string {
  const step = GAME_STEPS.find((s) => s.number === stepNum);
  return step?.options.find((o) => o.id === optionId)?.label ?? '—';
}
