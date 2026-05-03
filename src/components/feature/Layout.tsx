import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import ReportModal from '@/pages/home/components/ReportModal';
import { useReportModal } from '@/context/ReportModalContext';
import TuqlasChatbot from '@/components/chatbot';

export default function Layout() {
  const { isOpen, close } = useReportModal();

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <div className="flex-1">
        <Outlet />
      </div>
      <Footer />
      <ReportModal open={isOpen} onClose={close} />

      <TuqlasChatbot />
    </div>
  );
}