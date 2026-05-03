import { createContext, useContext, useState } from 'react';

interface ReportModalContextType {
  isOpen: boolean;
  open: () => void;
  close: () => void;
}

const ReportModalContext = createContext<ReportModalContextType | undefined>(undefined);

export function ReportModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <ReportModalContext.Provider value={{ isOpen, open: () => setIsOpen(true), close: () => setIsOpen(false) }}>
      {children}
    </ReportModalContext.Provider>
  );
}

export function useReportModal() {
  const context = useContext(ReportModalContext);
  if (!context) {
    throw new Error('useReportModal must be used within ReportModalProvider');
  }
  return context;
}
