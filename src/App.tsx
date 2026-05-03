import { BrowserRouter } from 'react-router-dom';
import { AppRoutes } from './router';
import { ReportModalProvider } from './context/ReportModalContext';

function App() {
  return (
    <BrowserRouter basename="/">
      <ReportModalProvider>
        <AppRoutes />
      </ReportModalProvider>
    </BrowserRouter>
  );
}
export default App;