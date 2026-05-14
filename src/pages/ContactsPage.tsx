import { BookOpen, MessageSquarePlus, Tag, Users } from 'lucide-react'
import { ContactItem } from '../components/ContactItem'
import { NavBar } from '../components/NavBar'
import { mockContacts } from '../mock/contacts'

const topEntries = [
  { label: '新的朋友', color: 'bg-amber-500', icon: MessageSquarePlus },
  { label: '群聊', color: 'bg-green-500', icon: Users },
  { label: '标签', color: 'bg-blue-500', icon: Tag },
  { label: '公众号', color: 'bg-orange-500', icon: BookOpen },
]

export function ContactsPage() {
  const groups = mockContacts.reduce<Record<string, typeof mockContacts>>((acc, contact) => {
    if (!acc[contact.initial]) acc[contact.initial] = []
    acc[contact.initial].push(contact)
    return acc
  }, {})

  const sortedInitials = Object.keys(groups).sort()

  return (
    <div className="relative">
      <NavBar title="通讯录" />
      <div>
        {topEntries.map((entry) => {
          const Icon = entry.icon
          return (
            <div key={entry.label} className="flex items-center gap-3 border-b border-gray-100 bg-white px-3 py-2.5">
              <div className={`flex h-11 w-11 items-center justify-center rounded-md text-white ${entry.color}`}>
                <Icon size={20} />
              </div>
              <span className="text-sm">{entry.label}</span>
            </div>
          )
        })}
      </div>
      {sortedInitials.map((initial) => (
        <section key={initial}>
          <div className="border-b border-gray-200 bg-[#f7f7f7] px-3 py-1 text-xs text-gray-500">{initial}</div>
          {groups[initial].map((contact) => (
            <ContactItem key={contact.id} contact={contact} />
          ))}
        </section>
      ))}
      <div className="pointer-events-none fixed right-3 top-24 text-[10px] leading-3 text-gray-400">
        {Array.from({ length: 26 }).map((_, index) => (
          <div key={index}>{String.fromCharCode(65 + index)}</div>
        ))}
      </div>
    </div>
  )
}
