import { Outlet, useLocation } from 'react-router-dom'
import { TabBar } from '../components/TabBar'

export function MainLayout() {
  const { pathname } = useLocation()
  const hideTabBar = /^\/chats\/.+/.test(pathname) || pathname === '/moments'

  return (
    <div className="min-h-screen bg-[#f0f0f0] px-2 py-0 sm:py-4">
      <div className="mx-auto min-h-screen w-full max-w-[420px] bg-wechat-bg text-wechat-text shadow-sm sm:min-h-[840px] sm:rounded-xl sm:shadow-lg">
        <div className="flex h-6 items-center justify-center bg-[#EDEDED] text-xs text-gray-500">9:41</div>
        <main className={hideTabBar ? '' : 'pb-14'}>
          <Outlet />
        </main>
        {hideTabBar ? null : <TabBar />}
      </div>
    </div>
  )
}
