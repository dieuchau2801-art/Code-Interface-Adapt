import { useGetStats } from '@workspace/api-client-react';
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Brain, Compass, Target, Sparkles, TrendingUp, Briefcase } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

export default function Landing() {
  const { data: stats, isLoading: statsLoading } = useGetStats();

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-purple-200">
      {/* Navbar */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src="/logo.jpg" alt="LectAI Logo" className="w-8 h-8 rounded-md" onError={(e) => (e.currentTarget.style.display = 'none')} />
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-violet-600 to-purple-500">LectAI</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a href="#features" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Tính năng</a>
            <a href="#stats" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Thống kê</a>
            <a href="#testimonials" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Đánh giá</a>
          </nav>
          <div>
            <Link href="/interview">
              <Button className="bg-gradient-to-r from-violet-600 to-purple-500 hover:from-violet-700 hover:to-purple-600 text-white rounded-full px-6">
                Bắt đầu ngay
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative pt-24 pb-32 overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-violet-100 via-background to-background dark:from-violet-900/20" />
          <div className="container mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="max-w-3xl mx-auto"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300 text-sm font-medium mb-6">
                <Sparkles className="w-4 h-4" />
                <span>Trợ lý hướng nghiệp AI dành riêng cho bạn</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-tight">
                Khám phá con đường <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-purple-500">
                  sự nghiệp phù hợp nhất
                </span>
                <br/>với bạn
              </h1>
              <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
                LectAI sử dụng trí tuệ nhân tạo để phân tích tính cách, kỹ năng và sở thích của bạn, từ đó đề xuất lộ trình nghề nghiệp tối ưu tại thị trường Việt Nam.
              </p>
              <Link href="/interview">
                <Button size="lg" className="h-14 px-8 text-lg rounded-full bg-gradient-to-r from-violet-600 to-purple-500 hover:from-violet-700 hover:to-purple-600 text-white shadow-xl shadow-purple-500/25 transition-all hover:scale-105">
                  Trò chuyện với CiCi ngay
                </Button>
              </Link>
              <p className="mt-4 text-sm text-muted-foreground">Miễn phí 100%. Không cần đăng ký.</p>
            </motion.div>
          </div>
        </section>

        {/* Stats Section */}
        <section id="stats" className="py-20 bg-slate-50 dark:bg-slate-900/50">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
              <Card className="border-none shadow-sm bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm">
                <CardContent className="p-6 text-center">
                  {statsLoading ? (
                    <Skeleton className="h-10 w-24 mx-auto mb-2" />
                  ) : (
                    <div className="text-4xl font-bold text-violet-600 mb-2">{stats?.totalUsers}+</div>
                  )}
                  <div className="text-sm font-medium text-muted-foreground">Học sinh đã trải nghiệm</div>
                </CardContent>
              </Card>
              <Card className="border-none shadow-sm bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm">
                <CardContent className="p-6 text-center">
                  {statsLoading ? (
                    <Skeleton className="h-10 w-24 mx-auto mb-2" />
                  ) : (
                    <div className="text-4xl font-bold text-violet-600 mb-2">{stats?.avgRating ? `${stats.avgRating.toFixed(1)}⭐` : '—'}</div>
                  )}
                  <div className="text-sm font-medium text-muted-foreground">Điểm hài lòng trung bình</div>
                </CardContent>
              </Card>
              <Card className="border-none shadow-sm bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm">
                <CardContent className="p-6 text-center">
                  <div className="text-4xl font-bold text-violet-600 mb-2">3+</div>
                  <div className="text-sm font-medium text-muted-foreground">Trường THPT hợp tác</div>
                </CardContent>
              </Card>
              <Card className="border-none shadow-sm bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm">
                <CardContent className="p-6 text-center">
                  <div className="text-4xl font-bold text-violet-600 mb-2">500+</div>
                  <div className="text-sm font-medium text-muted-foreground">Doanh nghiệp trong dữ liệu</div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Tại sao chọn LectAI?</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Hệ thống phân tích chuyên sâu kết hợp với dữ liệu thị trường việc làm thực tế.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <motion.div whileHover={{ y: -5 }} className="bg-card rounded-2xl p-8 border shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-violet-100 dark:bg-violet-900/30 text-violet-600 dark:text-violet-400 flex items-center justify-center mb-6">
                  <Brain className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-3">AI Phân Tích Đa Chiều</h3>
                <p className="text-muted-foreground">Đánh giá toàn diện dựa trên tính cách (Holland, Big 5), kỹ năng, và sở thích qua một cuộc trò chuyện tự nhiên.</p>
              </motion.div>
              <motion.div whileHover={{ y: -5 }} className="bg-card rounded-2xl p-8 border shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 flex items-center justify-center mb-6">
                  <Compass className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-3">Lộ Trình Cá Nhân Hóa</h3>
                <p className="text-muted-foreground">Nhận báo cáo chi tiết về các nhóm ngành phù hợp: Tối ưu nhất, Mở rộng, và Thử thách bản thân.</p>
              </motion.div>
              <motion.div whileHover={{ y: -5 }} className="bg-card rounded-2xl p-8 border shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-fuchsia-100 dark:bg-fuchsia-900/30 text-fuchsia-600 dark:text-fuchsia-400 flex items-center justify-center mb-6">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-3">Dữ Liệu Thị Trường Thực Tế</h3>
                <p className="text-muted-foreground">Khớp nối định hướng của bạn với nhu cầu tuyển dụng, mức lương và xu hướng phát triển tại Việt Nam.</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section id="testimonials" className="py-24 bg-slate-50 dark:bg-slate-900/50">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Câu chuyện thành công</h2>
              <p className="text-lg text-muted-foreground">Khám phá cách LectAI giúp các bạn trẻ tìm thấy hướng đi.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { quote: "Trò chuyện với CiCi giống như nói chuyện với một người chị khóa trên. Rất tâm lý và phân tích cực kỳ logic, giúp em tự tin chọn ngành Truyền thông.", name: "Minh Anh", role: "Học sinh lớp 12" },
                { quote: "Báo cáo kết quả của LectAI chi tiết đến mức chỉ ra cả những kỹ năng mềm em còn thiếu để làm Data Analyst. Một công cụ tuyệt vời!", name: "Hoàng Tuấn", role: "Sinh viên năm 2" },
                { quote: "Lúc đầu em khá mông lung giữa Kinh doanh và Thiết kế. Bài test tính cách và gợi ý nghề nghiệp đã giúp em nhận ra mình hợp làm Product Manager.", name: "Thu Hà", role: "Học sinh lớp 11" }
              ].map((t, i) => (
                <Card key={i} className="bg-card">
                  <CardContent className="p-8">
                    <div className="flex gap-1 text-yellow-400 mb-4">
                      {[1,2,3,4,5].map(star => <span key={star}>⭐</span>)}
                    </div>
                    <p className="text-muted-foreground mb-6 italic">"{t.quote}"</p>
                    <div className="font-semibold">{t.name}</div>
                    <div className="text-sm text-muted-foreground">{t.role}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t py-12 bg-background">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <img src="/logo.jpg" alt="LectAI Logo" className="w-6 h-6 rounded" onError={(e) => (e.currentTarget.style.display = 'none')} />
            <span className="text-xl font-bold">LectAI</span>
          </div>
          <p className="text-muted-foreground mb-8">Understand Yourself. Choose Your Future.</p>
          <div className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} LectAI. Mọi quyền được bảo lưu.
          </div>
        </div>
      </footer>
    </div>
  );
}
