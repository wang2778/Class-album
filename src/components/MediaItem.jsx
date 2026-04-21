import React, { useState } from 'react';
import { useDrag, useDrop } from 'react-dnd';
import { X, Edit2, Download, Folder, Image, Video } from 'lucide-react';

const MediaItem = ({ 
  item, 
  onDelete, 
  onRename, 
  onMove, 
  onItemClick,
  isSelected,
  onSelect 
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [newName, setNewName] = useState(item.name);

  const [{ isDragging }, drag] = useDrag({
    type: 'media-item',
    item: { id: item.id, type: item.type },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  const [{ isOver }, drop] = useDrop({
    accept: 'media-item',
    drop: (draggedItem) => {
      if (draggedItem.id !== item.id) {
        onMove(draggedItem.id, item.id);
      }
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  });

  const handleRename = () => {
    if (newName.trim() && newName !== item.name) {
      onRename(item.id, newName.trim());
    }
    setIsEditing(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleRename();
    } else if (e.key === 'Escape') {
      setNewName(item.name);
      setIsEditing(false);
    }
  };

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = item.url;
    link.download = item.name;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const nodeRef = (node) => drag(drop(node));

  return (
    <div
      ref={nodeRef}
      className={`relative group cursor-pointer transition-all duration-200 ${
        isDragging ? 'opacity-50' : ''
      } ${isOver ? 'ring-2 ring-blue-500' : ''} ${
        isSelected ? 'ring-2 ring-blue-500' : ''
      }`}
      onClick={() => onSelect && onSelect(item.id)}
    >
      <div className="bg-blue-500 rounded-lg overflow-hidden">
        <div className="relative aspect-square">
          {item.type === 'folder' ? (
            <div className="w-full h-full flex items-center justify-center bg-yellow-100">
              <Folder className="h-16 w-16 text-yellow-600" />
            </div>
          ) : item.type === 'image' ? (
            <img
              src={item.url}
              alt={item.name}
              className="w-full h-full object-cover"
              onClick={(e) => {
                e.stopPropagation();
                onItemClick(item);
              }}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gray-100">
              <Video className="h-16 w-16 text-gray-600" />
            </div>
          )}
          
          {/* 删除按钮 */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete(item.id);
            }}
            className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <X className="h-4 w-4" />
          </button>
          
          {/* 下载按钮 */}
          {item.type !== 'folder' && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleDownload();
              }}
              className="absolute top-2 left-2 bg-green-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <Download className="h-4 w-4" />
            </button>
          )}
        </div>
        
        {/* 名称编辑区域 */}
        <div className="p-2">
          {isEditing ? (
            <input
              type="text"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              onBlur={handleRename}
              onKeyDown={handleKeyPress}
              className="w-full text-sm text-center bg-white border border-gray-300 rounded px-2 py-1"
              autoFocus
            />
          ) : (
            <div className="flex items-center justify-center space-x-1">
              <span 
                className="text-sm text-white text-center truncate cursor-pointer"
                onClick={(e) => {
                  e.stopPropagation();
                  if (item.type !== 'folder') {
                    onItemClick(item);
                  }
                }}
              >
                {item.name}
              </span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setIsEditing(true);
                }}
                className="text-white opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <Edit2 className="h-3 w-3" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MediaItem;
