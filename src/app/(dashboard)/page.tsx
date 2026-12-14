'use client';

import './page.css';
import { useContext, useEffect } from 'react';
import { Auth } from '@/data/contexts/Auth';
import { Message } from '@/components/Message';
import { Search } from '@/components/Search';
import { Notes } from '@/components/Notes';
import { Statistics } from '@/components/Statistics';
import { useNotification } from '@/data/hooks/useNotificaction';
import { LiteStocks } from '@/components/LiteStocks';

export default function Home() {

  const {
    getNotifications,
  } = useNotification();

  const {
    business,
    getLogo,
    message,
    activeMessage,
    status
  } = useContext(Auth);

  useEffect(() => {
    getLogo();
  }, [business]);

  useEffect(() => {
    getNotifications();
  }, []);

  return (
    <main className='container-main'>
      <Message
        message={message}
        status={status}
        activeMessage={activeMessage}
      />
      <Search />
      <Statistics />
      <section className='middle'>
        <div className='graphic'>graficos</div>
        <div className='proucts'>
          <LiteStocks />
        </div>
      </section>
      <Notes />
    </main>
  );
}
