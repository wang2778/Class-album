import React from 'react';
import { Camera, Users, Shield, Download } from 'lucide-react';
import Navbar from '../components/Navbar';

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Navbar />
      
      {/* 主要内容区域 */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* 标题区域 */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            2203班级相册
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            记录美好时光，分享珍贵回忆
          </p>
        </div>

        {/* 功能特色 */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <div className="bg-white rounded-lg p-6 shadow-md">
            <Camera className="h-10 w-10 text-blue-500 mb-3" />
            <h3 className="text-lg font-semibold mb-2">多媒体支持</h3>
            <p className="text-gray-600">支持上传图片和视频，记录每一个精彩瞬间</p>
          </div>
          
          <div className="bg-white rounded-lg p-6 shadow-md">
            <Users className="h-10 w-10 text-green-500 mb-3" />
            <h3 className="text-lg font-semibold mb-2">班级共享</h3>
            <p className="text-gray-600">全班同学共同维护，分享美好回忆</p>
          </div>
          
          <div className="bg-white rounded-lg p-6 shadow-md">
            <Shield className="h-10 w-10 text-purple-500 mb-3" />
            <h3 className="text-lg font-semibold mb-2">安全可靠</h3>
            <p className="text-gray-600">登录验证保护，确保相册内容安全</p>
          </div>
          
          <div className="bg-white rounded-lg p-6 shadow-md">
            <Download className="h-10 w-10 text-orange-500 mb-3" />
            <h3 className="text-lg font-semibold mb-2">便捷下载</h3>
            <p className="text-gray-600">一键下载喜欢的照片和视频</p>
          </div>
        </div>

        {/* 使用说明 */}
        <div className="bg-white rounded-lg p-6 shadow-md">
          <h2 className="text-xl font-bold text-center mb-6">使用说明</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold mb-3">登录信息</h3>
              <div className="space-y-2 text-gray-600">
                <p><strong>管理员账户：</strong></p>
                <p>用户名：王泽恒</p>
                <p>密码：622622</p>
                <br />
                <p><strong>普通用户：</strong></p>
                <p>用户名：您的姓名</p>
                <p>密码：123456</p>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-3">功能介绍</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• 上传照片和视频</li>
                <li>• 创建和管理文件夹</li>
                <li>• 拖拽调整文件位置</li>
                <li>• 重命名文件和文件夹</li>
                <li>• 全屏查看媒体内容</li>
                <li>• 下载喜欢的文件</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
