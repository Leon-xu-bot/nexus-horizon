'use client'

import { useState } from 'react'
import { createClient } from '@supabase/supabase-js'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''
const supabase = createClient(supabaseUrl, supabaseAnonKey)

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isSignUp, setIsSignUp] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (isSignUp) {
      const { error } = await supabase.auth.signUp({
        email,
        password,
      })
      if (error) {
        setError(error.message)
      } else {
        alert('注册成功！请检查邮箱验证。')
      }
    } else {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })
      if (error) {
        setError(error.message)
      } else {
        router.push('/dashboard')
      }
    }
  }

  return (
    <main className="min-h-screen bg-background flex items-center justify-center p-8">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-primary mb-2">NEXUS</h1>
          <p className="text-muted">进入数字生命世界</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-surface p-8 rounded-xl border border-primary/20">
          <h2 className="text-2xl font-bold mb-6 text-center">
            {isSignUp ? '创建账户' : '欢迎回来'}
          </h2>

          {error && (
            <div className="mb-4 p-3 bg-red-500/20 border border-red-500 rounded text-red-300 text-sm">
              {error}
            </div>
          )}

          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">邮箱</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-2 bg-background border border-primary/30 rounded focus:outline-none focus:border-primary"
              placeholder="you@example.com"
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium mb-2">密码</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-2 bg-background border border-primary/30 rounded focus:outline-none focus:border-primary"
              placeholder="••••••••"
            />
          </div>

          <button
  type="submit"
  className="w-full py-3 bg-background border-2 border-primary text-primary font-bold rounded hover:bg-primary hover:text-background hover:shadow-[0_0_30px_rgba(0,240,255,0.6)] transition-all transform hover:scale-105"
>
  {isSignUp ? '注册' : '登录'}
</button>

          <p className="mt-4 text-center text-sm text-muted">
            {isSignUp ? '已有账户？' : '还没有账户？'}{' '}
            <button
              type="button"
              onClick={() => setIsSignUp(!isSignUp)}
              className="text-primary hover:underline"
            >
              {isSignUp ? '登录' : '注册'}
            </button>
          </p>
        </form>

        <div className="mt-6 text-center">
          <Link href="/" className="text-muted hover:text-primary text-sm">
            返回主页
          </Link>
        </div>
      </div>
    </main>
  )
}