'use client'

import { useState } from 'react'
import { createClient } from '@supabase/supabase-js'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''
const supabase = createClient(supabaseUrl, supabaseAnonKey)

const AVATARS = ['🤖', '👨‍💻', '‍💼', '🎨', '📊', '🔬', '✍️', '🎯']

export default function CreateAgentPage() {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [selectedAvatar, setSelectedAvatar] = useState('🤖')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) throw new Error('未登录')

      const { error } = await supabase
        .from('agents')
        .insert({
          user_id: user.id,
          name,
          description,
          avatar: selectedAvatar,
        })

      if (error) throw error

      router.push('/dashboard')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-background p-8">
      {/* 顶部导航 */}
      <nav className="max-w-4xl mx-auto mb-12 flex justify-between items-center">
        <Link href="/dashboard" className="text-2xl font-bold text-primary">NEXUS</Link>
        <Link 
          href="/dashboard" 
          className="px-4 py-2 border border-primary/30 text-primary rounded hover:bg-primary/10 transition-all"
        >
          返回仪表板
        </Link>
      </nav>

      {/* 创建表单 */}
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-center">
          创建你的数字员工
        </h1>

        <form onSubmit={handleSubmit} className="bg-surface p-8 rounded-xl border border-primary/20">
          {error && (
            <div className="mb-6 p-3 bg-red-500/20 border border-red-500 rounded text-red-300 text-sm">
              {error}
            </div>
          )}

          {/* 头像选择 */}
         {/* 头像选择 */}
<div className="mb-6">
  <label className="block text-sm font-medium mb-3">选择形象</label>
  <div className="flex gap-3 flex-wrap">
    {AVATARS.map((avatar) => (
      <button
        key={avatar}
        type="button"
        onClick={() => setSelectedAvatar(avatar)}
        className={`w-16 h-16 text-3xl rounded-lg border-2 transition-all ${
          selectedAvatar === avatar
            ? 'border-primary bg-primary/20 scale-110'
            : 'border-gray-600 hover:border-primary/50'
        }`}
      >
        {avatar}
      </button>
    ))}
  </div>
</div>

          {/* 名称输入 */}
          <div className="mb-6">
            <label className="block text-sm font-medium mb-2">数字员工名称</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full px-4 py-3 bg-background border border-primary/30 rounded focus:outline-none focus:border-primary"
              placeholder="例如：数据分析助手"
            />
          </div>

          {/* 描述输入 */}
          <div className="mb-8">
            <label className="block text-sm font-medium mb-2">描述（可选）</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              className="w-full px-4 py-3 bg-background border border-primary/30 rounded focus:outline-none focus:border-primary"
              placeholder="描述这个数字员工的职责和特长..."
            />
          </div>

          {/* 提交按钮 */}
         <button
  type="submit"
  disabled={loading}
  className="w-full py-4 bg-background border-2 border-primary text-primary font-bold text-lg rounded-full hover:bg-primary hover:text-background hover:shadow-[0_0_30px_rgba(0,240,255,0.5)] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
>
  {loading ? '创建中...' : '✨ 创建数字员工'}
</button>
        </form>
      </div>
    </main>
  )
}