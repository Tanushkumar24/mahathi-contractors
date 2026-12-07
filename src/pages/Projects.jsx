import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Tag } from 'lucide-react';
import PageIntro from '../components/shared/PageIntro';
import api from '@/lib/api';

const categories = ['All', 'Residential', 'Commercial', 'Interior', 'Villa', 'Renovation'];
const PROJECT_PLACEHOLDER_IMAGE = 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=900&q=80&auto=format&fit=crop';

const decodeMediaUrl = (url) => String(url || '')
  .replace(/&amp;/g, '&')
  .replace(/&#x2F;/g, '/')
  .replace(/&#47;/g, '/')
  .replace(/&quot;/g, '"')
  .trim();

const normalizeArray = (value) => {
  if (Array.isArray(value)) return value.map(decodeMediaUrl).filter(Boolean);
  if (!value) return [];
  if (typeof value === 'string') {
    try {
      const parsed = JSON.parse(value);
      return Array.isArray(parsed) ? parsed.map(decodeMediaUrl).filter(Boolean) : [];
    } catch {
      const decoded = decodeMediaUrl(value);
      return decoded ? [decoded] : [];
    }
  }
  return [];
};

const getProjectImages = (project) => {
  const urls = [
    ...normalizeArray(project.image_url),
    ...normalizeArray(project.image_urls),
    ...normalizeArray(project.media_urls),
  ];
  return urls.filter((url, index) => url && urls.indexOf(url) === index);
};

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/api/projects')
      .then(res => {
        console.log('[Projects] Fetched project data:', res.data);
        const normalized = (res.data || []).map(project => {
          const imageUrls = getProjectImages(project);
          return {
            ...project,
            image: imageUrls[0] || PROJECT_PLACEHOLDER_IMAGE,
            image_urls: imageUrls,
            video_urls: normalizeArray(project.video_urls),
          };
        });
        console.log('[Projects] Normalized project media:', normalized.map(project => ({
          id: project.id,
          title: project.title,
          image: project.image,
          image_urls: project.image_urls,
        })));
        setProjects(normalized);
      })
      .catch((err) => {
        console.error('[Projects] Failed to fetch projects:', err.response?.data || err.message, err);
        setProjects([]);
      })
      .finally(() => setLoading(false));
  }, []);

  const filtered = activeCategory === 'All'
    ? projects
    : projects.filter(project => project.category === activeCategory);

  return (
    <div className="pt-24">
      <section className="py-20 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-orange-950/30 to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <PageIntro
            label="Portfolio"
            title="Our Projects"
            description="Completed and ongoing work managed directly by Mahathi Building Contractors"
          />

          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map((cat) => (
              <button
                aria-pressed={activeCategory === cat}
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                  activeCategory === cat
                    ? 'bg-orange-500/20 text-orange-400 border border-orange-500/30'
                    : 'text-white/60 hover:text-white/60 hover:bg-white/5 border border-transparent'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map(item => <div key={item} className="glass h-80 rounded-2xl animate-pulse" />)}
            </div>
          ) : filtered.length === 0 ? (
            <div className="glass mx-auto max-w-xl rounded-2xl p-12 text-center">
              <p className="text-sm text-white/60">No projects available yet.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((project, index) => (
                <motion.div
                  key={project.id || project.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  whileHover={{ y: -5 }}
                  className="glass group overflow-hidden rounded-2xl border border-white/10 transition-all duration-300 hover:border-orange-400/30 hover:shadow-2xl hover:shadow-orange-950/20"
                >
                  <div className="relative h-52 w-full overflow-hidden sm:h-56">
                    <img
                      src={project.image || PROJECT_PLACEHOLDER_IMAGE}
                      alt={project.title || 'Mahathi Contractors project'}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                      onError={(event) => {
                        event.currentTarget.src = PROJECT_PLACEHOLDER_IMAGE;
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#151716] via-transparent to-transparent" />
                    <div className="absolute right-4 top-4">
                      <span className={`rounded-full border px-3 py-1 text-xs font-semibold shadow-lg backdrop-blur ${
                        project.status === 'completed'
                          ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                          : 'bg-orange-500/20 text-orange-400 border border-orange-500/30'
                      }`}>
                        {project.status === 'completed' ? 'Completed' : 'Ongoing'}
                      </span>
                    </div>
                  </div>
                  <div className="p-5 sm:p-6">
                    <h3 className="mb-3 font-heading text-xl font-bold leading-snug text-white">{project.title}</h3>
                    {project.location && (
                      <div className="mb-3 flex items-center gap-2 text-sm text-white/60">
                        <MapPin className="h-4 w-4 shrink-0 text-amber-300" />
                        <span className="truncate">{project.location}</span>
                      </div>
                    )}
                    <div className="flex items-center justify-between gap-3 text-sm">
                      <span className="inline-flex items-center gap-2 rounded-full bg-orange-500/10 px-3 py-1 font-semibold text-orange-300">
                        <Tag className="h-3.5 w-3.5" />
                        {project.category || 'Construction'}
                      </span>
                      <span className="text-white/60">{project.video_urls.length ? `${project.video_urls.length} videos` : ''}</span>
                    </div>
                    {project.description && <p className="mt-3 line-clamp-2 text-sm text-white/60">{project.description}</p>}
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
