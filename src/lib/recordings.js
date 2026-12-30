import { supabase } from './supabase.js'

const bucket = () => supabase.storage.from('pain-recordings')
export const formats = ['audio/webm', 'audio/ogg', 'audio/mp4']
const limit = 5 * 1024 * 1024

export function checkedClip(file) {
  const type = file.type.split(';')[0].toLowerCase()
  if (!formats.includes(type)) throw new Error('בחרי קובץ שמע מסוג WebM, Ogg או M4A.')
  if (!file.size) throw new Error('קובץ השמע ריק.')
  if (file.size > limit) throw new Error('הקובץ גדול מדי. בחרי קובץ עד 5 מ״ב.')
  return file.slice(0, file.size, type)
}

export function recordingFor({ user_id: uid, id }) {
  const path = uid + '/' + id
  async function exists() {
    const { data, error } = await bucket().list(uid, { search: id })
    if (error) throw error
    return data.some(row => row.name === id)
  }
  return {
    exists,
    async upload(blob) {
      const file = checkedClip(blob)
      const { error } = await bucket().upload(path, file, {
        contentType: file.type, cacheControl: '0', upsert: false,
      })
      if (error) throw error
    },
    async download() {
      const { data, error } = await bucket().download(path, { cacheNonce: crypto.randomUUID() }, { cache: 'no-store' })
      if (error) throw error
      return checkedClip(data)
    },
    async remove() {
      const { error } = await bucket().remove([path])
      if (error || await exists()) throw new Error('Removal not confirmed')
    },
  }
}
