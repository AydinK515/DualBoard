//WhiteboardPage.tsx
import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { HelpCircle, X, MessageCircle, Send, ArrowLeft } from 'lucide-react';
import { Canvas, CanvasRef } from '../components/Canvas';
import { Toolbar } from '../components/Toolbar';
import { RoleIndicator } from '../components/RoleIndicator';
import { FlipButton } from '../components/FlipButton';
import { useDrawing } from '../hooks/useDrawing';
import { useFullscreen } from '../hooks/useFullscreen';
import { useCanvasInteractions } from '../hooks/useCanvasInteractions';
import { exportCanvas } from '../utils/export';

// Inline FeedbackModal component
interface FeedbackModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const FeedbackModal: React.FC<FeedbackModalProps> = ({ isOpen, onClose }) => {
  const [feedbackType, setFeedbackType] = useState<'help' | 'feedback' | null>(null);
  const [message, setMessage] = useState('');
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const formData = new FormData();
      formData.append('message', message);
      formData.append('_captcha', 'false');
      formData.append('_subject', `DualBoard ${feedbackType === 'help' ? 'Help Request' : 'Feedback'}`);
      
      // Add email for reply-to if provided
      if (email.trim()) {
        formData.append('email', email.trim()); // Use 'email' as field name
        formData.append('_replyto', email.trim()); // And also set _replyto
      }
      
      
      const response = await fetch('https://formsubmit.co/e2a2fe2e268aea3e5e2fbc045291d111', {
        method: 'POST',
        body: formData
      });
            
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setMessage('');
        setEmail('');
        setFeedbackType(null);
        onClose();
      }, 2000);
    } catch (error) {
      console.error('Error submitting feedback:', error);
      // You might want to show an error message to the user here
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setMessage('');
    setEmail('');
    setIsSubmitted(false);
    setFeedbackType(null);
    onClose();
  };

  const handleBack = () => {
    setFeedbackType(null);
    setMessage('');
    setEmail('');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
        onClick={handleClose}
      />
      
      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 transform transition-all">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <div className="flex items-center gap-3">
            {feedbackType && (
              <button
                onClick={handleBack}
                className="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center transition-colors"
              >
                <ArrowLeft size={18} className="text-gray-400" />
              </button>
            )}
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <MessageCircle size={20} className="text-blue-600" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                {feedbackType === 'help' ? 'Need Help?' : 
                 feedbackType === 'feedback' ? 'Send Feedback' : 'How can we help?'}
              </h2>
              <p className="text-sm text-gray-500">
                {feedbackType === 'help' ? 'Get support with DualBoard' : 
                 feedbackType === 'feedback' ? 'Help us improve DualBoard' : 'Choose an option below'}
              </p>
            </div>
          </div>
          <button
            onClick={handleClose}
            className="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center transition-colors"
          >
            <X size={18} className="text-gray-400" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {isSubmitted ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Thank you!</h3>
              <p className="text-gray-600">
                {feedbackType === 'help' 
                  ? 'Your help request has been submitted. We\'ll get back to you soon!' 
                  : 'Your feedback has been submitted successfully.'}
              </p>
            </div>
          ) : !feedbackType ? (
            // Type Selection Screen
            <div className="space-y-3">
              <button
                onClick={() => setFeedbackType('help')}
                className="w-full p-4 text-left border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center group-hover:bg-red-200 transition-colors">
                    <HelpCircle size={20} className="text-red-600" />
                  </div>
                  <div className="text-left">
                    <h3 className="font-medium text-gray-900">Need Help</h3>
                    <p className="text-sm text-gray-500">Get support or report an issue</p>
                  </div>
                </div>
              </button>
              
              <button
                onClick={() => setFeedbackType('feedback')}
                className="w-full p-4 text-left border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center group-hover:bg-green-200 transition-colors">
                    <MessageCircle size={20} className="text-green-600" />
                  </div>
                  <div className="text-left">
                    <h3 className="font-medium text-gray-900">General Feedback</h3>
                    <p className="text-sm text-gray-500">Share suggestions or thoughts</p>
                  </div>
                </div>
              </button>
            </div>
          ) : (
            // Form Screen
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Your email 
                  {feedbackType === 'help' ? (
                    <span className="text-red-500"> *</span>
                  ) : (
                    <span className="text-gray-400 font-normal"> (optional, if you want a reply)</span>
                  )}
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required={feedbackType === 'help'}
                  placeholder={feedbackType === 'help' ? 'your@email.com' : 'your@email.com'}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder-gray-400"
                  disabled={isSubmitting}
                />
              </div>
              
              <div>
                <label htmlFor="feedback" className="block text-sm font-medium text-gray-700 mb-2">
                  {feedbackType === 'help' ? 'Describe your question/issue' : 'Your feedback'}
                  <span className="text-red-500"> *</span>
                </label>

                <textarea
                  id="feedback"
                  name="message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  placeholder={
                    feedbackType === 'help' 
                      ? 'Describe what you\’re trying to do (or what\’s confusing), plus any errors or steps you\’ve tried.'
                      : 'Tell us what you think about DualBoard. What features would you like to see? Any bugs or issues you\'ve encountered?'
                  }
                  className="w-full h-32 p-3 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder-gray-400"
                  disabled={isSubmitting}
                />
              </div>
              
              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={handleBack}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                  disabled={isSubmitting}
                >
                  Back
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting || !message.trim() || (feedbackType === 'help' && !email.trim())}
                  className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed rounded-lg transition-colors flex items-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      {feedbackType === 'help' ? 'Send Help Request' : 'Send Feedback'}
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export const WhiteboardPage: React.FC = () => {
  const [isToolbarCollapsed, setIsToolbarCollapsed] = useState(false);
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  
  const {
    drawingState,
    startDrawing,
    continueDrawing,
    endDrawing,
    setTool,
    setColor,
    setWidth,
    undo,
    redo,
    clearCanvas,
    flipRoles,
    setFullscreen,
  } = useDrawing();

  const { isFullscreen, toggleFullscreen } = useFullscreen();
  const { transform, setTransform } = useCanvasInteractions();

  const tutorCanvasRef = useRef<CanvasRef>(null);
  const studentCanvasRef = useRef<CanvasRef>(null);

  // Sync fullscreen state
  React.useEffect(() => {
    setFullscreen(isFullscreen);
  }, [isFullscreen, setFullscreen]);


  React.useEffect(() => {
  // Listen for orientation changes on mobile to handle fullscreen better
  const handleOrientationChange = () => {
    if (drawingState.isFullscreen) {
      // Small delay to let orientation change complete
      setTimeout(() => {
        const fullscreenElement = document.fullscreenElement || 
          (document as any).webkitFullscreenElement ||
          (document as any).mozFullScreenElement ||
          (document as any).msFullscreenElement;
        
        if (!fullscreenElement) {
          // Try to re-enter fullscreen after orientation change
          toggleFullscreen();
        }
      }, 500);
    }
  };

    window.addEventListener('orientationchange', handleOrientationChange);
    return () => window.removeEventListener('orientationchange', handleOrientationChange);
  }, [drawingState.isFullscreen, toggleFullscreen]);
  
  
  const handleExport = () => {
    const canvas = tutorCanvasRef.current?.getCanvas();
    if (canvas) {
      const timestamp = new Date().toISOString().split('T')[0];
      exportCanvas(canvas, `dualboard-${timestamp}`);
    }
  };

  // Calculate exact heights to prevent scrolling
  const headerHeight = drawingState.isFullscreen ? 0 : 73; // Approximate header height
  const footerHeight = drawingState.isFullscreen ? 0 : 49; // Approximate footer height
  const availableHeight = `calc(100vh - ${headerHeight + footerHeight}px)`;
  const canvasHeight = `calc((100vh - ${headerHeight + footerHeight}px) / 2)`;

  return (
    <div className="h-screen bg-gray-50 flex flex-col overflow-hidden">
      {/* just for SEO */}
      <h1 className="sr-only">
        DualBoard Online Whiteboard for Collaboration, Tutoring, and Learning
      </h1>
      {/* Header - Hidden in fullscreen */}
      {!drawingState.isFullscreen && (
        <header className="relative bg-white border-b border-gray-200 px-4 sm:px-6 py-4 flex-shrink-0 h-[73px]">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
              <img 
                src="/Dualboard-logo.jpg" 
                alt="DualBoard Logo" 
                className="w-10 h-10 sm:w-8 sm:h-8 rounded-lg object-cover flex-shrink-0"
              />
              <div className="flex flex-col sm:flex-row sm:items-center sm:gap-3 min-w-0">
                <h1 className="text-lg sm:text-xl font-semibold text-gray-900 truncate">DualBoard</h1>
                <span className="text-xs sm:text-sm text-gray-500 bg-gray-100 px-2 py-0.5 sm:py-1 rounded whitespace-nowrap leading-tight">
                  Face-to-Face Collaboration
                </span>
              </div>
            </Link>
            
            {/* Feedback Toggle Button */}
            <button
              className="w-10 h-10 bg-gray-100 hover:bg-gray-200 border border-gray-200 rounded-lg transition-all duration-200 flex items-center justify-center"
              title="Send Feedback"
              onClick={() => setShowFeedbackModal(true)}
            >
              <HelpCircle size={20} className="text-gray-600" />
            </button>
          </div>
        </header>
      )}

      {/* Main Canvas Area - Takes remaining space */}
      <div className="flex flex-col relative" style={{ height: availableHeight }}>
        {/* Student Canvas (Top half) */}
        <div className="relative border-b border-gray-300" style={{ height: canvasHeight }}>
          <Canvas
            ref={studentCanvasRef}
            drawingState={drawingState}
            isRotated={true}
            disabled={drawingState.tutorAtBottom}
            transform={transform}
            onTransformChange={setTransform}
            onStartDrawing={drawingState.tutorAtBottom ? undefined : startDrawing}
            onContinueDrawing={drawingState.tutorAtBottom ? undefined : continueDrawing}
            onEndDrawing={drawingState.tutorAtBottom ? undefined : endDrawing}
          />
          
          <RoleIndicator 
            role={drawingState.tutorAtBottom ? 'viewer' : 'editor'}
            tutorAtBottom={drawingState.tutorAtBottom}
          />
        </div>

        {/* Tutor Canvas (Bottom half) */}
        <div className="relative" style={{ height: canvasHeight }}>
          <Canvas
            ref={tutorCanvasRef}
            drawingState={drawingState}
            isRotated={false}
            disabled={!drawingState.tutorAtBottom}
            transform={transform}
            onTransformChange={setTransform}
            onStartDrawing={drawingState.tutorAtBottom ? startDrawing : undefined}
            onContinueDrawing={drawingState.tutorAtBottom ? continueDrawing : undefined}
            onEndDrawing={drawingState.tutorAtBottom ? endDrawing : undefined}
          />
          
          <RoleIndicator 
            role={drawingState.tutorAtBottom ? 'editor' : 'viewer'}
            tutorAtBottom={drawingState.tutorAtBottom}
          />
        </div>

        {/* Centered Flip Button */}
        <FlipButton onFlipRoles={flipRoles} />

        {/* Toolbar - positioned based on current editor */}
        {!drawingState.tutorAtBottom && (
          <Toolbar
            drawingState={drawingState}
            isCollapsed={isToolbarCollapsed}
            onToggleCollapse={() => setIsToolbarCollapsed(!isToolbarCollapsed)}
            onToolChange={setTool}
            onColorChange={setColor}
            onWidthChange={setWidth}
            onUndo={undo}
            onRedo={redo}
            onClear={clearCanvas}
            onExport={handleExport}
            onToggleFullscreen={toggleFullscreen}
            isRotated={true}
          />
        )}
        
        {drawingState.tutorAtBottom && (
          <Toolbar
            drawingState={drawingState}
            isCollapsed={isToolbarCollapsed}
            onToggleCollapse={() => setIsToolbarCollapsed(!isToolbarCollapsed)}
            onToolChange={setTool}
            onColorChange={setColor}
            onWidthChange={setWidth}
            onUndo={undo}
            onRedo={redo}
            onClear={clearCanvas}
            onExport={handleExport}
            onToggleFullscreen={toggleFullscreen}
            isRotated={false}
          />
        )}
      </div>

      {/* Footer - Hidden in fullscreen */}
      {!drawingState.isFullscreen && (
        <footer className="bg-white border-t border-gray-200 px-4 sm:px-6 py-3 flex-shrink-0 h-[49px]">
          <div className="flex items-center justify-between text-xs sm:text-sm text-gray-500">
            <div className="flex items-center gap-2 sm:gap-4 overflow-hidden">
              <span className="whitespace-nowrap">Tool: <span className="font-medium capitalize">{drawingState.currentTool}</span></span>
              <span className="hidden sm:inline whitespace-nowrap">Color: <span className="font-medium">{drawingState.currentColor}</span></span>
              <span className="hidden md:inline whitespace-nowrap">Width: <span className="font-medium">{drawingState.currentWidth}px</span></span>
            </div>
            <div className="flex items-center gap-2 sm:gap-4 overflow-hidden">
              <span className="hidden sm:inline whitespace-nowrap">Grid: <span className="font-medium">{drawingState.showGrid ? 'On' : 'Off'}</span></span>
              <span className="whitespace-nowrap">Editor: <span className="font-medium">{drawingState.tutorAtBottom ? 'Bottom' : 'Top'}</span></span>
            </div>
          </div>
        </footer>
      )}

      {/* Feedback Modal */}
      <FeedbackModal
        isOpen={showFeedbackModal}
        onClose={() => setShowFeedbackModal(false)}
      />
    </div>
  );
};