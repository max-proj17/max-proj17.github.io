'use client';

import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { Github } from '@/components/BrandIcons';
import { ScrollAnimation } from '@/components/ScrollAnimation';
import React, { useState, useEffect } from "react";
import Modal from "react-modal";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation as SwiperNavigation } from 'swiper/modules';
import "swiper/css";
import 'swiper/css/navigation';

import projectsData from '@/content/projects.json';
import mediaManifest from '@/content/media-manifest.json';
import { RichText, isVideo } from '@/components/RichText';

// Project text lives in src/content/projects.json; media comes from public/projects_img/<folder>.
const manifest = mediaManifest as Record<string, string[]>;
const projects = projectsData.map((p) => ({ ...p, media: manifest[p.folder] ?? [] }));

const Projects = () => {
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [activeMedia, setActiveMedia] = useState<string[]>([]);

  const openModal = (media: string[]) => {
    setActiveMedia(media);
    setModalIsOpen(true);
  };

  const closeModal = () => {
    setModalIsOpen(false);
    setActiveMedia([]);
  };

  return (
    <div className="min-h-screen pt-20 px-4 max-w-6xl mx-auto">
      <ScrollAnimation>
        <h2 className="text-4xl font-bold mb-12 gradient-text">Featured Projects</h2>
      </ScrollAnimation>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <ScrollAnimation key={project.title}>
            <div className="bg-gray-800/50 rounded-lg overflow-hidden backdrop-blur-sm">
              {project.media.length > 0 && (isVideo(project.media[0]) ? (
                <video
                  src={project.media[0]}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  aria-label={project.title}
                  className="w-full h-48 object-cover cursor-pointer"
                  onClick={() => openModal(project.media)}
                  disablePictureInPicture
                  onContextMenu={(e) => e.preventDefault()}
                />
              ) : (
                <img
                  src={project.media[0]}
                  alt={project.title}
                  className="w-full h-48 object-cover cursor-pointer"
                  onClick={() => openModal(project.media)}
                />
              ))}
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                <ul className="list-disc list-inside space-y-1 text-gray-400 mb-4">
                  {project.description.map((line, i) => (
                    <li key={i}><RichText text={line} /></li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-2 py-1 text-sm bg-purple-500/20 rounded">{tag}</span>
                  ))}
                </div>
                <div className="flex space-x-4">
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-1 text-gray-300 hover:text-white transition-colors">
                    <Github className="w-4 h-4" /><span>Code</span>
                  </a>
                </div>
              </div>
            </div>
          </ScrollAnimation>
        ))}
      </div>

      <Modal
        isOpen={modalIsOpen}
        onRequestClose={closeModal}
        className="fixed inset-0 flex items-center justify-center z-[100]"
        overlayClassName="fixed inset-0 bg-black bg-opacity-70 z-[90]"
      >
        <div className="bg-gray-900 rounded-lg max-w-3xl w-full p-4 relative overflow-hidden">
          <button onClick={closeModal} className="absolute top-2 right-2 z-50 text-2xl text-white bg-black/60 p-1 rounded hover:text-red-400 focus:outline-none">✕</button>
          
          <div className="pt-10">
            <Swiper
              modules={[SwiperNavigation]}
              navigation
              spaceBetween={20}
              slidesPerView={1}
            >
              {activeMedia.map((media, i) => (
                <SwiperSlide key={i}>
                  {isVideo(media) ? (
                    <video controls className="w-full rounded" controlsList="nodownload nofullscreen noremoteplayback" disablePictureInPicture disableRemotePlayback draggable={false} onContextMenu={(e) => e.preventDefault()}>
                      <source src={media} />
                      Your browser does not support the video tag.
                    </video>
                  ) : (
                    <img src={media} alt={`media-${i}`} className="w-full rounded" draggable={false} onContextMenu={(e) => e.preventDefault()} />
                  )}
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </Modal>
    </div>
  );
};


export default Projects;