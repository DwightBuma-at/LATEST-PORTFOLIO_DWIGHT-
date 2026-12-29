import { MotionConfig } from 'motion/react';
import { BrowserRouter } from 'react-router';
import { FocusModeProvider } from '@/components/common/FocusModeProvider';
import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import AppRoutes from '@/routes/AppRoutes';

export default function App() {
  return (
    <BrowserRouter>
      <MotionConfig reducedMotion="user">
        <TooltipProvider>
          <FocusModeProvider>
            <AppRoutes />
          </FocusModeProvider>
          <Toaster />
        </TooltipProvider>
      </MotionConfig>
    </BrowserRouter>
  );
}
