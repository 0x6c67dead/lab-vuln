import { NextRequest, NextResponse } from "next/server"
import SecurityConfig from "@/shared/config/security" 


export async function middleware(req: NextRequest) {

    console.log(req)

    // securityHeaders()

    if(SecurityConfig.rateLimit){
      // await rateLimit(req)
    }

    if(SecurityConfig.auth){
      // await authenticate(req)
    } 

    // await authorize(req)

    return NextResponse.next()
}

export const config = {
  matcher: [   
    "/dashboard/:path*",
    "/admin/:path*",
    "/api/:path*",
  ]
}

