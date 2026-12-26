import { full } from '../data/llms'

export const GET = () => new Response(full(), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
