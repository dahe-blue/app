import { ChevronRight, CreditCard, Heart, Image, Settings, Smile, Ticket, Tv } from 'lucide-react'
import { Avatar } from '../components/Avatar'
import { NavBar } from '../components/NavBar'
import { useUserStore } from '../store/userStore'

const groups = [
  [{ label: '支付', icon: CreditCard, color: 'text-emerald-500' }],
  [
    { label: '收藏', icon: Heart, color: 'text-yellow-500' },
    { label: '朋友圈', icon: Image, color: 'text-green-500' },
    { label: '视频号', icon: Tv, color: 'text-red-500' },
    { label: '卡包', icon: Ticket, color: 'text-blue-500' },
    { label: '表情', icon: Smile, color: 'text-pink-500' },
  ],
  [{ label: '设置', icon: Settings, color: 'text-gray-500' }],
]

export function MePage() {
  const currentUser = useUserStore((state) => state.currentUser)

  return (
    <div>
      <NavBar title="我" />
      <div className="space-y-2 bg-[#EDEDED] py-2">
        <section className="flex items-center justify-between bg-white px-4 py-5">
          <div className="flex items-center gap-3">
            <Avatar text={currentUser.avatarText} size={58} className="text-lg" />
            <div>
              <div className="text-lg font-semibold text-[#191919]">{currentUser.name}</div>
              <div className="text-xs text-gray-500">微信号：{currentUser.wechatId}</div>
            </div>
          </div>
          <div className="text-xs text-gray-400">二维码</div>
        </section>

        {groups.map((group, groupIndex) => (
          <section key={groupIndex} className="bg-white">
            {group.map((item) => {
              const Icon = item.icon
              return (
                <div key={item.label} className="flex h-12 items-center justify-between border-b border-gray-100 px-4 last:border-b-0">
                  <div className="flex items-center gap-3">
                    <Icon size={18} className={item.color} />
                    <span className="text-sm">{item.label}</span>
                  </div>
                  <ChevronRight size={18} className="text-gray-300" />
                </div>
              )
            })}
          </section>
        ))}
      </div>
    </div>
  )
}
