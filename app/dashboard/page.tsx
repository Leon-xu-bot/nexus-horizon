'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@supabase/supabase-js'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''
const supabase = createClient(supabaseUrl, supabaseAnonKey)

interface Agent {
  id: string
  name: string
  avatar: string
  description?: string
  status: 'active' | 'inactive'
  user_id: string
  created_at: string
}

interface User {
  id: string
  email?: string
}

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null)
  const [agents, setAgents] = useState<Agent[]>([])
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const checkUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        router.push('/login')
      } else {
        setUser(user)
        // 获取用户的 Agents
        const { data: agentsData } = await supabase
          .from('agents')
          .select('*')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false })
        
        setAgents(agentsData || [])
        setLoading(false)
      }
    }
    checkUser()
  }, [router])

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/')
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-primary text-xl">加载中...</div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background p-8">
      {/* 顶部导航 */}
      <nav className="max-w-6xl mx-auto mb-12 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold text-primary">NEXUS</Link>
        <div className="flex items-center gap-4">
          <span className="text-muted text-sm">{user?.email}</span>
          <button
            onClick={handleLogout}
            className="px-4 py-2 border border-primary text-primary rounded hover:bg-primary hover:text-background transition-all"
          >
            退出
          </button>
        </div>
      </nav>

      {/* 仪表板内容 */}
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">欢迎回来 👋</h1>

        {/* 状态卡片 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="p-6 bg-surface rounded-xl border border-primary/30">
            <div className="text-3xl mb-2">🤖</div>
            <h3 className="text-lg font-bold text-primary mb-1">我的数字员工</h3>
            <p className="text-2xl font-bold text-text">{agents.length}</p>
            <p className="text-muted text-sm">点击创建第一个 AI 助手</p>
          </div>

          <div className="p-6 bg-surface rounded-xl border border-secondary/30">
            <div className="text-3xl mb-2">⚡</div>
            <h3 className="text-lg font-bold text-secondary mb-1">今日任务</h3>
            <p className="text-2xl font-bold text-text">0</p>
            <p className="text-muted text-sm">暂无待办任务</p>
          </div>

          <div className="p-6 bg-surface rounded-xl border border-accent/30">
            <div className="text-3xl mb-2">💎</div>
            <h3 className="text-lg font-bold text-accent mb-1">积分余额</h3>
            <p className="text-2xl font-bold text-text">0</p>
            <p className="text-muted text-sm">完成任务赚取积分</p>
          </div>
        </div>

        {/* 显示已创建的 Agents */}
        {agents.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6">我的数字员工</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {agents.map((agent) => (
                <div
                  key={agent.id}
                  className="p-6 bg-surface rounded-xl border border-primary/20 hover:border-primary/50 transition-all cursor-pointer"
                >
                  <div className="text-4xl mb-3">{agent.avatar}</div>
                  <h3 className="text-lg font-bold text-primary mb-2">{agent.name}</h3>
                  <p className="text-muted text-sm mb-4">{agent.description || '暂无描述'}</p>
                  <div className="flex gap-2">
                    <span className="px-2 py-1 bg-primary/20 text-primary text-xs rounded">
                      {agent.status === 'active' ? '活跃' : '暂停'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 创建 Agent 按钮 */}
        <div className="text-center py-12">
          <Link href="/create-agent">
            <button className="px-8 py-4 bg-background border-2 border-primary text-primary font-bold text-lg rounded-full hover:bg-primary hover:text-background hover:shadow-[0_0_30px_rgba(0,240,255,0.5)] transition-all transform hover:scale-105">
              + 创建数字员工
            </button>
          </Link>
          <p className="mt-4 text-muted">开始你的 AI 协作之旅</p>
        </div>
      </div>
    </main>
  )
}