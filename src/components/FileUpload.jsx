import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, X } from 'lucide-react';
import { supabase } from '../lib/supabase';

const FileUpload = ({ onUpload, currentPath = '' }) => {
  const onDrop = useCallback(async (acceptedFiles) => {
    for (const file of acceptedFiles) {
      try {
        const fileExt = file.name.split('.').pop();
        const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
        const filePath = `${currentPath}/${fileName}`;

        const { data, error } = await supabase.storage
          .from('class-album')
          .upload(filePath, file);

        if (error) {
          console.error('上传失败:', error);
          continue;
        }

        const { data: { publicUrl } } = supabase.storage
          .from('class-album')
          .getPublicUrl(filePath);

        onUpload({
          id: Date.now() + Math.random(),
          name: file.name,
          url: publicUrl,
          type: file.type.startsWith('image/') ? 'image' : 'video',
          size: file.size,
          uploadedAt: new Date().toISOString()
        });
      } catch (error) {
        console.error('文件处理失败:', error);
      }
    }
  }, [onUpload, currentPath]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.gif', '.webp'],
      'video/*': ['.mp4', '.avi', '.mov', '.wmv', '.flv', '.webm']
    }
  });

  return (
    <div
      {...getRootProps()}
      className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
        isDragActive 
          ? 'border-blue-500 bg-blue-50' 
          : 'border-gray-300 hover:border-gray-400'
      }`}
    >
      <input {...getInputProps()} />
      <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
      <p className="text-lg font-medium text-gray-900 mb-2">
        {isDragActive ? '释放文件以上传' : '拖拽文件到此处或点击上传'}
      </p>
      <p className="text-sm text-gray-500">
        支持图片和视频格式
      </p>
    </div>
  );
};

export default FileUpload;
