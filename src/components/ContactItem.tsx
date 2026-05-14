import type { Contact } from '../types'
import { Avatar } from './Avatar'

interface ContactItemProps {
  contact: Contact
}

export function ContactItem({ contact }: ContactItemProps) {
  return (
    <div className="flex items-center gap-3 border-b border-gray-100 bg-white px-3 py-2.5">
      <Avatar text={contact.avatarText} />
      <span className="text-sm text-[#191919]">{contact.name}</span>
    </div>
  )
}
