import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

function middleware(request: NextRequest) {
  // Chỉ xử lý nếu user truy cập đúng đường dẫn "/"
  if (request.nextUrl.pathname === '/') {
    const url = request.nextUrl.clone();
    
    // Check logic (ví dụ có cookie session không)
    const hasToken = request.cookies.has('session');

    url.pathname = hasToken ? '/dashboard' : '/dashboard';
    
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: '/', // Chỉ chạy middleware này khi vào trang chủ
};

export default middleware