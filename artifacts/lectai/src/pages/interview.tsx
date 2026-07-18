import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Card, CardContent } from '@/components/ui/card';
import { Send, Check, Loader2 } from 'lucide-react';
import { useAnalyzeCareer } from '@workspace/api-client-react';
import { useLocation, Link } from 'wouter';

import type { AnalysisInput, AnalysisInputExperiences, AnalysisInputPersonalityProfile } from '@workspace/api-client-react';

type StepId = 'name' | 'age' | 'education' | 'interests' | 'ai_interest' | 'personality_test' | 'skills' | 'working_prefs' | 'experience' | 'goals' | 'done';

const STEPS: StepId[] = [
  'name', 'age', 'education', 'interests', 'ai_interest',
  'personality_test', 'skills', 'working_prefs', 'experience', 'goals', 'done'
];

interface ChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text?: React.ReactNode;
  component?: React.ReactNode;
}

export default function ChatInterview() {
  const [, setLocation] = useLocation();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [currentStepId, setCurrentStepId] = useState<StepId>('name');
  const [data, setData] = useState<Partial<AnalysisInput>>({
    interests: [],
    skills: [],
    skillVerifications: {},
    personalityProfile: { hollandCode: [], workValue: [] },
    experiences: { activities: [], competitions: [], certifications: [] }
  });
  const scrollRef = useRef<HTMLDivElement>(null);

  const analyzeCareer = useAnalyzeCareer();

  useEffect(() => {
    // Initial greeting
    addMessage('ai', 'Xin chào, mình là CiCi, trợ lý hướng nghiệp của LectAI 💜');
    setTimeout(() => {
      addMessage('ai', 'Mình sẽ trò chuyện cùng bạn để hiểu rõ năng lực, sở thích và mục tiêu — từ đó tạo lộ trình nghề nghiệp riêng, phù hợp thực tế thị trường Hà Nội nhé!');
      setTimeout(() => {
        handleStepStart('name');
      }, 1000);
    }, 1000);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const addMessage = (sender: 'ai' | 'user', text?: React.ReactNode, component?: React.ReactNode) => {
    setMessages(prev => [...prev, { id: Math.random().toString(36).substr(2, 9), sender, text, component }]);
  };

  const nextStep = (next: StepId) => {
    setCurrentStepId(next);
    handleStepStart(next);
  };

  const handleStepStart = (step: StepId) => {
    switch (step) {
      case 'name':
        addMessage('ai', 'Bạn tên gì nhỉ? Mình muốn gọi đúng tên bạn trong suốt cuộc trò chuyện 😊');
        break;
      case 'age':
        addMessage('ai', 'Bạn đang ở độ tuổi nào?');
        break;
      case 'education':
        addMessage('ai', 'Tình trạng học vấn hiện tại của bạn là gì?');
        break;
      case 'interests':
        addMessage('ai', 'Bạn đang quan tâm đến những lĩnh vực nào? (Có thể chọn nhiều)');
        break;
      case 'ai_interest':
        addMessage('ai', 'Tuyệt vời, bạn có vẻ quan tâm đến AI. Bạn hứng thú với mảng nào cụ thể trong AI?');
        break;
      case 'personality_test':
        addMessage('ai', 'Trắc nghiệm định hướng tính cách 🧠. Mình sẽ hỏi bạn một vài câu để hiểu rõ hơn về phong cách làm việc và giá trị nghề nghiệp của bạn nhé!');
        break;
      case 'skills':
        addMessage('ai', 'Hãy chọn những kỹ năng bạn tự tin nhất nhé!');
        break;
      case 'working_prefs':
        addMessage('ai', 'Bạn mong muốn phong cách và môi trường làm việc như thế nào?');
        break;
      case 'experience':
        addMessage('ai', 'Chia sẻ thêm về kinh nghiệm, hoạt động hoặc chứng chỉ bạn đã đạt được nhé (có thể bỏ qua nếu chưa có).');
        break;
      case 'goals':
        addMessage('ai', 'Cuối cùng, bạn có mục tiêu nghề nghiệp cụ thể nào trong 5 năm tới không? (Ví dụ: muốn làm ở công ty lớn, muốn khởi nghiệp, muốn làm việc ở nước ngoài...)');
        break;
      case 'done':
        addMessage('ai', 'Cảm ơn bạn! Mình đang tổng hợp thông tin để phân tích lộ trình cho bạn...');
        submitData();
        break;
    }
  };

  const submitData = () => {
    const payload: AnalysisInput = {
      name: data.name || 'User',
      age: data.age || '18-22 tuổi',
      education: data.education as any || 'thpt',
      interests: data.interests || [],
      personalityProfile: data.personalityProfile,
      skills: data.skills || [],
      skillVerifications: data.skillVerifications,
      salary: data.salary || 15,
      workStyle: data.workStyle || 'Văn phòng truyền thống',
      location: data.location || 'Hà Nội',
      workTime: data.workTime || 'Full-time',
      experiences: data.experiences,
      goals: data.goals
    };

    analyzeCareer.mutate({ data: payload }, {
      onSuccess: (result) => {
        // Pass result via history state
        window.history.pushState({ result }, '', '/results');
        setLocation('/results');
      },
      onError: () => {
        addMessage('ai', 'Có lỗi xảy ra khi phân tích. Vui lòng thử lại.');
      }
    });
  };

  const handleUserInput = (val: string, displayVal?: string) => {
    addMessage('user', displayVal || val);
    
    if (currentStepId === 'name') {
      setData(prev => ({ ...prev, name: val }));
      nextStep('age');
    } else if (currentStepId === 'goals') {
      setData(prev => ({ ...prev, goals: val }));
      nextStep('done');
    }
  };

  const renderCurrentInput = () => {
    switch (currentStepId) {
      case 'name':
        return <TextInput onSubmit={handleUserInput} placeholder="Nhập tên của bạn..." />;
      case 'age':
        return <AgeInput onSelect={(val, msg) => {
          setData(prev => ({ ...prev, age: val }));
          addMessage('user', val);
          setTimeout(() => {
            addMessage('ai', msg);
            setTimeout(() => nextStep('education'), 1000);
          }, 500);
        }} />;
      case 'education':
        return <EducationInput onSelect={(val, label) => {
          setData(prev => ({ ...prev, education: val as any }));
          addMessage('user', label);
          nextStep('interests');
        }} />;
      case 'interests':
        return <ChipsInput 
          options={INTEREST_TAGS} 
          onDone={(selected) => {
            setData(prev => ({ ...prev, interests: selected }));
            addMessage('user', `Đã chọn ${selected.length} lĩnh vực`);
            const hasAi = selected.some(s => s.toLowerCase().includes('ai') || s.toLowerCase().includes('machine learning') || s.toLowerCase().includes('khoa học dữ liệu'));
            nextStep(hasAi ? 'ai_interest' : 'personality_test');
          }} 
        />;
      case 'ai_interest':
        return <ChipsInput 
          options={AI_TAGS} 
          onDone={(selected) => {
            setData(prev => ({
              ...prev,
              interests: [...(prev.interests || []), ...selected]
            }));
            addMessage('user', `Quan tâm: ${selected.join(', ')}`);
            nextStep('personality_test');
          }} 
        />;
      case 'personality_test':
        return <PersonalityTestInput onComplete={(profile) => {
          setData(prev => ({ ...prev, personalityProfile: profile }));
          addMessage('user', 'Đã hoàn thành bài test tính cách');
          nextStep('skills');
        }} />;
      case 'skills':
        return <SkillsInput 
          userInterests={data.interests || []}
          onComplete={(skills, verifications) => {
            setData(prev => ({ ...prev, skills, skillVerifications: verifications }));
            addMessage('user', `Đã chọn ${skills.length} kỹ năng`);
            nextStep('working_prefs');
          }} 
        />;
      case 'working_prefs':
        return <WorkingPrefsInput onComplete={(prefs) => {
          setData(prev => ({ ...prev, ...prefs }));
          addMessage('user', 'Đã cập nhật tùy chọn làm việc');
          nextStep('experience');
        }} />;
      case 'experience':
        return <ExperienceInput onComplete={(experiences) => {
          setData(prev => ({ ...prev, experiences }));
          addMessage('user', 'Đã cập nhật kinh nghiệm');
          nextStep('goals');
        }} />;
      case 'goals':
        return <TextInput onSubmit={handleUserInput} placeholder="Ví dụ: Muốn trở thành chuyên gia trong lĩnh vực..." />;
      case 'done':
        return analyzeCareer.isPending ? (
          <div className="flex items-center gap-2 p-4 text-violet-300">
            <Loader2 className="w-5 h-5 animate-spin" />
            <span>CiCi đang phân tích lộ trình của bạn...</span>
          </div>
        ) : null;
      default:
        return null;
    }
  };

  const progress = (STEPS.indexOf(currentStepId) / (STEPS.length - 1)) * 100;

  return (
    <div className="dark min-h-screen bg-slate-950 text-slate-50 flex overflow-hidden">
      {/* Sidebar Progress */}
      <div className="hidden md:flex w-64 bg-slate-900/50 border-r border-slate-800 flex-col p-6">
        <Link href="/">
          <div className="flex items-center gap-2 mb-10 cursor-pointer">
            <img src="/logo.jpg" alt="Logo" className="w-6 h-6 rounded" />
            <span className="font-bold text-lg text-slate-100">LectAI</span>
          </div>
        </Link>
        <div className="text-sm font-medium text-slate-400 mb-4">Tiến trình</div>
        <div className="space-y-4 relative before:absolute before:inset-y-0 before:left-[11px] before:w-px before:bg-slate-800">
          {STEPS.filter(s => s !== 'done' && s !== 'ai_interest').map((step, idx) => {
            const isPast = STEPS.indexOf(currentStepId) > STEPS.indexOf(step);
            const isCurrent = currentStepId === step;
            return (
              <div key={step} className="flex items-center gap-4 relative z-10">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                  isPast ? 'bg-violet-600 text-white' : 
                  isCurrent ? 'bg-slate-700 ring-2 ring-violet-500 text-violet-400' : 'bg-slate-800 text-slate-500'
                }`}>
                  {isPast ? <Check className="w-3 h-3" /> : idx + 1}
                </div>
                <span className={`text-sm ${isCurrent ? 'text-slate-200 font-medium' : 'text-slate-500'}`}>
                  {stepLabels[step]}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col relative bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-slate-950">
        
        {/* Mobile Header */}
        <div className="md:hidden flex items-center justify-between p-4 border-b border-slate-800 bg-slate-900/80 backdrop-blur-md z-10">
          <Link href="/">
            <img src="/logo.jpg" alt="Logo" className="w-6 h-6 rounded" />
          </Link>
          <div className="w-32 h-2 bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full bg-violet-600 transition-all duration-300" style={{ width: `${progress}%` }} />
          </div>
        </div>

        <ScrollArea className="flex-1 p-4 md:p-8" ref={scrollRef}>
          <div className="max-w-3xl mx-auto space-y-6 pb-32">
            <AnimatePresence initial={false}>
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'} gap-3`}
                >
                  {msg.sender === 'ai' && (
                    <div className="w-8 h-8 rounded-full overflow-hidden shrink-0 ring-2 ring-violet-500/30">
                      <img src="/cici-avatar.jpg" alt="CiCi" className="w-full h-full object-cover" />
                    </div>
                  )}
                  <div className={`max-w-[85%] rounded-2xl p-4 ${
                    msg.sender === 'user' 
                      ? 'bg-violet-600 text-white rounded-tr-sm' 
                      : 'bg-slate-800/80 text-slate-100 rounded-tl-sm backdrop-blur-sm border border-slate-700/50'
                  }`}>
                    {msg.text && <p className="text-sm md:text-base leading-relaxed whitespace-pre-wrap">{msg.text}</p>}
                    {msg.component && <div className="mt-3">{msg.component}</div>}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            
            {/* Input Container inside scroll area but pushed to bottom naturally */}
            <div className="pt-4 border-t border-slate-800/50 mt-8">
              {renderCurrentInput()}
            </div>
          </div>
        </ScrollArea>

        {/* Floating CiCi */}
        <div className="absolute bottom-6 right-6 w-12 h-12 rounded-full ring-4 ring-slate-950 shadow-xl overflow-hidden z-20 hidden md:block">
          <img src="/cici-avatar.jpg" alt="CiCi" className="w-full h-full object-cover" />
          <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-slate-950" />
        </div>
      </div>
    </div>
  );
}

const stepLabels: Record<string, string> = {
  name: 'Tên của bạn', age: 'Độ tuổi', education: 'Học vấn',
  interests: 'Sở thích', personality_test: 'Tính cách',
  skills: 'Kỹ năng', working_prefs: 'Mong muốn',
  experience: 'Kinh nghiệm', goals: 'Mục tiêu'
};

// --- Sub-components for inputs ---

function TextInput({ onSubmit, placeholder }: { onSubmit: (val: string) => void, placeholder: string }) {
  const [val, setVal] = useState('');
  return (
    <form onSubmit={(e) => { e.preventDefault(); if (val.trim()) onSubmit(val.trim()); }} className="flex gap-2">
      <Input 
        autoFocus
        value={val} 
        onChange={e => setVal(e.target.value)} 
        placeholder={placeholder}
        className="bg-slate-900 border-slate-700 text-white placeholder:text-slate-500 h-12 rounded-xl"
      />
      <Button type="submit" disabled={!val.trim()} className="h-12 w-12 rounded-xl bg-violet-600 hover:bg-violet-700 p-0 shrink-0">
        <Send className="w-5 h-5" />
      </Button>
    </form>
  );
}

function AgeInput({ onSelect }: { onSelect: (val: string, msg: string) => void }) {
  const options = [
    { label: '15–17 tuổi', msg: 'Bạn đang ở độ tuổi khám phá — thời điểm tuyệt vời để định hướng! 🌱 Ở độ tuổi này, không cần biết chắc muốn làm gì, quan trọng là bắt đầu hiểu bản thân.' },
    { label: '18–22 tuổi', msg: 'Giai đoạn vừa chọn ngành vừa xây dựng nền tảng — mình sẽ giúp bạn tận dụng thời gian này hiệu quả nhất! 💪' },
    { label: '23–30 tuổi', msg: 'Đây là thời điểm nhiều bạn bắt đầu hiểu rõ điểm mạnh và muốn đi sâu vào chuyên môn. Mình sẽ hỗ trợ bạn định vị bản thân trong thị trường! 🎯' },
    { label: '30+ tuổi', msg: 'Bạn có kinh nghiệm thực chiến — đây là tài sản quý. Mình sẽ giúp bạn tối ưu hóa lộ trình dựa trên nền tảng đã có nhé! 🚀' }
  ];
  return (
    <div className="flex flex-wrap gap-3">
      {options.map(o => (
        <Button key={o.label} variant="outline" onClick={() => onSelect(o.label, o.msg)}
          className="bg-slate-800 border-slate-700 hover:bg-slate-700 hover:text-white rounded-full">
          {o.label}
        </Button>
      ))}
    </div>
  );
}

function EducationInput({ onSelect }: { onSelect: (val: string, label: string) => void }) {
  const EDUCATION_OPTS = [
    { value: 'thpt', label: 'THPT / Đã tốt nghiệp THPT' },
    { value: 'trung_cap_cao_dang', label: 'Đã / đang học trung cấp hoặc cao đẳng nghề' },
    { value: 'dai_hoc', label: 'Đang học đại học' },
    { value: 'sau_dai_hoc', label: 'Sau đại học' }
  ];
  return (
    <div className="flex flex-col gap-3">
      {EDUCATION_OPTS.map(o => (
        <Button key={o.value} variant="outline" onClick={() => onSelect(o.value, o.label)}
          className="justify-start h-auto py-3 px-4 bg-slate-800 border-slate-700 hover:bg-slate-700 hover:text-white rounded-xl text-left whitespace-normal">
          {o.label}
        </Button>
      ))}
    </div>
  );
}

function ChipsInput({ options, onDone }: { options: string[], onDone: (selected: string[]) => void }) {
  const [selected, setSelected] = useState<Set<string>>(new Set());
  
  const toggle = (opt: string) => {
    const next = new Set(selected);
    if (next.has(opt)) next.delete(opt);
    else next.add(opt);
    setSelected(next);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {options.map(opt => (
          <button
            key={opt}
            onClick={() => toggle(opt)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors border ${
              selected.has(opt) 
                ? 'bg-violet-600/20 border-violet-500 text-violet-200' 
                : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
            }`}
          >
            {opt}
          </button>
        ))}
      </div>
      <Button 
        onClick={() => onDone(Array.from(selected))} 
        disabled={selected.size === 0}
        className="w-full sm:w-auto rounded-xl bg-violet-600 hover:bg-violet-700"
      >
        Tiếp tục ({selected.size} đã chọn)
      </Button>
    </div>
  );
}

const INTEREST_TAGS = [
  'AI & Machine Learning','Công nghệ thông tin','Thiết kế UI/UX','Marketing số',
  'Kinh doanh & Khởi nghiệp','Giáo dục & Đào tạo','Y tế & Sức khỏe','Logistics & Chuỗi cung ứng',
  'Du lịch & Khách sạn','Robotics & Tự động hóa','Game & Giải trí','Khoa học dữ liệu',
  'Ngoại ngữ & Biên phiên dịch','Nghệ thuật & Sáng tạo','Tài chính & Ngân hàng','Luật & Pháp lý',
  'Xây dựng & Kiến trúc','Môi trường & Năng lượng xanh','Báo chí & Truyền thông',
  'Nông nghiệp & Công nghệ thực phẩm','Tâm lý học & Tham vấn','Thể thao & Fitness',
  'Thời trang & Làm đẹp','Kỹ thuật điện – điện tử','Ô tô & Cơ khí',
  'Khoa học tự nhiên & Nghiên cứu','An ninh mạng','Blockchain & Web3'
];

const AI_TAGS = [
  'Chatbot & NLP','Computer Vision','Machine Learning Engineering',
  'AI Product Management','Nghiên cứu AI / AI Researcher','MLOps & AI Infrastructure',
  'AI trong Y tế','AI trong Giáo dục','AI trong Tài chính'
];

function PersonalityTestInput({ onComplete }: { onComplete: (profile: AnalysisInputPersonalityProfile) => void }) {
  const [step, setStep] = useState(0);
  const [holland, setHolland] = useState<string>('');
  const [values, setValues] = useState<string[]>([]);
  const [envBoost, setEnvBoost] = useState<string>('');

  const renderContent = () => {
    if (step === 0) {
      return (
        <div className="space-y-3">
          <p className="font-medium text-slate-200 mb-4">1. Bạn thích làm việc như thế nào nhất?</p>
          {[
            { l: 'Tự tay thao tác, tạo ra sản phẩm cụ thể', c: 'R' },
            { l: 'Phân tích, nghiên cứu, tìm câu trả lời', c: 'I' },
            { l: 'Sáng tạo, thiết kế, diễn đạt ý tưởng', c: 'A' },
            { l: 'Giúp đỡ, dạy học, chăm sóc người khác', c: 'S' },
            { l: 'Thuyết phục, lãnh đạo, kinh doanh', c: 'E' },
            { l: 'Sắp xếp, quản lý, thực hiện quy trình', c: 'C' }
          ].map(opt => (
            <Button key={opt.c} variant="outline" onClick={() => { setHolland(opt.c); setStep(1); }}
              className="w-full justify-start bg-slate-800 border-slate-700 hover:bg-slate-700 hover:text-white rounded-xl h-auto py-3">
              {opt.l}
            </Button>
          ))}
        </div>
      );
    }
    if (step === 1) {
      const opts = ['Thu nhập cao','Cân bằng cuộc sống','Cơ hội thăng tiến','Ý nghĩa xã hội','Sáng tạo tự do','Ổn định & an toàn','Được học hỏi liên tục','Làm việc với đội nhóm giỏi','Tự chủ & linh hoạt','Được công nhận & khen thưởng'];
      const toggle = (v: string) => setValues(prev => prev.includes(v) ? prev.filter(x => x !== v) : (prev.length < 3 ? [...prev, v] : prev));
      return (
        <div className="space-y-4">
          <p className="font-medium text-slate-200">2. Điều quan trọng nhất với bạn trong công việc? (Tối đa 3)</p>
          <div className="flex flex-wrap gap-2">
            {opts.map(opt => (
              <button key={opt} onClick={() => toggle(opt)} className={`px-4 py-2 rounded-full text-sm border transition-colors ${values.includes(opt) ? 'bg-violet-600/20 border-violet-500 text-violet-200' : 'bg-slate-800 border-slate-700 text-slate-300'}`}>
                {opt}
              </button>
            ))}
          </div>
          <Button onClick={() => setStep(2)} disabled={values.length === 0} className="w-full bg-violet-600 hover:bg-violet-700">Tiếp tục</Button>
        </div>
      );
    }
    if (step === 2) {
      return (
        <div className="space-y-3">
          <p className="font-medium text-slate-200 mb-4">3. Môi trường làm việc nào phù hợp với bạn?</p>
          {[
            { l: 'Startup năng động', c: 'E' },
            { l: 'Công ty lớn ổn định', c: 'C' },
            { l: 'Cơ quan nhà nước / tổ chức', c: 'S' },
            { l: 'Freelance / tự làm chủ', c: 'A' },
            { l: 'Viện nghiên cứu / học thuật', c: 'I' },
            { l: 'NGO / tổ chức phi lợi nhuận', c: 'S' }
          ].map(opt => (
            <Button key={opt.l} variant="outline" onClick={() => {
              setEnvBoost(opt.c);
              onComplete({
                hollandCode: [holland, opt.c],
                workValue: values
              });
            }} className="w-full justify-start bg-slate-800 border-slate-700 hover:bg-slate-700 hover:text-white rounded-xl h-auto py-3">
              {opt.l}
            </Button>
          ))}
        </div>
      );
    }
    return null;
  };

  return <Card className="bg-slate-800/50 border-slate-700"><CardContent className="p-4">{renderContent()}</CardContent></Card>;
}

// Keeping SkillsInput and WorkingPrefs and Experience to be defined
// To save space, implementing them concisely:

function SkillsInput({ userInterests, onComplete }: { userInterests: string[], onComplete: (s: string[], v: any) => void }) {
  const [selected, setSelected] = useState<string[]>([]);
  const [verifications, setVerifications] = useState<Record<string, string>>({});
  const [step, setStep] = useState(0);

  const base = ['Làm việc nhóm','Giao tiếp','Lãnh đạo','Tư duy logic','Giải quyết vấn đề','Sáng tạo','Kiên trì','Quản lý thời gian','Ngoại ngữ (Tiếng Anh)','Tin học văn phòng','Tư duy phản biện','Thích nghi & linh hoạt','Tự học & nghiên cứu','Quản lý cảm xúc','Thuyết trình'];
  const spec = ['Lập trình Python','Lập trình JavaScript / TypeScript','Machine Learning / AI','Data Analysis','SQL & Database','Thiết kế Figma / Adobe XD','Thiết kế đồ họa (Illustrator/Photoshop)','Video editing','SEO / Content Marketing','Quảng cáo Facebook / Google Ads','Social Media Marketing','Kế toán / Tài chính','Phân tích tài chính','Tư vấn bán hàng','Quản lý dự án (Agile/Scrum)','Nghiên cứu thị trường','Viết lách / Copywriting','Dịch thuật','Chăm sóc khách hàng','Kỹ thuật điện','AutoCAD / SolidWorks','Điều dưỡng / Y tá','Dạy học / Gia sư','Nấu ăn / Pha chế','Nhiếp ảnh / Quay phim','Âm nhạc / Nghệ thuật biểu diễn','Thể dục thể thao / PT','An ninh mạng (Cybersecurity)','Blockchain / Smart Contract'];

  const toggle = (s: string) => setSelected(p => p.includes(s) ? p.filter(x => x !== s) : [...p, s]);

  if (step === 0) {
    return (
      <div className="space-y-6">
        <div>
          <p className="text-sm font-medium mb-3 text-slate-300">Kỹ năng nền tảng</p>
          <div className="flex flex-wrap gap-2">
            {base.map(s => (
              <button key={s} onClick={() => toggle(s)} className={`px-3 py-1.5 rounded-md text-sm border ${selected.includes(s) ? 'bg-violet-600/20 border-violet-500 text-violet-200' : 'bg-slate-800 border-slate-700 text-slate-400'}`}>{s}</button>
            ))}
          </div>
        </div>
        <div>
          <p className="text-sm font-medium mb-3 text-slate-300">Kỹ năng chuyên biệt</p>
          <div className="flex flex-wrap gap-2">
            {spec.map(s => {
              // naive highlight match
              const highlight = userInterests.some(i => i.split(' ').some(w => w.length > 3 && s.toLowerCase().includes(w.toLowerCase())));
              return (
                <button key={s} onClick={() => toggle(s)} className={`px-3 py-1.5 rounded-md text-sm border ${selected.includes(s) ? 'bg-violet-600/20 border-violet-500 text-violet-200' : highlight ? 'bg-slate-800/80 border-purple-500/50 text-slate-300 shadow-[0_0_8px_rgba(168,85,247,0.2)]' : 'bg-slate-800 border-slate-700 text-slate-400'}`}>
                  {s}
                </button>
              );
            })}
          </div>
        </div>
        <Button onClick={() => setStep(1)} disabled={selected.length === 0} className="w-full bg-violet-600">Tiếp tục ({selected.length} đã chọn)</Button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <p className="text-sm text-slate-300">Hãy cho CiCi biết một ví dụ nhỏ về các kỹ năng bạn vừa chọn nhé:</p>
      {selected.slice(0, 3).map(s => (
        <div key={s} className="space-y-2">
          <label className="text-sm font-medium text-violet-300">{s}</label>
          <Input 
            placeholder="Ví dụ cụ thể bạn đã dùng kỹ năng này..." 
            className="bg-slate-900 border-slate-700"
            onChange={e => setVerifications(p => ({ ...p, [s]: e.target.value }))}
          />
        </div>
      ))}
      {selected.length > 3 && <p className="text-xs text-slate-500 italic">...và {selected.length - 3} kỹ năng khác (đã lưu)</p>}
      <Button onClick={() => onComplete(selected, verifications)} className="w-full bg-violet-600 mt-4">Xác nhận</Button>
    </div>
  );
}

function WorkingPrefsInput({ onComplete }: { onComplete: (prefs: any) => void }) {
  const [salary, setSalary] = useState(15);
  const [style, setStyle] = useState('Văn phòng truyền thống');
  const [loc, setLoc] = useState('Hà Nội');
  const [time, setTime] = useState('Full-time');

  return (
    <Card className="bg-slate-800/50 border-slate-700">
      <CardContent className="p-5 space-y-6">
        <div className="space-y-3">
          <label className="text-sm font-medium text-slate-200">Mức lương mong muốn (triệu/tháng): {salary}</label>
          <input type="range" min="1" max="100" value={salary} onChange={e => setSalary(Number(e.target.value))} className="w-full accent-violet-500" />
        </div>
        <div className="space-y-3">
          <label className="text-sm font-medium text-slate-200">Phong cách làm việc</label>
          <div className="flex flex-wrap gap-2">
            {['Văn phòng truyền thống','Hybrid (kết hợp)','Remote hoàn toàn','Linh hoạt theo dự án'].map(s => (
              <button key={s} onClick={() => setStyle(s)} className={`px-3 py-1.5 rounded-full text-xs border ${style === s ? 'bg-violet-600 text-white border-violet-500' : 'bg-slate-800 text-slate-400 border-slate-700'}`}>{s}</button>
            ))}
          </div>
        </div>
        <div className="space-y-3">
          <label className="text-sm font-medium text-slate-200">Thời gian làm việc</label>
          <div className="flex flex-wrap gap-2">
            {['Full-time','Part-time','Freelance','Intern/thực tập'].map(s => (
              <button key={s} onClick={() => setTime(s)} className={`px-3 py-1.5 rounded-full text-xs border ${time === s ? 'bg-violet-600 text-white border-violet-500' : 'bg-slate-800 text-slate-400 border-slate-700'}`}>{s}</button>
            ))}
          </div>
        </div>
        <div className="space-y-3">
          <label className="text-sm font-medium text-slate-200">Địa điểm</label>
          <Input value={loc} onChange={e => setLoc(e.target.value)} className="bg-slate-900 border-slate-700" />
        </div>
        <Button onClick={() => onComplete({ salary, workStyle: style, location: loc, workTime: time })} className="w-full bg-violet-600">Lưu thông tin</Button>
      </CardContent>
    </Card>
  );
}

function ExperienceInput({ onComplete }: { onComplete: (data: AnalysisInputExperiences) => void }) {
  const [tab, setTab] = useState<'activities' | 'competitions' | 'certifications'>('activities');
  const [data, setData] = useState<AnalysisInputExperiences>({ activities: [], competitions: [], certifications: [] });

  const renderForm = () => {
    if (tab === 'activities') {
      return (
        <form onSubmit={e => {
          e.preventDefault();
          const form = e.target as HTMLFormElement;
          const act = {
            name: (form.elements.namedItem('name') as HTMLInputElement).value,
            role: (form.elements.namedItem('role') as HTMLInputElement).value,
            duration: (form.elements.namedItem('duration') as HTMLInputElement).value,
            achievement: (form.elements.namedItem('achievement') as HTMLInputElement).value
          };
          if (act.name) setData(p => ({ ...p, activities: [...(p.activities || []), act] }));
          form.reset();
        }} className="space-y-3">
          <Input name="name" placeholder="Tên hoạt động..." className="bg-slate-900 border-slate-700" required />
          <Input name="role" placeholder="Vai trò..." className="bg-slate-900 border-slate-700" />
          <Input name="duration" placeholder="Thời gian tham gia..." className="bg-slate-900 border-slate-700" />
          <Input name="achievement" placeholder="Thành tích / kết quả..." className="bg-slate-900 border-slate-700" />
          <Button type="submit" variant="secondary" className="w-full bg-slate-700 hover:bg-slate-600 text-white">+ Thêm hoạt động</Button>
        </form>
      );
    }
    if (tab === 'competitions') {
      return (
        <form onSubmit={e => {
          e.preventDefault();
          const form = e.target as HTMLFormElement;
          const comp = {
            name: (form.elements.namedItem('name') as HTMLInputElement).value,
            field: (form.elements.namedItem('field') as HTMLInputElement).value,
            result: (form.elements.namedItem('result') as HTMLInputElement).value,
            knowledgeGained: (form.elements.namedItem('knowledgeGained') as HTMLInputElement).value
          };
          if (comp.name) setData(p => ({ ...p, competitions: [...(p.competitions || []), comp] }));
          form.reset();
        }} className="space-y-3">
          <Input name="name" placeholder="Tên cuộc thi..." className="bg-slate-900 border-slate-700" required />
          <Input name="field" placeholder="Lĩnh vực..." className="bg-slate-900 border-slate-700" />
          <Input name="result" placeholder="Kết quả đạt được..." className="bg-slate-900 border-slate-700" />
          <Input name="knowledgeGained" placeholder="Kiến thức/kỹ năng đạt được..." className="bg-slate-900 border-slate-700" />
          <Button type="submit" variant="secondary" className="w-full bg-slate-700 hover:bg-slate-600 text-white">+ Thêm cuộc thi</Button>
        </form>
      );
    }
    if (tab === 'certifications') {
      return (
        <form onSubmit={e => {
          e.preventDefault();
          const form = e.target as HTMLFormElement;
          const cert = {
            name: (form.elements.namedItem('name') as HTMLInputElement).value,
            issuer: (form.elements.namedItem('issuer') as HTMLInputElement).value,
            year: (form.elements.namedItem('year') as HTMLInputElement).value
          };
          if (cert.name) setData(p => ({ ...p, certifications: [...(p.certifications || []), cert] }));
          form.reset();
        }} className="space-y-3">
          <Input name="name" placeholder="Tên chứng chỉ..." className="bg-slate-900 border-slate-700" required />
          <Input name="issuer" placeholder="Tổ chức cấp..." className="bg-slate-900 border-slate-700" />
          <Input name="year" placeholder="Năm đạt được..." className="bg-slate-900 border-slate-700" />
          <Button type="submit" variant="secondary" className="w-full bg-slate-700 hover:bg-slate-600 text-white">+ Thêm chứng chỉ</Button>
        </form>
      );
    }
  };

  return (
    <Card className="bg-slate-800/50 border-slate-700">
      <CardContent className="p-4 space-y-4">
        <div className="flex bg-slate-900 rounded-lg p-1">
          <button onClick={() => setTab('activities')} className={`flex-1 text-xs py-2 rounded-md transition-colors ${tab === 'activities' ? 'bg-slate-700 text-white' : 'text-slate-400 hover:text-white'}`}>Hoạt động</button>
          <button onClick={() => setTab('competitions')} className={`flex-1 text-xs py-2 rounded-md transition-colors ${tab === 'competitions' ? 'bg-slate-700 text-white' : 'text-slate-400 hover:text-white'}`}>Cuộc thi</button>
          <button onClick={() => setTab('certifications')} className={`flex-1 text-xs py-2 rounded-md transition-colors ${tab === 'certifications' ? 'bg-slate-700 text-white' : 'text-slate-400 hover:text-white'}`}>Chứng chỉ</button>
        </div>
        
        {renderForm()}
        
        <div className="space-y-3 mt-4">
          {data.activities && data.activities.length > 0 && (
            <div className="space-y-1">
              <p className="text-xs font-semibold text-slate-400">Hoạt động ngoại khóa</p>
              {data.activities.map((a, i) => <div key={i} className="text-xs text-slate-300 p-2 bg-slate-800 rounded">{a.name}</div>)}
            </div>
          )}
          {data.competitions && data.competitions.length > 0 && (
            <div className="space-y-1">
              <p className="text-xs font-semibold text-slate-400">Cuộc thi & sự kiện</p>
              {data.competitions.map((a, i) => <div key={i} className="text-xs text-slate-300 p-2 bg-slate-800 rounded">{a.name}</div>)}
            </div>
          )}
          {data.certifications && data.certifications.length > 0 && (
            <div className="space-y-1">
              <p className="text-xs font-semibold text-slate-400">Chứng chỉ</p>
              {data.certifications.map((a, i) => <div key={i} className="text-xs text-slate-300 p-2 bg-slate-800 rounded">{a.name}</div>)}
            </div>
          )}
        </div>
        
        <Button onClick={() => onComplete(data)} className="w-full bg-violet-600 mt-4">Lưu và Tiếp tục</Button>
      </CardContent>
    </Card>
  );
}
