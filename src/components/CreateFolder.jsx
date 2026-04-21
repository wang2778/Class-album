import React, { useState } from 'react';
import Modal from 'react-modal';
import { X, FolderPlus } from 'lucide-react';

const CreateFolder = ({ isOpen, onClose, onCreate }) => {
  const [folderName, setFolderName] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    
    if (!folderName.trim()) {
      setError('请输入文件夹名称');
      return;
    }
    
    if (folderName.length > 50) {
      setError('文件夹名称不能超过50个字符');
      return;
    }
    
    onCreate({
      id: Date.now() + Math.random(),
      name: folderName.trim(),
      type: 'folder',
      createdAt: new Date().toISOString(),
      items: []
    });
    
    setFolderName('');
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onClose}
      className="fixed inset-0 flex items-center justify-center z-50"
      overlayClassName="fixed inset-0 bg-black bg-opacity-50"
    >
      <div className="bg-white rounded-lg p-6 w-96 max-w-md mx-4">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold flex items-center">
            <FolderPlus className="h-5 w-5 mr-2" />
            创建文件夹
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">文件夹名称</label>
            <input
              type="text"
              value={folderName}
              onChange={(e) => setFolderName(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="请输入文件夹名称"
              maxLength={50}
            />
            <p className="text-xs text-gray-500 mt-1">
              {folderName.length}/50 字符
            </p>
          </div>
          
          {error && (
            <div className="text-red-500 text-sm">{error}</div>
          )}
          
          <div className="flex space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-300 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-400 transition-colors"
            >
              取消
            </button>
            <button
              type="submit"
              className="flex-1 bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 transition-colors"
            >
              创建
            </button>
          </div>
        </form>
      </div>
    </Modal>
  );
};

export default CreateFolder;
