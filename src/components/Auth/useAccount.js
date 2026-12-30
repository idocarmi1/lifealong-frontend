import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase.js'

// A stored session is a hint. Check the user with Auth before mounting private routes.
// Never await another Supabase call inside the auth event callback.
export default function useAccount() {
  const [account, setAccount] = useState({ status: supabase ? 'loading' : 'missing' })

  useEffect(() => {
    if (!supabase) return
    let version = 0
    let verifiedId
    let timer

    async function verify(id, current) {
      try {
        const { data, error } = await supabase.auth.getUser()
        if (current !== version) return
        if (error || data.user?.id !== id) {
          setAccount({ status: error?.status >= 400 && error.status < 500
            && error.status !== 429 ? 'guest' : 'unavailable' })
          return
        }
        const { data: profile } = await supabase.from('profiles')
          .select('display_name').eq('id', id).maybeSingle()
        if (current !== version) return
        verifiedId = id
        setAccount({ status: 'ready', id, name: profile?.display_name?.trim() })
      } catch {
        if (current === version) setAccount({ status: 'unavailable' })
      }
    }

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      const id = session?.user?.id
      if (id && id === verifiedId && event !== 'USER_UPDATED') return
      const current = ++version
      clearTimeout(timer)
      verifiedId = undefined
      if (!id) {
        setAccount({ status: 'guest' })
        return
      }
      setAccount({ status: 'loading' })
      timer = setTimeout(() => verify(id, current), 0)
    })
    return () => {
      version++
      clearTimeout(timer)
      subscription.unsubscribe()
    }
  }, [])

  return { ...account, rename: name => setAccount(prev =>
    prev.id === account.id ? { ...prev, name } : prev) }
}
