import {
  AppWindow,
  ChevronRight,
  Eye,
  Gamepad2,
  Image,
  MapPin,
  ScanLine,
  Search,
  ShoppingBag,
  Smartphone,
  Tv,
  Waves,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { NavBar } from '../components/NavBar'

interface DiscoverItem {
  label: string
  icon: typeof Image
  color: string
  to?: string
}

const groups: DiscoverItem[][] = [
  [{ label: '朋友圈', icon: Image, color: 'text-emerald-500', to: '/moments' }],
  [
    { label: '视频号', icon: Tv, color: 'text-orange-500' },
    { label: '直播', icon: Waves, color: 'text-red-500' },
  ],
  [
    { label: '扫一扫', icon: ScanLine, color: 'text-green-500' },
    { label: '摇一摇', icon: Smartphone, color: 'text-blue-500' },
  ],
  [
    { label: '看一看', icon: Eye, color: 'text-yellow-500' },
    { label: '搜一搜', icon: Search, color: 'text-cyan-500' },
  ],
  [
    { label: '附近', icon: MapPin, color: 'text-violet-500' },
    { label: '购物', icon: ShoppingBag, color: 'text-pink-500' },
  ],
  [
    { label: '游戏', icon: Gamepad2, color: 'text-indigo-500' },
    { label: '小程序', icon: AppWindow, color: 'text-lime-500' },
  ],
]

export function DiscoverPage() {
  return (
    <div>
      <NavBar title="发现" />
      <div className="space-y-2 bg-[#EDEDED] py-2">
        {groups.map((group, groupIndex) => (
          <div key={groupIndex} className="bg-white">
            {group.map((item) => {
              const Icon = item.icon
              const content = (
                <>
                  <div className="flex items-center gap-3">
                    <Icon size={20} className={item.color} />
                    <span className="text-sm text-[#191919]">{item.label}</span>
                  </div>
                  <ChevronRight size={18} className="text-gray-300" />
                </>
              )

              return item.to ? (
                <Link
                  key={item.label}
                  to={item.to}
                  className="flex h-12 items-center justify-between border-b border-gray-100 px-3 last:border-b-0"
                >
                  {content}
                </Link>
              ) : (
                <div key={item.label} className="flex h-12 items-center justify-between border-b border-gray-100 px-3 last:border-b-0">
                  {content}
                </div>
              )
            })}
          </div>
        ))}
      </div>
    </div>
  )
}
