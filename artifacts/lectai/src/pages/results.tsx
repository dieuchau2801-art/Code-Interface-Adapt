import React, { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { useSubmitFeedback } from '@workspace/api-client-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Home, ArrowLeft, Printer, Star, Briefcase, TrendingUp, Target, ChevronRight } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

import type { AnalysisResult } from '@workspace/api-client-react';

export default function Results() {
  const [location, setLocation] = useLocation();
  const { toast } = useToast();
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);

  useEffect(() => {
    // Read from window.history.state
    const state = window.history.state;
    if (state?.result) {
      setResult(state.result);
      // Show feedback modal after 3 seconds
      const timer = setTimeout(() => setShowFeedback(true), 3000);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, []);

  if (!result) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="text-center max-w-md">
          <div className="w-16 h-16 bg-slate-200 rounded-full flex items-center justify-center mx-auto mb-4">
            <Target className="w-8 h-8 text-slate-400" />
          </div>
          <h2 className="text-2xl font-bold mb-2 text-slate-800">Chưa có dữ liệu phân tích</h2>
          <p className="text-slate-600 mb-6">Vui lòng hoàn thành bài phỏng vấn với CiCi để nhận báo cáo định hướng nghề nghiệp.</p>
          <Button onClick={() => setLocation('/interview')} className="bg-violet-600 hover:bg-violet-700 rounded-full px-6">
            <ArrowLeft className="w-4 h-4 mr-2" /> Quay lại phỏng vấn
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-24">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-40">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src="/logo.jpg" alt="LectAI Logo" className="h-8 rounded" onError={(e) => (e.currentTarget.style.display = 'none')} />
            <span className="font-bold text-lg hidden sm:inline-block">LectAI</span>
          </div>
          <h1 className="text-lg font-bold truncate mx-4 hidden md:block">Báo cáo Định hướng Nghề nghiệp</h1>
          <div className="flex items-center gap-2 sm:gap-3">
            <Button variant="ghost" size="sm" onClick={() => setLocation('/')} className="text-slate-600 hover:text-violet-600">
              <Home className="w-4 h-4 sm:mr-2" /> <span className="hidden sm:inline">Trang chủ</span>
            </Button>
            <Button variant="ghost" size="sm" onClick={() => setLocation('/interview')} className="text-slate-600 hover:text-violet-600">
              <ArrowLeft className="w-4 h-4 sm:mr-2" /> <span className="hidden sm:inline">Làm lại</span>
            </Button>
            <Button onClick={() => window.print()} className="bg-violet-600 hover:bg-violet-700 text-white shadow-sm print:hidden">
              <Printer className="w-4 h-4 sm:mr-2" /> <span className="hidden sm:inline">Tải báo cáo</span>
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 max-w-5xl mt-8 space-y-8">
        
        {/* Career Groups */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Briefcase className="w-6 h-6 text-violet-600" />
            Nhóm ngành đề xuất
          </h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            <CareerCard group={result.best_fit} type="best_fit" />
            <CareerCard group={result.expansion} type="expansion" />
            <CareerCard group={result.challenge} type="challenge" />
          </div>
        </section>

        {/* Skill Assessment */}
        <section className="space-y-6 mt-12">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Target className="w-6 h-6 text-violet-600" />
            Đánh giá năng lực
          </h2>
          <Card>
            <CardContent className="p-6">
              <div className="space-y-6">
                {result.skillScores.map(skill => (
                  <div key={skill.skillId} className="flex flex-col sm:flex-row sm:items-center gap-4">
                    <div className="w-full sm:w-1/3 flex justify-between sm:block">
                      <span className="font-medium text-slate-800">{skill.skillName || skill.skillId}</span>
                      <span className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-md sm:hidden">{skill.level}</span>
                    </div>
                    <div className="w-full sm:w-1/2">
                      <Progress value={skill.score} className="h-2" />
                    </div>
                    <div className="w-full sm:w-1/6 hidden sm:flex items-center gap-2 justify-end">
                      <span className="font-semibold text-violet-600">{skill.score}%</span>
                      <span className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-md whitespace-nowrap">{skill.level}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Improvement Plan */}
        <section className="space-y-6 mt-12 print:break-before-page">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-violet-600" />
            Lộ trình phát triển
          </h2>
          <div className="space-y-4">
            {result.improvementPlan.map((plan, i) => (
              <Card key={i} className="border-l-4 border-l-violet-500">
                <CardContent className="p-6">
                  <div className="flex flex-col sm:flex-row gap-4 sm:items-start">
                    <div className="w-8 h-8 rounded-full bg-violet-100 text-violet-700 flex items-center justify-center font-bold shrink-0">
                      {i + 1}
                    </div>
                    <div className="flex-1 space-y-2">
                      <h3 className="text-lg font-bold">{plan.skill}</h3>
                      <p className="text-slate-600">{plan.method}</p>
                      {plan.resources && plan.resources.length > 0 && (
                        <div className="mt-4 pt-4 border-t border-slate-100">
                          <p className="text-sm font-medium mb-2 text-slate-700">Tài nguyên gợi ý:</p>
                          <ul className="list-disc list-inside pl-4 text-sm text-slate-600 space-y-1">
                            {plan.resources.map((r, idx) => <li key={idx}>{r}</li>)}
                          </ul>
                        </div>
                      )}
                    </div>
                    <div className="shrink-0 pt-2 sm:pt-0">
                      <span className="inline-flex items-center gap-1 bg-amber-100 text-amber-800 text-xs font-medium px-2.5 py-1 rounded-full">
                        ⏱️ {plan.timeEstimate}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

      </main>

      <FeedbackModal open={showFeedback} onOpenChange={setShowFeedback} />
    </div>
  );
}

function CareerCard({ group, type }: { group: any, type: 'best_fit' | 'expansion' | 'challenge' }) {
  const typeMap = {
    best_fit: { color: 'violet', label: 'Tối ưu nhất', icon: '⭐' },
    expansion: { color: 'blue', label: 'Mở rộng', icon: '🌱' },
    challenge: { color: 'amber', label: 'Thử thách', icon: '🔥' }
  };
  const config = typeMap[type];

  return (
    <Card className="flex flex-col h-full overflow-hidden hover:shadow-lg transition-shadow border-slate-200">
      <div className={`h-2 w-full bg-${config.color}-500`} />
      <CardHeader className="pb-4">
        <div className="flex justify-between items-start mb-2">
          <span className={`text-xs font-bold uppercase tracking-wider text-${config.color}-600 bg-${config.color}-50 px-2 py-1 rounded`}>
            {config.icon} {config.label}
          </span>
          <span className="text-sm font-bold bg-slate-100 px-2 py-1 rounded">{group.matchScore}% Phù hợp</span>
        </div>
        <CardTitle className="text-xl">{group.groupName}</CardTitle>
        <CardDescription className="line-clamp-2">{group.matchStrength}</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col gap-6">
        <div>
          <h4 className="text-sm font-semibold mb-2 text-slate-700">Vị trí cụ thể</h4>
          <div className="flex flex-wrap gap-1.5">
            {group.specificRoles?.map((role: string, i: number) => (
              <span key={i} className="text-xs bg-slate-100 text-slate-700 px-2 py-1 rounded border">{role}</span>
            ))}
          </div>
        </div>
        
        <div>
          <h4 className="text-sm font-semibold mb-2 text-slate-700">Thị trường</h4>
          <div className="bg-slate-50 p-3 rounded-lg text-sm space-y-2 border border-slate-100">
            <div className="flex justify-between">
              <span className="text-slate-500">Mức lương:</span>
              <span className="font-medium">{group.marketData?.averageSalary || '--'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Tăng trưởng:</span>
              <span className="font-medium text-green-600">{group.marketData?.growthRate || '--'}</span>
            </div>
          </div>
        </div>

        <div className="mt-auto pt-4 border-t">
          <details className="group">
            <summary className="text-sm font-medium text-violet-600 cursor-pointer list-none flex items-center justify-between">
              Lý do phù hợp <ChevronRight className="w-4 h-4 group-open:rotate-90 transition-transform" />
            </summary>
            <ul className="mt-3 space-y-2">
              {group.fitReasons?.map((r: string, i: number) => (
                <li key={i} className="text-sm text-slate-600 flex items-start gap-2">
                  <span className="text-violet-400 mt-0.5">•</span> <span>{r}</span>
                </li>
              ))}
            </ul>
          </details>
        </div>
      </CardContent>
    </Card>
  );
}

function FeedbackModal({ open, onOpenChange }: { open: boolean, onOpenChange: (open: boolean) => void }) {
  const submitFeedback = useSubmitFeedback();
  const { toast } = useToast();
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');

  const handleSubmit = () => {
    if (rating === 0) return;
    submitFeedback.mutate({ data: { rating, comment: comment.trim() || undefined } }, {
      onSuccess: () => {
        onOpenChange(false);
        toast({ title: 'Cảm ơn bạn đã đánh giá! 💜', description: 'Đóng góp của bạn giúp CiCi ngày càng thông minh hơn.' });
      }
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center text-xl">Bạn thấy kết quả phân tích này hữu ích chứ? 💜</DialogTitle>
          <DialogDescription className="text-center">
            Giúp LectAI cải thiện hệ thống gợi ý bằng cách để lại đánh giá của bạn nhé.
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col items-center py-6 gap-6">
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map(star => (
              <button
                key={star}
                type="button"
                className="transition-transform hover:scale-110 focus:outline-none"
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                onClick={() => setRating(star)}
              >
                <Star className={`w-10 h-10 ${star <= (hoverRating || rating) ? 'fill-yellow-400 text-yellow-400' : 'text-slate-300'}`} />
              </button>
            ))}
          </div>
          <Textarea 
            placeholder="Chia sẻ thêm cảm nhận của bạn (không bắt buộc)..." 
            value={comment}
            onChange={e => setComment(e.target.value)}
            className="w-full resize-none bg-slate-50"
            rows={3}
          />
        </div>
        <DialogFooter className="flex-col sm:flex-row gap-2">
          <Button variant="ghost" onClick={() => onOpenChange(false)} className="w-full sm:w-auto">Bỏ qua</Button>
          <Button onClick={handleSubmit} disabled={rating === 0 || submitFeedback.isPending} className="w-full sm:w-auto bg-violet-600 hover:bg-violet-700">
            {submitFeedback.isPending ? 'Đang gửi...' : 'Gửi đánh giá'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
