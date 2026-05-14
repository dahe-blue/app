interface AvatarProps {
  src?: string
  text: string
  size?: number
  className?: string
}

export function Avatar({ src, text, size = 44, className = '' }: AvatarProps) {
  return (
    <div
      className={`flex items-center justify-center rounded-md bg-gradient-to-br from-green-400 to-emerald-600 text-white ${className}`}
      style={{ width: size, height: size }}
    >
      {src ? <img src={src} alt={text} className="h-full w-full rounded-md object-cover" /> : <span>{text.slice(0, 1)}</span>}
    </div>
  )
}
