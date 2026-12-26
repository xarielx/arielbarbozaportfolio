import { brief } from '../data/llms'

export const GET = () => new Response(brief(), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
