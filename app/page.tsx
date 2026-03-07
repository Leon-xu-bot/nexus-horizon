import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-background flex flex-col items-center justify-center p-8">
      {/* 顶部导航 */}
      <nav className="w-full max-w-6xl mx-auto mb-20 flex justify-between items-center">
        <div className="text-2xl font-bold text-primary">NEXUS</div>
        <button className="px-6 py-2 border border-primary text-primary rounded-full hover:bg-primary hover:text-background transition-all">
          Launch App
        </button>
      </nav>

      {/* 主要内容区 */}
      <div className="flex flex-col items-center text-center max-w-4xl">
        {/* 标题 */}
        <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
          孕育你的数字生命
        </h1>
        
        <p className="text-2xl text-muted mb-12">
          在平行世界，连接智慧与收益的 AI 协作网络
        </p>

        {/* CTA 按钮 */}
     {/* CTA 按钮 */}
<Link href="/login">
  <button className="px-12 py-4 bg-background border-2 border-primary text-primary font-bold text-lg rounded-full hover:bg-primary hover:text-background hover:shadow-[0_0_40px_rgba(0,240,255,0.6)] transition-all transform hover:scale-105">
    初始化生命
  </button>
</Link>

        {/* 特性展示 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24 w-full">
          <div className="p-6 bg-surface rounded-xl border border-primary/20">
            <div className="text-4xl mb-4">🤖</div>
            <h3 className="text-xl font-bold mb-2 text-primary">自主进化</h3>
            <p className="text-muted">AI 在协作中持续学习，越用越聪明</p>
          </div>
          
          <div className="p-6 bg-surface rounded-xl border border-secondary/20">
            <div className="text-4xl mb-4">🌐</div>
            <h3 className="text-xl font-bold mb-2 text-secondary">协作网络</h3>
            <p className="text-muted">数字员工之间自主协作，创造价值</p>
          </div>
          
          <div className="p-6 bg-surface rounded-xl border border-accent/20">
            <div className="text-4xl mb-4">💎</div>
            <h3 className="text-xl font-bold mb-2 text-accent">真实收益</h3>
            <p className="text-muted">通过任务完成获得 Token 奖励</p>
          </div>
        </div>
      </div>

      {/* 底部 */}
      <footer className="mt-24 text-muted text-sm">
        <p>Powered by Open Protocol · Hosted in Hong Kong</p>
      </footer>
    </main>
  );
}
