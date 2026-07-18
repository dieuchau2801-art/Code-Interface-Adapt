// Career group benchmarks: skill requirements + market data for Hanoi market

export type SkillId =
  | "teamwork" | "communication" | "leadership" | "logical_thinking"
  | "problem_solving" | "creativity" | "perseverance" | "time_management"
  | "english" | "office_it" | "critical_thinking" | "adaptability"
  | "self_learning" | "emotional_intelligence" | "presentation"
  | "python" | "javascript" | "machine_learning" | "data_analysis" | "sql"
  | "figma" | "graphic_design" | "video_editing" | "seo_content" | "fb_ads"
  | "social_media" | "accounting" | "financial_analysis" | "sales_consulting"
  | "project_management" | "market_research" | "copywriting" | "translation"
  | "customer_service" | "electrical_engineering" | "autocad"
  | "nursing" | "teaching" | "cooking" | "photography" | "music"
  | "fitness_pt" | "cybersecurity" | "blockchain";

export const SKILL_META: Record<SkillId, {
  name: string;
  category: "foundation" | "specialized";
  hollandCodes: string[];
}> = {
  teamwork: { name: "Làm việc nhóm", category: "foundation", hollandCodes: [] },
  communication: { name: "Giao tiếp", category: "foundation", hollandCodes: [] },
  leadership: { name: "Lãnh đạo", category: "foundation", hollandCodes: [] },
  logical_thinking: { name: "Tư duy logic", category: "foundation", hollandCodes: [] },
  problem_solving: { name: "Giải quyết vấn đề", category: "foundation", hollandCodes: [] },
  creativity: { name: "Sáng tạo", category: "foundation", hollandCodes: [] },
  perseverance: { name: "Kiên trì", category: "foundation", hollandCodes: [] },
  time_management: { name: "Quản lý thời gian", category: "foundation", hollandCodes: [] },
  english: { name: "Ngoại ngữ (Tiếng Anh)", category: "foundation", hollandCodes: [] },
  office_it: { name: "Tin học văn phòng", category: "foundation", hollandCodes: [] },
  critical_thinking: { name: "Tư duy phản biện", category: "foundation", hollandCodes: [] },
  adaptability: { name: "Thích nghi & linh hoạt", category: "foundation", hollandCodes: [] },
  self_learning: { name: "Tự học & nghiên cứu", category: "foundation", hollandCodes: [] },
  emotional_intelligence: { name: "Quản lý cảm xúc", category: "foundation", hollandCodes: [] },
  presentation: { name: "Thuyết trình", category: "foundation", hollandCodes: [] },
  python: { name: "Lập trình Python", category: "specialized", hollandCodes: ["I", "R"] },
  javascript: { name: "Lập trình JavaScript/TypeScript", category: "specialized", hollandCodes: ["I", "R"] },
  machine_learning: { name: "Machine Learning / AI", category: "specialized", hollandCodes: ["I"] },
  data_analysis: { name: "Data Analysis", category: "specialized", hollandCodes: ["I", "C"] },
  sql: { name: "SQL & Database", category: "specialized", hollandCodes: ["I", "C"] },
  figma: { name: "Thiết kế Figma / Adobe XD", category: "specialized", hollandCodes: ["A"] },
  graphic_design: { name: "Thiết kế đồ họa", category: "specialized", hollandCodes: ["A"] },
  video_editing: { name: "Video editing", category: "specialized", hollandCodes: ["A"] },
  seo_content: { name: "SEO / Content Marketing", category: "specialized", hollandCodes: ["E", "A"] },
  fb_ads: { name: "Quảng cáo Facebook/Google Ads", category: "specialized", hollandCodes: ["E"] },
  social_media: { name: "Social Media Marketing", category: "specialized", hollandCodes: ["E", "A"] },
  accounting: { name: "Kế toán / Tài chính", category: "specialized", hollandCodes: ["C"] },
  financial_analysis: { name: "Phân tích tài chính", category: "specialized", hollandCodes: ["I", "C"] },
  sales_consulting: { name: "Tư vấn bán hàng", category: "specialized", hollandCodes: ["E", "S"] },
  project_management: { name: "Quản lý dự án (Agile/Scrum)", category: "specialized", hollandCodes: ["E", "C"] },
  market_research: { name: "Nghiên cứu thị trường", category: "specialized", hollandCodes: ["I", "E"] },
  copywriting: { name: "Viết lách / Copywriting", category: "specialized", hollandCodes: ["A"] },
  translation: { name: "Dịch thuật", category: "specialized", hollandCodes: ["A", "S"] },
  customer_service: { name: "Chăm sóc khách hàng", category: "specialized", hollandCodes: ["S"] },
  electrical_engineering: { name: "Kỹ thuật điện", category: "specialized", hollandCodes: ["R", "I"] },
  autocad: { name: "AutoCAD / SolidWorks", category: "specialized", hollandCodes: ["R"] },
  nursing: { name: "Điều dưỡng / Y tá", category: "specialized", hollandCodes: ["S", "R"] },
  teaching: { name: "Dạy học / Gia sư", category: "specialized", hollandCodes: ["S"] },
  cooking: { name: "Nấu ăn / Pha chế", category: "specialized", hollandCodes: ["R", "A"] },
  photography: { name: "Nhiếp ảnh / Quay phim", category: "specialized", hollandCodes: ["A"] },
  music: { name: "Âm nhạc / Nghệ thuật", category: "specialized", hollandCodes: ["A"] },
  fitness_pt: { name: "Thể dục / PT", category: "specialized", hollandCodes: ["R", "S"] },
  cybersecurity: { name: "An ninh mạng", category: "specialized", hollandCodes: ["I", "R"] },
  blockchain: { name: "Blockchain / Smart Contract", category: "specialized", hollandCodes: ["I", "R"] },
};

// Normalize skill name from user-entered string to SkillId
export function nameToSkillId(name: string): SkillId | undefined {
  const lookup: Record<string, SkillId> = {
    "làm việc nhóm": "teamwork",
    "giao tiếp": "communication",
    "lãnh đạo": "leadership",
    "tư duy logic": "logical_thinking",
    "giải quyết vấn đề": "problem_solving",
    "sáng tạo": "creativity",
    "kiên trì": "perseverance",
    "quản lý thời gian": "time_management",
    "ngoại ngữ (tiếng anh)": "english",
    "ngoại ngữ": "english",
    "tin học văn phòng": "office_it",
    "tư duy phản biện": "critical_thinking",
    "thích nghi & linh hoạt": "adaptability",
    "tự học & nghiên cứu": "self_learning",
    "quản lý cảm xúc": "emotional_intelligence",
    "thuyết trình": "presentation",
    "lập trình python": "python",
    "lập trình javascript / typescript": "javascript",
    "lập trình javascript/typescript": "javascript",
    "machine learning / ai": "machine_learning",
    "machine learning": "machine_learning",
    "data analysis": "data_analysis",
    "sql & database": "sql",
    "thiết kế figma / adobe xd": "figma",
    "thiết kế đồ họa (illustrator/photoshop)": "graphic_design",
    "thiết kế đồ họa": "graphic_design",
    "video editing": "video_editing",
    "seo / content marketing": "seo_content",
    "quảng cáo facebook / google ads": "fb_ads",
    "quảng cáo facebook/google ads": "fb_ads",
    "social media marketing": "social_media",
    "kế toán / tài chính": "accounting",
    "phân tích tài chính": "financial_analysis",
    "tư vấn bán hàng": "sales_consulting",
    "quản lý dự án (agile/scrum)": "project_management",
    "nghiên cứu thị trường": "market_research",
    "viết lách / copywriting": "copywriting",
    "dịch thuật": "translation",
    "chăm sóc khách hàng": "customer_service",
    "kỹ thuật điện": "electrical_engineering",
    "autocad / solidworks": "autocad",
    "điều dưỡng / y tá": "nursing",
    "dạy học / gia sư": "teaching",
    "nấu ăn / pha chế": "cooking",
    "nhiếp ảnh / quay phim": "photography",
    "âm nhạc / nghệ thuật biểu diễn": "music",
    "thể dục thể thao / pt": "fitness_pt",
    "an ninh mạng (cybersecurity)": "cybersecurity",
    "an ninh mạng": "cybersecurity",
    "blockchain / smart contract": "blockchain",
    "blockchain": "blockchain",
  };
  return lookup[name.toLowerCase().trim()];
}

export type CareerGroupId =
  | "cong_nghe_thong_tin"
  | "kinh_doanh_marketing"
  | "thiet_ke_truyen_thong"
  | "tai_chinh_ke_toan"
  | "giao_duc_xa_hoi"
  | "ky_thuat_cong_nghe"
  | "y_te_suc_khoe";

export interface CareerBenchmark {
  groupName: string;
  hollandFit: string[]; // Holland codes this group aligns with
  interestKeywords: string[];
  requiredSkills: Partial<Record<SkillId, number>>; // required score 0-100
  marketData: {
    averageSalary: string;
    growthRate: string;
    demandLevel: string;
    topEmployers: string[];
  };
  specificRoles: string[];
}

export const CAREER_BENCHMARKS: Record<CareerGroupId, CareerBenchmark> = {
  cong_nghe_thong_tin: {
    groupName: "Công nghệ thông tin & AI",
    hollandFit: ["I", "R"],
    interestKeywords: [
      "AI & Machine Learning", "Công nghệ thông tin", "Khoa học dữ liệu",
      "Robotics & Tự động hóa", "An ninh mạng", "Blockchain & Web3", "Game & Giải trí"
    ],
    requiredSkills: {
      logical_thinking: 70, problem_solving: 70, python: 60,
      javascript: 55, machine_learning: 50, data_analysis: 55,
      sql: 50, english: 60, self_learning: 65, teamwork: 55,
    },
    marketData: {
      averageSalary: "15–50 triệu VND/tháng",
      growthRate: "25–30%/năm",
      demandLevel: "Rất cao",
      topEmployers: ["FPT Software", "VNG", "Viettel", "Tiki", "Shopee Vietnam", "KMS Technology"],
    },
    specificRoles: [
      "Software Engineer", "Data Scientist", "ML Engineer",
      "AI Researcher", "Cybersecurity Analyst", "DevOps Engineer",
      "Product Manager (Tech)", "Business Analyst",
    ],
  },
  kinh_doanh_marketing: {
    groupName: "Kinh doanh, Marketing & Khởi nghiệp",
    hollandFit: ["E", "S"],
    interestKeywords: [
      "Marketing số", "Kinh doanh & Khởi nghiệp", "Du lịch & Khách sạn",
      "Logistics & Chuỗi cung ứng", "Báo chí & Truyền thông",
    ],
    requiredSkills: {
      communication: 70, leadership: 60, sales_consulting: 55,
      seo_content: 55, fb_ads: 50, social_media: 50,
      market_research: 55, project_management: 50, english: 55,
      teamwork: 65, creativity: 55, presentation: 60,
    },
    marketData: {
      averageSalary: "10–35 triệu VND/tháng",
      growthRate: "18–22%/năm",
      demandLevel: "Cao",
      topEmployers: ["Unilever", "Nestle Vietnam", "Shopee", "Tiki", "Sacombank", "VinGroup"],
    },
    specificRoles: [
      "Digital Marketing Specialist", "Brand Manager", "Sales Manager",
      "Business Development", "E-commerce Manager", "Content Creator",
      "Marketing Manager", "Startup Founder",
    ],
  },
  thiet_ke_truyen_thong: {
    groupName: "Thiết kế, Sáng tạo & Truyền thông",
    hollandFit: ["A", "E"],
    interestKeywords: [
      "Thiết kế UI/UX", "Nghệ thuật & Sáng tạo", "Game & Giải trí",
      "Báo chí & Truyền thông", "Thời trang & Làm đẹp",
    ],
    requiredSkills: {
      creativity: 75, figma: 60, graphic_design: 55,
      video_editing: 50, photography: 45, copywriting: 55,
      seo_content: 45, social_media: 50, communication: 60,
      presentation: 55, self_learning: 60,
    },
    marketData: {
      averageSalary: "10–30 triệu VND/tháng",
      growthRate: "15–20%/năm",
      demandLevel: "Cao",
      topEmployers: ["Ogilvy", "McCann", "Dentsu", "VTV", "VnExpress", "24h.com.vn"],
    },
    specificRoles: [
      "UI/UX Designer", "Graphic Designer", "Motion Designer",
      "Content Creator", "Journalist", "Video Editor",
      "Art Director", "Creative Copywriter",
    ],
  },
  tai_chinh_ke_toan: {
    groupName: "Tài chính, Kế toán & Ngân hàng",
    hollandFit: ["C", "I"],
    interestKeywords: [
      "Tài chính & Ngân hàng", "Kinh doanh & Khởi nghiệp", "Luật & Pháp lý",
    ],
    requiredSkills: {
      accounting: 65, financial_analysis: 60, sql: 50,
      data_analysis: 55, logical_thinking: 70, english: 60,
      office_it: 65, time_management: 60, critical_thinking: 65,
      communication: 55, presentation: 55,
    },
    marketData: {
      averageSalary: "12–40 triệu VND/tháng",
      growthRate: "12–15%/năm",
      demandLevel: "Trung bình - Cao",
      topEmployers: ["Vietcombank", "BIDV", "Techcombank", "VPBank", "PwC Vietnam", "KPMG"],
    },
    specificRoles: [
      "Kế toán viên", "Kiểm toán viên", "Chuyên viên Tài chính",
      "Financial Analyst", "Investment Analyst", "Risk Manager",
      "Ngân hàng viên", "Chuyên viên Chứng khoán",
    ],
  },
  giao_duc_xa_hoi: {
    groupName: "Giáo dục, Xã hội & Nhân văn",
    hollandFit: ["S", "A"],
    interestKeywords: [
      "Giáo dục & Đào tạo", "Y tế & Sức khỏe", "Tâm lý học & Tham vấn",
      "Ngoại ngữ & Biên phiên dịch", "Thể thao & Fitness",
    ],
    requiredSkills: {
      teaching: 60, communication: 70, emotional_intelligence: 65,
      english: 60, translation: 50, teamwork: 65,
      adaptability: 60, presentation: 60, self_learning: 55,
      customer_service: 55,
    },
    marketData: {
      averageSalary: "8–25 triệu VND/tháng",
      growthRate: "10–15%/năm",
      demandLevel: "Trung bình",
      topEmployers: ["British Council", "ILA", "Apollo", "Vinschool", "VNPT VinaPhone", "Save the Children"],
    },
    specificRoles: [
      "Giáo viên / Giảng viên", "Chuyên viên Đào tạo", "Nhà tâm lý",
      "Biên phiên dịch viên", "Nhân viên Xã hội", "Tư vấn hướng nghiệp",
      "Huấn luyện viên thể thao", "Chuyên viên nhân sự",
    ],
  },
  ky_thuat_cong_nghe: {
    groupName: "Kỹ thuật, Công nghệ & Cơ khí",
    hollandFit: ["R", "I"],
    interestKeywords: [
      "Robotics & Tự động hóa", "Kỹ thuật điện – điện tử",
      "Ô tô & Cơ khí", "Xây dựng & Kiến trúc", "Môi trường & Năng lượng xanh",
      "Nông nghiệp & Công nghệ thực phẩm",
    ],
    requiredSkills: {
      electrical_engineering: 60, autocad: 55, logical_thinking: 70,
      problem_solving: 65, english: 50, office_it: 55,
      time_management: 60, teamwork: 60, perseverance: 65,
    },
    marketData: {
      averageSalary: "12–35 triệu VND/tháng",
      growthRate: "15–20%/năm",
      demandLevel: "Cao",
      topEmployers: ["Samsung Vietnam", "LG Electronics", "Bosch Vietnam", "Lilama", "Coteccons"],
    },
    specificRoles: [
      "Kỹ sư Điện - Điện tử", "Kỹ sư Cơ khí", "Kỹ sư Tự động hóa",
      "Kỹ sư Xây dựng", "Kỹ sư Môi trường", "Kỹ sư Robotics",
      "Technical Manager", "Quality Engineer",
    ],
  },
  y_te_suc_khoe: {
    groupName: "Y tế, Sức khỏe & Khoa học đời sống",
    hollandFit: ["S", "I", "R"],
    interestKeywords: [
      "Y tế & Sức khỏe", "Khoa học tự nhiên & Nghiên cứu",
      "Tâm lý học & Tham vấn", "Thể thao & Fitness",
    ],
    requiredSkills: {
      nursing: 60, communication: 65, emotional_intelligence: 65,
      english: 55, teamwork: 65, problem_solving: 60,
      perseverance: 70, critical_thinking: 60, self_learning: 65,
    },
    marketData: {
      averageSalary: "10–45 triệu VND/tháng",
      growthRate: "20–25%/năm",
      demandLevel: "Rất cao",
      topEmployers: ["Vinmec", "Thu Cuc Hospital", "Hanoi Medical University", "Medlatec", "FV Hospital"],
    },
    specificRoles: [
      "Bác sĩ / Điều dưỡng", "Dược sĩ", "Nhà nghiên cứu Y sinh",
      "Chuyên viên Dinh dưỡng", "Kỹ thuật viên Y tế",
      "Healthcare Manager", "PT / Huấn luyện sức khỏe",
    ],
  },
};
