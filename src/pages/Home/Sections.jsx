import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../../components/ui/Container';
import { FaGraduationCap, FaChalkboardTeacher, FaTrophy, FaStar, FaBookReader, FaLaptopCode, FaVideo, FaClipboardList, FaQuestionCircle, FaBook, FaChartLine, FaArrowRight, FaCheckCircle, FaUsers, FaAward, FaRocket, FaPhoneAlt } from 'react-icons/fa';
import { Link } from 'react-router-dom';

/* ─── Animated Counter ─── */
const Counter = ({ to, suffix = '+', decimals = 0 }) => {
  const [count, setCount] = React.useState(0);
  const ref = React.useRef(null);
  const inView = React.useRef(false);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !inView.current) {
          inView.current = true;
          let start = null;
          const animate = (ts) => {
            if (!start) start = ts;
            const progress = Math.min((ts - start) / 2000, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(decimals > 0 ? parseFloat((eased * to).toFixed(decimals)) : Math.floor(eased * to));
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [to, decimals]);

  return <span ref={ref}>{count}{suffix}</span>;
};

/* ═══════════════════════════════════════════════════════════════
   1. COLORFUL STATS SECTION — Vibrant gradient cards
   ═══════════════════════════════════════════════════════════════ */
export const StatsSection = () => {
  const stats = [
    { icon: FaUsers, value: 50000, suffix: '+', label: 'Happy Students', gradient: 'from-blue-500 to-cyan-400' },
    { icon: FaChalkboardTeacher, value: 200, suffix: '+', label: 'Expert Faculty', gradient: 'from-purple-500 to-pink-400' },
    { icon: FaTrophy, value: 10000, suffix: '+', label: 'Selections', gradient: 'from-amber-500 to-orange-400' },
    { icon: FaStar, value: 4.9, suffix: '★', label: 'Google Rating', gradient: 'from-green-500 to-emerald-400', decimals: 1 },
  ];

  return (
    <section className="py-12 sm:py-20 bg-white relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-100 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl opacity-60"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-100 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl opacity-60"></div>

      <Container className="relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative bg-gradient-to-br ${stat.gradient} rounded-3xl p-8 text-white text-center shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group overflow-hidden`}
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-500"></div>
              <stat.icon className="mx-auto mb-3 sm:mb-4 text-white/90" size={32} />
              <h3 className="text-3xl sm:text-4xl md:text-5xl font-black mb-1 sm:mb-2">
                <Counter to={stat.value} suffix={stat.suffix} decimals={stat.decimals || 0} />
              </h3>
              <p className="text-white/80 font-medium text-sm uppercase tracking-wider">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

/* ═══════════════════════════════════════════════════════════════
   2. FEATURES SECTION — Icon cards with colorful accents
   ═══════════════════════════════════════════════════════════════ */
export const FeaturesSection = () => {
  const features = [
    { icon: FaLaptopCode, title: 'Live Classes', desc: 'Interactive sessions with real-time Q&A', color: 'bg-blue-500', light: 'bg-blue-50 text-blue-600' },
    { icon: FaVideo, title: 'Recorded Lectures', desc: 'Access premium content anytime, anywhere', color: 'bg-red-500', light: 'bg-red-50 text-red-600' },
    { icon: FaClipboardList, title: 'Weekly Tests', desc: 'Track your progress with regular assessments', color: 'bg-amber-500', light: 'bg-amber-50 text-amber-600' },
    { icon: FaQuestionCircle, title: 'Doubt Solving', desc: '24/7 expert support for all your questions', color: 'bg-green-500', light: 'bg-green-50 text-green-600' },
    { icon: FaBook, title: 'Study Material', desc: 'Premium notes & curated resources', color: 'bg-purple-500', light: 'bg-purple-50 text-purple-600' },
    { icon: FaChartLine, title: 'Parent Reports', desc: 'Monthly PTMs & real-time analytics', color: 'bg-pink-500', light: 'bg-pink-50 text-pink-600' },
  ];

  return (
    <section className="py-16 sm:py-24 bg-gradient-to-b from-gray-50 to-white relative">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-3 sm:px-4 py-1 sm:py-1.5 rounded-full bg-blue-100 text-blue-700 font-semibold text-xs sm:text-sm mb-3 sm:mb-4">Why Choose Us</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 mb-3 sm:mb-4">
            Why Students <span className="text-google-blue">Love</span> Us
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">Everything you need to crack your dream exam, all in one place.</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="group bg-white rounded-3xl p-8 shadow-md hover:shadow-2xl border border-gray-100 hover:border-transparent transition-all duration-300 hover:-translate-y-2 relative overflow-hidden"
            >
              <div className={`absolute top-0 right-0 w-40 h-40 ${f.color} opacity-5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:opacity-10 transition-opacity`}></div>
              <div className={`w-16 h-16 ${f.light} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <f.icon size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{f.title}</h3>
              <p className="text-gray-500 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

/* ═══════════════════════════════════════════════════════════════
   3. COURSES SECTION — Vibrant gradient course cards
   ═══════════════════════════════════════════════════════════════ */
export const CoursesSection = () => {
  const courses = [
    { title: 'IIT JEE', subtitle: 'Advanced & Mains', desc: 'Comprehensive preparation for India\'s toughest engineering entrance.', gradient: 'from-blue-600 to-indigo-700', icon: FaRocket, students: '15,000+' },
    { title: 'NEET', subtitle: 'UG Medical', desc: 'Expert biology, chemistry & physics coaching for medical aspirants.', gradient: 'from-green-500 to-teal-600', icon: FaGraduationCap, students: '20,000+' },
    { title: 'Foundation', subtitle: 'Class 8-10', desc: 'Build a rock-solid foundation for competitive exams from an early age.', gradient: 'from-amber-500 to-orange-600', icon: FaBookReader, students: '10,000+' },
    { title: 'Board Exams', subtitle: 'Class 11 & 12', desc: 'Score 95%+ in your board exams with structured, proven methodology.', gradient: 'from-purple-500 to-pink-600', icon: FaAward, students: '8,000+' },
  ];

  return (
    <section className="py-16 sm:py-24 bg-white relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-gradient-to-r from-blue-50 to-purple-50 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
      <Container className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-3 sm:px-4 py-1 sm:py-1.5 rounded-full bg-green-100 text-green-700 font-semibold text-xs sm:text-sm mb-3 sm:mb-4">Our Courses</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 mb-3 sm:mb-4">
            Explore Our <span className="text-google-green">Courses</span>
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">Choose the program that best fits your academic goals and ambition.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {courses.map((c, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative bg-gradient-to-br ${c.gradient} rounded-3xl p-10 text-white shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group overflow-hidden cursor-pointer`}
            >
              <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-125 transition-transform duration-500"></div>
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2"></div>
              <div className="relative z-10">
                <c.icon className="mb-6 text-white/80" size={40} />
                <h3 className="text-3xl font-black mb-1">{c.title}</h3>
                <p className="text-white/70 font-medium text-sm uppercase tracking-wider mb-4">{c.subtitle}</p>
                <p className="text-white/80 mb-6 leading-relaxed">{c.desc}</p>
                <div className="flex items-center justify-between">
                  <span className="text-white/70 text-sm"><FaUsers className="inline mr-2" />{c.students} students enrolled</span>
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center group-hover:bg-white/30 transition-colors">
                    <FaArrowRight size={16} />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

/* ═══════════════════════════════════════════════════════════════
   4. TESTIMONIALS SECTION — Colorful review cards
   ═══════════════════════════════════════════════════════════════ */
export const TestimonialsSection = () => {
  const testimonials = [
    { name: 'Priya Sharma', role: 'AIR 156 - JEE Advanced', text: 'Genius transformed my preparation completely. The faculty here is simply outstanding and the study material is top-notch!', avatar: '👩‍🎓', color: 'border-blue-400' },
    { name: 'Rahul Verma', role: 'NEET Score: 720/720', text: 'I couldn\'t have scored a perfect marks without the structured approach and dedicated mentorship at Genius Online Classes.', avatar: '👨‍🎓', color: 'border-green-400' },
    { name: 'Ananya Gupta', role: 'Class 12 - 99.2%', text: 'The weekly tests and personalized feedback helped me understand my weak areas and improve consistently throughout the year.', avatar: '👩‍💼', color: 'border-purple-400' },
  ];

  return (
    <section className="py-16 sm:py-24 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 relative overflow-hidden">
      <div className="absolute top-20 right-20 w-72 h-72 bg-purple-200 rounded-full blur-3xl opacity-40"></div>
      <div className="absolute bottom-10 left-10 w-56 h-56 bg-blue-200 rounded-full blur-3xl opacity-40"></div>

      <Container className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-3 sm:px-4 py-1 sm:py-1.5 rounded-full bg-purple-100 text-purple-700 font-semibold text-xs sm:text-sm mb-3 sm:mb-4">Testimonials</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 mb-3 sm:mb-4">
            What Our <span className="text-google-red">Toppers</span> Say
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">Hear from students who cracked their dream exams with Genius.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-t-4 ${t.color}`}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center text-3xl">{t.avatar}</div>
                <div>
                  <h4 className="font-bold text-gray-900">{t.name}</h4>
                  <p className="text-sm text-gray-500">{t.role}</p>
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed italic">"{t.text}"</p>
              <div className="flex gap-1 mt-4 text-amber-400">
                {'★★★★★'.split('').map((s, j) => <span key={j}>{s}</span>)}
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

/* ═══════════════════════════════════════════════════════════════
   5. CTA SECTION — Bold gradient call-to-action
   ═══════════════════════════════════════════════════════════════ */
export const CTASection = () => {
  return (
    <section className="py-16 sm:py-24 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSA2MCAwIEwgMCAwIDAgNjAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMC41IiBzdHJva2Utb3BhY2l0eT0iMC4wNSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3QgZmlsbD0idXJsKCNncmlkKSIgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIvPjwvc3ZnPg==')] opacity-30"></div>
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-white/5 rounded-full blur-3xl"></div>
      
      <Container className="relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-black text-white mb-4 sm:mb-6 leading-tight">
            Ready to Start Your<br />
            <span className="text-yellow-300">Success Journey?</span>
          </h2>
          <p className="text-white/90 sm:text-white/80 text-base sm:text-xl max-w-2xl mx-auto mb-8 sm:mb-10 px-2">
            Join 50,000+ students who have already chosen Genius Online Classes to achieve their dreams.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5">
            <Link
              to="/admissions"
              className="w-full sm:w-auto text-center px-8 sm:px-10 py-3.5 sm:py-4 bg-white text-purple-700 font-bold text-base sm:text-lg rounded-full hover:bg-yellow-300 hover:text-purple-800 transition-all shadow-xl sm:shadow-2xl hover:shadow-yellow-300/30 hover:-translate-y-1"
            >
              Apply for Admission
            </Link>
            <a
              href="tel:+911800123456"
              className="w-full sm:w-auto justify-center px-8 sm:px-10 py-3.5 sm:py-4 bg-transparent text-white font-bold text-base sm:text-lg rounded-full border-2 border-white/30 hover:bg-white/10 transition-all hover:-translate-y-1 flex items-center gap-3"
            >
              <FaPhoneAlt /> Talk to Counsellor
            </a>
          </div>
        </motion.div>
      </Container>
    </section>
  );
};
