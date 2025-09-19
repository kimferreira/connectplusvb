import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function middleware(request: NextRequest) {
  // Permitir acesso a todas as rotas administrativas sem verificação
  if (request.nextUrl.pathname.startsWith("/admin")) {
    return NextResponse.next()
  }

  // Permitir acesso a todas as rotas de lojista sem verificação
  if (request.nextUrl.pathname.startsWith("/merchant/dashboard")) {
    return NextResponse.next()
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/admin/:path*", "/merchant/dashboard/:path*"],
}
