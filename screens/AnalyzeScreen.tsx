
import React, { useState, useCallback } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { UploadCloudIcon } from '../components/icons';
import { ROUTES } from '../config/routes';

const AnalyzeScreen: React.FC = () => {
  const [isDragging, setIsDragging] = useState(false);
  const navigate = useNavigate();

  const handleFileSelect = () => {
    // Mock analysis and navigate
    setTimeout(() => {
        navigate(ROUTES.RESUME_DETAIL('1'));
    }, 1000);
  }

  const handleDragEnter = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);
  
  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    // const files = e.dataTransfer.files;
    // Handle files
    handleFileSelect();
  }, [navigate]);

  return (
    <div className="flex flex-col items-center justify-center h-full text-center">
      <h2 className="text-2xl font-bold mb-4">Анализ резюме</h2>
      <div 
        className={`w-full h-64 border-2 border-dashed rounded-2xl flex flex-col items-center justify-center p-4 transition-colors ${isDragging ? 'border-brand-accent bg-brand-gray-dark' : 'border-brand-border'}`}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        <UploadCloudIcon />
        <p className="mt-4 font-semibold">Перетащите сюда резюме</p>
        <p className="text-brand-gray">или <button onClick={handleFileSelect} className="text-brand-light underline">нажмите для выбора файла</button></p>
        <p className="text-xs text-brand-gray mt-2">PDF, DOC, DOCX (макс. 10MB)</p>
      </div>
    </div>
  );
};

export default AnalyzeScreen;
