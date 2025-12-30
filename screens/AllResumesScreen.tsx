
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Resume } from '../types';
import { api } from '../services/mockApi';
import { ROUTES } from '../config/routes';
import { FileTextIcon, TrashIcon, UserIcon } from '../components/icons';
import { motion } from 'framer-motion';

const AllResumesScreen: React.FC = () => {
  const [resumes, setResumes] = useState<Resume[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    api.getResumes().then(setResumes);
  }, []);

  const viewResume = (id: string) => {
      navigate(ROUTES.RESUME_DETAIL(id));
  }

  return (
    <div className="flex flex-col gap-4 py-4">
      {resumes.map((resume) => (
        <motion.div layout key={resume.id} onClick={() => viewResume(resume.id)} className="bg-brand-gray-dark border border-brand-border rounded-2xl p-4 flex items-start gap-4 cursor-pointer">
          <FileTextIcon />
          <div className="flex-grow">
            <h3 className="font-bold">{resume.title}</h3>
            <p className="text-sm text-brand-gray">{resume.fileName}</p>
            <p className="text-sm text-brand-gray mt-1">Загружено: {resume.uploadDate}</p>
            <div className="flex items-center gap-2 mt-2">
              <UserIcon />
              <p className="text-sm">{resume.author}</p>
            </div>
          </div>
          <button className="text-brand-gray hover:text-red-500" onClick={(e)=>{e.stopPropagation();setResumes((prev)=>prev.filter((r)=>r.id!==resume.id))}}>
            <TrashIcon />
          </button>
        </motion.div>
      ))}
    </div>
  );
};

export default AllResumesScreen;
