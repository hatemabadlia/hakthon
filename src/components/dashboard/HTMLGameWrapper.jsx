// components/dashboard/HTMLGameWrapper.jsx
import { useEffect, useRef, useState } from "react";

export default function HTMLGameWrapper({ htmlPath, htmlContent, title, htmlUrl }) {
  const iframeRef = useRef(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Auto-adjust iframe height
    const iframe = iframeRef.current;
    if (iframe) {
      const handleLoad = () => {
        setIsLoading(false);
        // Optional: adjust iframe height based on content
        try {
          const iframeDocument = iframe.contentDocument || iframe.contentWindow.document;
          const height = iframeDocument.body.scrollHeight;
          iframe.style.height = height + 'px';
        } catch (e) {
          // Cross-origin restrictions, use default height
          iframe.style.height = 'calc(100vh - 120px)';
        }
      };
      iframe.addEventListener('load', handleLoad);
      return () => iframe.removeEventListener('load', handleLoad);
    }
  }, []);

  return (
    <div className="w-full h-full bg-black/90">
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/80 z-10">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto mb-4"></div>
            <p className="text-gray-400">Loading {title}...</p>
          </div>
        </div>
      )}
      
      {htmlContent && (
        <iframe
          ref={iframeRef}
          srcDoc={htmlContent}
          title={title}
          className="w-full h-full min-h-[500px] border-0"
          sandbox="allow-same-origin allow-scripts allow-popups allow-forms allow-modals"
        />
      )}
      
      {htmlPath && (
        <iframe
          ref={iframeRef}
          src={htmlPath}
          title={title}
          className="w-full h-full min-h-[500px] border-0"
          sandbox="allow-same-origin allow-scripts allow-popups allow-forms allow-modals"
        />
      )}
      
      {htmlUrl && (
        <iframe
          ref={iframeRef}
          src={htmlUrl}
          title={title}
          className="w-full h-full min-h-[500px] border-0"
          sandbox="allow-same-origin allow-scripts allow-popups allow-forms allow-modals allow-same-origin"
        />
      )}
    </div>
  );
}