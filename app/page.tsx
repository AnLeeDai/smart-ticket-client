import { Metadata } from 'next';

import ApiDemo from '@/components/demo/api-demo';

export const metadata: Metadata = {
  title: 'Smart Ticket FE - API Demo',
  description: 'Demo tích hợp Zustand, React Query và Axios',
};

export default function Home() {
  return <ApiDemo />;
}
