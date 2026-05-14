import { ArrowLeft, MessageCircle, ThumbsUp } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Avatar } from '../components/Avatar'
import { mockMoments } from '../mock/moments'
import { useUserStore } from '../store/userStore'

export function MomentsPage() {
  const navigate = useNavigate()
  const currentUser = useUserStore((state) => state.currentUser)

  return (
    <div className="min-h-screen bg-white">
      <section className="relative h-56 bg-gradient-to-b from-sky-400 to-slate-600">
        <button type="button" className="absolute left-3 top-3 text-white" onClick={() => navigate(-1)}>
          <ArrowLeft size={20} />
        </button>
        <div className="absolute bottom-4 right-4 flex items-end gap-2">
          <span className="text-sm text-white">{currentUser.name}</span>
          <Avatar text={currentUser.avatarText} />
        </div>
      </section>

      <section className="px-3 pb-4">
        {mockMoments.map((moment) => (
          <article key={moment.id} className="flex gap-3 border-b border-gray-100 py-4">
            <Avatar text={moment.avatarText} size={42} />
            <div className="flex-1">
              <h3 className="text-sm font-semibold text-blue-600">{moment.userName}</h3>
              <p className="mt-1 text-sm text-[#191919]">{moment.content}</p>
              {moment.images && moment.images.length > 0 ? (
                <div className="mt-2 grid grid-cols-3 gap-1">
                  {moment.images.slice(0, 9).map((image) => (
                    <img key={image} src={image} alt="朋友圈配图" className="aspect-square w-full rounded object-cover" />
                  ))}
                </div>
              ) : null}
              <div className="mt-2 flex items-center justify-between text-xs text-gray-400">
                <span>{moment.time}</span>
                <div className="flex items-center gap-3">
                  <button type="button" className="flex items-center gap-1"><ThumbsUp size={14} />赞</button>
                  <button type="button" className="flex items-center gap-1"><MessageCircle size={14} />评论</button>
                </div>
              </div>
              {(moment.likes.length > 0 || moment.comments.length > 0) && (
                <div className="mt-2 rounded bg-[#f5f5f5] p-2 text-xs">
                  {moment.likes.length > 0 && <p className="text-blue-600">❤ {moment.likes.join('，')}</p>}
                  {moment.comments.map((comment) => (
                    <p key={comment.id} className="mt-1 text-gray-600">
                      <span className="text-blue-600">{comment.userName}</span>：{comment.content}
                    </p>
                  ))}
                </div>
              )}
            </div>
          </article>
        ))}
      </section>
    </div>
  )
}
