import React from 'react';
import Modal from 'react-modal';
import { X, Download, ChevronLeft, ChevronRight } from 'lucide-react';

const MediaViewer = ({ 
  isOpen, 
  onClose, 
  media, 
  currentIndex, 
  onPrevious, 
  onNext 
}) => {
  if (!media || media.length === 0) return null;

  const currentItem = media[currentIndex];

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = currentItem.url;
    link.download = currentItem.name;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onClose}
      className="fixed inset-0 flex items-center justify-center z-50"
      overlayClassName="fixed inset-0 bg-black bg-opacity-90"
    >
      <div className="relative max-w-4xl max-h-full mx-4">
        {/* 关闭按钮 */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white hover:text-gray-300 z-10"
        >
          <X className="h-8 w-8" />
        </button>
        
        {/* 下载按钮 */}
        <button
          onClick={handleDownload}
          className="absolute top-4 left-4 text-white hover:text-gray-300 z-10"
        >
          <Download className="h-8 w-8" />
        </button>
        
        {/* 上一张按钮 */}
        {media.length > 1 && currentIndex > 0 && (
          <button
            onClick={onPrevious}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 z-10"
          >
            <ChevronLeft className="h-12 w-12" />
          </button>
        )}
        
        {/* 下一张按钮 */}
        {media.length > 1 && currentIndex < media.length - 1 && (
          <button
            onClick={onNext}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 z-10"
          >
            <ChevronRight className="h-12 w-12" />
          </button>
        )}
        
        {/* 媒体内容 */}
        <div className="flex flex-col items-center">
          {currentItem.type === 'image' ? (
            <img
              src={currentItem.url}
              alt={currentItem.name}
              className="max-w-full max-h-[80vh] object-contain"
            />
          ) : (
            <video
              src={currentItem.url}
              controls
              className="max-w-full max-h-[80vh]"
            />
          )}
          
          {/* 文件名 */}
          <div className="mt-4 text-white text-center">
            <p className="text-lg font-medium">{currentItem.name}</p>
            <p className="text-sm text-gray-300">
              {currentIndex + 1} / {media.length}
            </p>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default MediaViewer;
