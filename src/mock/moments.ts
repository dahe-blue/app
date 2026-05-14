import type { Moment } from '../types'

export const mockMoments: Moment[] = [
  {
    id: 'mo1',
    userName: '李娜',
    avatarText: '李',
    content: '今天天气太好了，午休去楼下晒太阳，心情都变好了☀️',
    images: ['https://picsum.photos/200/200?random=11', 'https://picsum.photos/200/200?random=12'],
    time: '2小时前',
    likes: ['张伟', '王磊', '陈晨'],
    comments: [{ id: 'cm1', userName: '张伟', content: '看着就舒服！' }],
  },
  {
    id: 'mo2',
    userName: '张伟',
    avatarText: '张',
    content: '新买的键盘到啦，手感不错。',
    images: ['https://picsum.photos/200/200?random=13'],
    time: '今天 10:12',
    likes: ['李娜'],
    comments: [],
  },
  {
    id: 'mo3',
    userName: '产品交流群',
    avatarText: '群',
    content: '本周五团建，大家记得在群公告里接龙报名。',
    time: '昨天 21:20',
    likes: ['安安', '白露', '陈晨', '邓超'],
    comments: [{ id: 'cm2', userName: '王伟', content: '已报名～' }],
  },
  {
    id: 'mo4',
    userName: '幸福一家人',
    avatarText: '家',
    content: '今晚家里包饺子，等你回家。',
    images: [
      'https://picsum.photos/200/200?random=14',
      'https://picsum.photos/200/200?random=15',
      'https://picsum.photos/200/200?random=16',
    ],
    time: '昨天 18:30',
    likes: ['妈妈', '爸爸'],
    comments: [{ id: 'cm3', userName: '我', content: '看起来好香！' }],
  },
]
