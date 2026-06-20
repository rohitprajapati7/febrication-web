import { useParams, Navigate, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { motion } from 'framer-motion';
import { FiMapPin, FiCalendar, FiUser, FiMaximize, FiArrowRight } from 'react-icons/fi';
import PageHero from '../components/PageHero';
import CTABanner from '../components/CTABanner';
import InquiryForm from '../components/InquiryForm';
import { PROJECTS } from '../data/projects';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return <Navigate to="/projects" replace />;

  const related = PROJECTS.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <>
      <Helmet>
        <title>{project.title} | SteelForce Industries</title>
        <meta name="description" content={project.overview} />
      </Helmet>

      <PageHero
        badge={project.category}
        title={project.title}
        subtitle={project.overview}
        image={project.gallery[0] || project.image}
      />

      {/* Project Overview */}
      <section className="section-py bg-navy-900">
        <div className="container grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-10">
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { icon: FiMapPin, label: 'Location', value: project.location },
                { icon: FiCalendar, label: 'Year', value: project.year },
                { icon: FiUser, label: 'Client', value: project.client },
                { icon: FiMaximize, label: 'Area', value: project.area },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="glass-card p-4 text-center">
                  <Icon className="text-orange-400 mx-auto mb-2" size={20} />
                  <p className="text-steel-500 text-xs uppercase tracking-wide">{label}</p>
                  <p className="text-white font-semibold text-sm mt-1">{value}</p>
                </div>
              ))}
            </div>

            {/* Requirement & Solution */}
            {[
              { title: 'Client Requirement', content: project.requirement, icon: '📋' },
              { title: 'Solution Provided', content: project.solution, icon: '💡' },
            ].map(({ title, content, icon }) => (
              <motion.div key={title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass-card p-6">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-2xl">{icon}</span>
                  <h3 className="font-heading text-xl font-bold text-white">{title}</h3>
                </div>
                <p className="text-steel-400 leading-relaxed">{content}</p>
              </motion.div>
            ))}

            {/* Results */}
            <div className="glass-card p-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl">🏆</span>
                <h3 className="font-heading text-xl font-bold text-white">Results Achieved</h3>
              </div>
              <ul className="space-y-3">
                {project.results.map((result, i) => (
                  <li key={i} className="flex items-center gap-3 text-steel-300">
                    <span className="w-6 h-6 rounded-full bg-orange-500 text-white text-xs flex items-center justify-center font-bold shrink-0">{i + 1}</span>
                    {result}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Inquiry form sidebar */}
          <div>
            <div className="glass-card p-6 sticky top-28">
              <h4 className="font-heading text-xl font-bold text-white mb-4">Interested in a Similar Project?</h4>
              <InquiryForm compact />
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Slider */}
      <section className="section-py bg-navy-800">
        <div className="container">
          <h2 className="font-heading text-3xl font-black text-white mb-8">Project <span className="gradient-text">Gallery</span></h2>
          <Swiper
            modules={[Autoplay, Pagination, Navigation]}
            spaceBetween={16}
            slidesPerView={1}
            breakpoints={{ 640: { slidesPerView: 2 } }}
            autoplay={{ delay: 3500 }}
            pagination={{ clickable: true }}
            navigation
            className="pb-12"
          >
            {project.gallery.map((img, i) => (
              <SwiperSlide key={i}>
                <div className="rounded-xl overflow-hidden h-80">
                  <img src={img} alt={`${project.title} image ${i + 1}`} className="w-full h-full object-cover" loading="lazy" />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* Related Projects */}
      <section className="py-14 bg-navy-900">
        <div className="container">
          <h2 className="font-heading text-2xl font-bold text-white mb-8">Related <span className="gradient-text">Projects</span></h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((p) => (
              <Link key={p.id} to={`/projects/${p.slug}`} className="glass-card overflow-hidden card-hover group">
                <div className="h-44 overflow-hidden">
                  <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" />
                </div>
                <div className="p-4">
                  <span className="text-xs text-orange-400 font-semibold">{p.category}</span>
                  <h4 className="font-heading text-lg font-bold text-white mt-1">{p.title}</h4>
                  <p className="text-steel-400 text-sm">{p.location}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
