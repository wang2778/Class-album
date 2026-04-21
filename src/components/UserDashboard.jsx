import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import FileUpload from './FileUpload';
import MediaItem from './MediaItem';
import MediaViewer from './MediaViewer';
import CreateFolder from './CreateFolder';
import { Plus, FolderPlus, Upload, User, Settings, X } from 'lucide-react';

const UserDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [currentPath, setCurrentPath] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [showMediaViewer, setShowMediaViewer] = useState(false);
  const [mediaViewerIndex, setMediaViewerIndex] = useState(0);
  const [showCreateFolder, setShowCreateFolder] = useState(false);
  const [showUpload, setShowUpload] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  useEffect(() => {
    if (!user) {
      navigate('/');
    }
  }, [user, navigate]);

  const getCurrentFolder = () => {
    let folder = items;
    for (const pathItem of currentPath) {
      const found = folder.find(item => item.id === pathItem.id && item.type === 'folder');
      if (found) {
        folder = found.items || [];
      }
    }
    return folder;
  };

  const handleUpload = (newItem) => {
    const currentFolder = getCurrentFolder();
    const updatedItems = [...currentFolder, newItem];
    
    if (currentPath.length === 0) {
      setItems(updatedItems);
    } else {
      const newItems = [...items];
      let targetFolder = newItems;
      for (let i = 0; i < currentPath.length - 1; i++) {
        const folder = targetFolder.find(item => item.id === currentPath[i].id);
        if (folder) targetFolder = folder.items;
      }
      const lastFolder = targetFolder.find(item => item.id === currentPath[currentPath.length - 1].id);
      if (lastFolder) {
        lastFolder.items = updatedItems;
        setItems(newItems);
      }
    }
  };

  const handleCreateFolder = (newFolder) => {
    const currentFolder = getCurrentFolder();
    const updatedItems = [...currentFolder, newFolder];
    
    if (currentPath.length === 0) {
      setItems(updatedItems);
    } else {
      const newItems = [...items];
      let targetFolder = newItems;
      for (let i = 0; i < currentPath.length - 1; i++) {
        const folder = targetFolder.find(item => item.id === currentPath[i].id);
        if (folder) targetFolder = folder.items;
      }
      const lastFolder = targetFolder.find(item => item.id === currentPath[currentPath.length - 1].id);
      if (lastFolder) {
        lastFolder.items = updatedItems;
        setItems(newItems);
      }
    }
  };

  const handleDelete = (itemId) => {
    const item = findItemById(itemId);
    if (!item) return;

    if (item.type === 'folder') {
      if (item.items && item.items.length > 0) {
        if (!window.confirm('此文件夹包含内容，确定要删除吗？')) {
          return;
        }
      }
    } else {
      if (!window.confirm('确定要删除此项目吗？')) {
        return;
      }
    }

    deleteItemById(itemId);
  };

  const findItemById = (id) => {
    const searchInItems = (items) => {
      for (const item of items) {
        if (item.id === id) return item;
        if (item.type === 'folder' && item.items) {
          const found = searchInItems(item.items);
          if (found) return found;
        }
      }
      return null;
    };
    return searchInItems(items);
  };

  const deleteItemById = (id) => {
    const deleteFromItems = (items) => {
      return items.filter(item => {
        if (item.id === id) return false;
        if (item.type === 'folder' && item.items) {
          item.items = deleteFromItems(item.items);
        }
        return true;
      });
    };

    if (currentPath.length === 0) {
      setItems(deleteFromItems(items));
    } else {
      const newItems = [...items];
      let targetFolder = newItems;
      for (let i = 0; i < currentPath.length; i++) {
        const folder = targetFolder.find(item => item.id === currentPath[i].id);
        if (folder) targetFolder = folder.items;
      }
      const currentFolder = getCurrentFolder();
      const updatedItems = deleteFromItems(currentFolder);
      
      if (currentPath.length === 0) {
        setItems(updatedItems);
      } else {
        const parentPath = currentPath.slice(0, -1);
        let parentFolder = newItems;
        for (let i = 0; i < parentPath.length; i++) {
          const folder = parentFolder.find(item => item.id === parentPath[i].id);
          if (folder) parentFolder = folder.items;
        }
        const lastFolder = parentFolder.find(item => item.id === currentPath[currentPath.length - 1].id);
        if (lastFolder) {
          lastFolder.items = updatedItems;
          setItems(newItems);
        }
      }
    }
  };

  const handleRename = (itemId, newName) => {
    const renameInItems = (items) => {
      return items.map(item => {
        if (item.id === itemId) {
          return { ...item, name: newName };
        }
        if (item.type === 'folder' && item.items) {
          return { ...item, items: renameInItems(item.items) };
        }
        return item;
      });
    };

    if (currentPath.length === 0) {
      setItems(renameInItems(items));
    } else {
      const newItems = [...items];
      let targetFolder = newItems;
      for (let i = 0; i < currentPath.length; i++) {
        const folder = targetFolder.find(item => item.id === currentPath[i].id);
        if (folder) targetFolder = folder.items;
      }
      const currentFolder = getCurrentFolder();
      const updatedItems = renameInItems(currentFolder);
      
      if (currentPath.length === 0) {
        setItems(updatedItems);
      } else {
        const parentPath = currentPath.slice(0, -1);
        let parentFolder = newItems;
        for (let i = 0; i < parentPath.length; i++) {
          const folder = parentFolder.find(item => item.id === parentPath[i].id);
          if (folder) parentFolder = folder.items;
        }
        const lastFolder = parentFolder.find(item => item.id === currentPath[currentPath.length - 1].id);
        if (lastFolder) {
          lastFolder.items = updatedItems;
          setItems(newItems);
        }
      }
    }
  };

  const handleMove = (draggedId, targetId) => {
    const draggedItem = findItemById(draggedId);
    const targetItem = findItemById(targetId);
    
    if (!draggedItem || !targetItem) return;

    if (targetItem.type === 'folder') {
      // 移动到文件夹
      deleteItemById(draggedId);
      
      const newItems = [...items];
      let targetFolder = newItems;
      for (let i = 0; i < currentPath.length; i++) {
        const folder = targetFolder.find(item => item.id === currentPath[i].id);
        if (folder) targetFolder = folder.items;
      }
      
      const addToFolder = (items, targetId) => {
        return items.map(item => {
          if (item.id === targetId && item.type === 'folder') {
            return { ...item, items: [...(item.items || []), draggedItem] };
          }
          if (item.type === 'folder' && item.items) {
            return { ...item, items: addToFolder(item.items, targetId) };
          }
          return item;
        });
      };
      
      setItems(addToFolder(newItems, targetId));
    } else {
      // 交换位置
      const currentFolder = getCurrentFolder();
      const draggedIndex = currentFolder.findIndex(item => item.id === draggedId);
      const targetIndex = currentFolder.findIndex(item => item.id === targetId);
      
      if (draggedIndex !== -1 && targetIndex !== -1) {
        const newItems = [...currentFolder];
        [newItems[draggedIndex], newItems[targetIndex]] = [newItems[targetIndex], newItems[draggedIndex]];
        
        if (currentPath.length === 0) {
          setItems(newItems);
        } else {
          const updatedItems = [...items];
          let targetFolder = updatedItems;
          for (let i = 0; i < currentPath.length - 1; i++) {
            const folder = targetFolder.find(item => item.id === currentPath[i].id);
            if (folder) targetFolder = folder.items;
          }
          const lastFolder = targetFolder.find(item => item.id === currentPath[currentPath.length - 1].id);
          if (lastFolder) {
            lastFolder.items = newItems;
            setItems(updatedItems);
          }
        }
      }
    }
  };

  const handleItemClick = (item) => {
    if (item.type === 'folder') {
      setCurrentPath([...currentPath, item]);
    } else {
      const currentFolder = getCurrentFolder();
      const mediaItems = currentFolder.filter(i => i.type === 'image' || i.type === 'video');
      const mediaIndex = mediaItems.findIndex(i => i.id === item.id);
      
      if (mediaIndex !== -1) {
        setSelectedItem(item);
        setMediaViewerIndex(mediaIndex);
        setShowMediaViewer(true);
      }
    }
  };

  const handleBreadcrumbClick = (index) => {
    setCurrentPath(currentPath.slice(0, index + 1));
  };

  const handleHomeClick = () => {
    setCurrentPath([]);
  };

  const currentFolder = getCurrentFolder();
  const mediaItems = currentFolder.filter(item => item.type === 'image' || item.type === 'video');

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 顶部操作栏 */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <h1 className="text-xl font-bold text-gray-900">我的相册</h1>
              <div className="flex items-center space-x-2">
                <button
                  onClick={handleHomeClick}
                  className="text-blue-600 hover:text-blue-800"
                >
                  首页
                </button>
                {currentPath.map((item, index) => (
                  <React.Fragment key={item.id}>
                    <span className="text-gray-400">/</span>
                    <button
                      onClick={() => handleBreadcrumbClick(index)}
                      className="text-blue-600 hover:text-blue-800"
                    >
                      {item.name}
                    </button>
                  </React.Fragment>
                ))}
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <button
                onClick={() => setShowUpload(true)}
                className="flex items-center space-x-2 bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition-colors"
              >
                <Upload className="h-4 w-4" />
                <span>上传文件</span>
              </button>
              
              <button
                onClick={() => setShowCreateFolder(true)}
                className="flex items-center space-x-2 bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600 transition-colors"
              >
                <FolderPlus className="h-4 w-4" />
                <span>创建文件夹</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 主要内容区域 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentFolder.length === 0 ? (
          <div className="text-center py-12">
            <FolderPlus className="mx-auto h-12 w-12 text-gray-400 mb-4" />
            <p className="text-gray-500">此文件夹为空</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {currentFolder.map((item) => (
              <MediaItem
                key={item.id}
                item={item}
                onDelete={handleDelete}
                onRename={handleRename}
                onMove={handleMove}
                onItemClick={handleItemClick}
              />
            ))}
          </div>
        )}
      </div>

      {/* 上传文件模态框 */}
      {showUpload && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-2xl mx-4">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">上传文件</h2>
              <button
                onClick={() => setShowUpload(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <FileUpload
              onUpload={handleUpload}
              currentPath={currentPath.map(p => p.name).join('/')}
            />
          </div>
        </div>
      )}

      <CreateFolder
        isOpen={showCreateFolder}
        onClose={() => setShowCreateFolder(false)}
        onCreate={handleCreateFolder}
      />

      <MediaViewer
        isOpen={showMediaViewer}
        onClose={() => setShowMediaViewer(false)}
        media={mediaItems}
        currentIndex={mediaViewerIndex}
        onPrevious={() => setMediaViewerIndex(Math.max(0, mediaViewerIndex - 1))}
        onNext={() => setMediaViewerIndex(Math.min(mediaItems.length - 1, mediaViewerIndex + 1))}
      />
    </div>
  );
};

export default UserDashboard;
