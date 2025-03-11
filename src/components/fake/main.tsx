'use client'

import { useRef } from 'react'
import { MessageProvider } from '@/components/MessageContext'
import { WebSocketProvider } from '@/components/fake/websocket'
import { GameStateProviderWrapper } from '@/components/fake/gameMaster'
// import Profile from './auth/profile'
import { Suspense } from 'react'

export default function Main() {
  const componentRef = useRef<HTMLDivElement | null>(null);
  const setComponentRef = (ref: React.RefObject<HTMLDivElement>) => {
    componentRef.current = ref.current;
  };

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <MessageProvider>
        <WebSocketProvider>
          <GameStateProviderWrapper setComponentRef={setComponentRef} />
        </WebSocketProvider>
      </MessageProvider>
    </Suspense>
  )
}