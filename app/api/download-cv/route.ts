import { site } from "@/lib/site"

// Endereço antigo do currículo em texto: agora leva ao PDF, para existir uma única versão.
export async function GET() {
  return new Response(null, { status: 307, headers: { Location: site.cv } })
}
