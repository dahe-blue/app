import { Navigate, createBrowserRouter } from 'react-router-dom'
import { MainLayout } from './layouts/MainLayout'
import { ChatDetailPage } from './pages/ChatDetailPage'
import { ChatsPage } from './pages/ChatsPage'
import { ContactsPage } from './pages/ContactsPage'
import { DiscoverPage } from './pages/DiscoverPage'
import { MePage } from './pages/MePage'
import { MomentsPage } from './pages/MomentsPage'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <Navigate to="/chats" replace /> },
      { path: '/chats', element: <ChatsPage /> },
      { path: '/chats/:id', element: <ChatDetailPage /> },
      { path: '/contacts', element: <ContactsPage /> },
      { path: '/discover', element: <DiscoverPage /> },
      { path: '/me', element: <MePage /> },
      { path: '/moments', element: <MomentsPage /> },
    ],
  },
])
