import { useState, useEffect } from 'react';
import {
  BookOpen, Users, Award, Phone, Mail, MapPin, Clock,
  GraduationCap, ChevronRight, Star, Menu, X, Bell,
} from 'lucide-react';
import { SCHOOL, announcements } from '@/data/mockData';

interface HomePageProps { onNavigate: (path: string) => void; }

const NAV_ITEMS = ['Home', 'About', 'Programs', 'Notices', 'Contact'] as const;
type Section = typeof NAV_ITEMS[number];

const PROGRAMS = [
  { level: 'Pre-Primary', classes: 'Play Group · Nursery · Prep', icon: Star, color: 'bg-amber-50 text-amber-600 border-amber-200', desc: 'Foundation years with play-based learning and Islamic values.' },
  { level: 'Primary', classes: 'Class 1 – Class 5', icon: BookOpen, color: 'bg-sky-50 text-sky-600 border-sky-200', desc: 'Core subjects: Quran, Urdu, English, Mathematics, Science, Islamiat.' },
  { level: 'Middle', classes: 'Class 6 – Class 8', icon: Users, color: 'bg-emerald-50 text-emerald-600 border-emerald-200', desc: 'Advanced academics with science, social studies, and computer education.' },
  { level: 'High', classes: 'Class 9 – Class 10', icon: GraduationCap, color: 'bg-rose-50 text-rose-600 border-rose-200', desc: 'Matriculation preparation affiliated with Punjab Board & PEF.' },
];

const STATS = [
  { label: 'Total Students', value: '2000+', sub: 'Enrolled' },
  { label: 'Teachers', value: '30+', sub: 'Qualified Staff' },
  { label: 'Years of Service', value: `${new Date().getFullYear() - SCHOOL.established}+`, sub: `Est. ${SCHOOL.established}` },
  { label: 'Pass Rate', value: '95%', sub: 'Board Results' },
];

export function HomePage({ onNavigate }: HomePageProps) {
  const [active, setActive] = useState<Section>('Home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  function scrollTo(section: Section) {
    setActive(section);
    setMobileOpen(false);
    const el = document.getElementById(section.toLowerCase());
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  const publicAnnouncements = announcements
    .filter((a) => a.status === 'Active' && (a.audience === 'All' || a.audience === 'Parents'))
    .slice(0, 4);

  return (
    <div className="min-h-screen bg-white font-sans">
      {/* ── Header ── */}
      <header className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-emerald-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center gap-4">
          <img src="/logo.png" alt="BMHS Logo" className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl object-cover bg-white/10 p-0.5 flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-white font-display leading-tight">{SCHOOL.name}</h1>
            <p className="text-amber-300 text-xs sm:text-sm font-medium tracking-wide mt-0.5 uppercase">
              {SCHOOL.address} &nbsp;·&nbsp; Affiliated with PEF
            </p>
          </div>
          <button
            onClick={() => onNavigate('/login')}
            className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-400 text-emerald-900 font-semibold text-sm hover:bg-amber-300 transition-colors flex-shrink-0"
          >
            <GraduationCap size={16} />
            Login Portal
          </button>
        </div>
      </header>

      {/* ── Nav ── */}
      <nav className={`sticky top-0 z-40 bg-white border-b border-slate-200 transition-shadow ${scrolled ? 'shadow-md' : ''}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-14">
          <div className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item}
                onClick={() => scrollTo(item)}
                className={`px-4 py-2 rounded-lg text-sm font-semibold tracking-wide transition-colors ${
                  active === item
                    ? 'text-emerald-700 bg-emerald-50'
                    : 'text-slate-600 hover:text-emerald-700 hover:bg-slate-50'
                }`}
              >
                {item.toUpperCase()}
              </button>
            ))}
          </div>
          <button
            onClick={() => onNavigate('/login')}
            className="hidden md:flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-700 text-white font-semibold text-sm hover:bg-emerald-800 transition-colors"
          >
            <GraduationCap size={15} />
            Student / Staff Login
          </button>

          {/* Mobile hamburger */}
          <div className="md:hidden flex items-center justify-between w-full">
            <span className="text-sm font-bold text-emerald-800">BMHS</span>
            <button onClick={() => setMobileOpen((o) => !o)} className="p-2 rounded-lg text-slate-600 hover:bg-slate-100">
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden border-t border-slate-100 bg-white px-4 py-3 space-y-1">
            {NAV_ITEMS.map((item) => (
              <button key={item} onClick={() => scrollTo(item)}
                className="w-full text-left px-4 py-2.5 rounded-lg text-sm font-semibold text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 transition-colors">
                {item}
              </button>
            ))}
            <button onClick={() => onNavigate('/login')}
              className="w-full flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold bg-emerald-700 text-white hover:bg-emerald-800 transition-colors mt-2">
              <GraduationCap size={15} /> Login Portal
            </button>
          </div>
        )}
      </nav>

      {/* ── Hero ── */}
      <section id="home" className="relative bg-emerald-50 overflow-hidden">
        {/* Cross/plus pattern background */}
        <div className="absolute inset-0 opacity-[0.07]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23065f46' fill-rule='evenodd'%3E%3Crect x='18' y='0' width='4' height='40'/%3E%3Crect x='0' y='18' width='40' height='4'/%3E%3C/g%3E%3C/svg%3E")`
        }} />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 py-20 sm:py-28 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-800 text-amber-300 text-xs font-bold tracking-widest uppercase mb-6">
            <Star size={12} className="fill-amber-300" />
            Estd. {SCHOOL.established} &nbsp;|&nbsp; Registered
            <Star size={12} className="fill-amber-300" />
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold font-display text-emerald-900 leading-tight">
            Nurturing Knowledge,<br />
            <span className="text-emerald-600">Building Character</span>
          </h2>
          <p className="mt-6 text-slate-600 text-lg max-w-2xl mx-auto leading-relaxed">
            Welcome to {SCHOOL.name} — where every student is guided with care,
            discipline, and a passion for learning in a modern Islamic educational environment.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => scrollTo('About')}
              className="px-8 py-3.5 rounded-2xl bg-emerald-800 text-white font-semibold text-base hover:bg-emerald-900 transition-all shadow-lg hover:shadow-xl active:scale-[0.98]"
            >
              Discover Our School
            </button>
            <button
              onClick={() => onNavigate('/login')}
              className="px-8 py-3.5 rounded-2xl border-2 border-emerald-700 text-emerald-800 font-semibold text-base hover:bg-emerald-50 transition-all flex items-center gap-2"
            >
              <GraduationCap size={18} />
              Access Portal
            </button>
          </div>
        </div>
      </section>

      {/* ── Stats bar ── */}
      <section className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-emerald-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10">
          {STATS.map((s) => (
            <div key={s.label} className="py-8 px-4 text-center">
              <p className="text-3xl sm:text-4xl font-bold text-amber-400 font-display">{s.value}</p>
              <p className="mt-1 text-xs sm:text-sm font-semibold text-white uppercase tracking-wider">{s.label}</p>
              <p className="text-xs text-emerald-300 mt-0.5">{s.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── About ── */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <p className="text-emerald-600 font-semibold text-sm uppercase tracking-widest">About Us</p>
            <h3 className="mt-2 text-3xl sm:text-4xl font-bold font-display text-slate-900">A Legacy of Excellence</h3>
            <p className="mt-4 text-slate-500 text-base max-w-2xl mx-auto">Established in {SCHOOL.established}, BMHS has been a beacon of quality education in Ellah Abad, combining modern curriculum with strong Islamic values.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-emerald-100 flex items-center justify-center text-emerald-700">
                  <Award size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">PEF Affiliated</h4>
                  <p className="mt-1 text-slate-500 text-sm">{SCHOOL.name} is proud to be affiliated with the Punjab Education Foundation, providing quality, subsidized education to deserving students.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-amber-100 flex items-center justify-center text-amber-700">
                  <BookOpen size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Comprehensive Curriculum</h4>
                  <p className="mt-1 text-slate-500 text-sm">From Play Group to Matriculation, our curriculum covers Quran, Urdu, English, Mathematics, Science, Islamiat, Social Studies, and Computer.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-sky-100 flex items-center justify-center text-sky-700">
                  <Users size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Experienced Faculty</h4>
                  <p className="mt-1 text-slate-500 text-sm">Our 30+ qualified teachers are dedicated professionals committed to nurturing each student's academic and moral development.</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-emerald-900 to-emerald-700 rounded-3xl p-8 text-white">
              <div className="flex items-center gap-3 mb-6">
                <img src="/logo.png" alt="BMHS" className="w-14 h-14 rounded-xl object-cover bg-white/20 p-0.5" />
                <div>
                  <h4 className="font-bold text-lg font-display">{SCHOOL.shortName}</h4>
                  <p className="text-emerald-200 text-xs">{SCHOOL.name}</p>
                </div>
              </div>
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-3 text-emerald-100">
                  <MapPin size={16} className="text-amber-400 flex-shrink-0" />
                  <span>{SCHOOL.address}</span>
                </div>
                <div className="flex items-center gap-3 text-emerald-100">
                  <Phone size={16} className="text-amber-400 flex-shrink-0" />
                  <span>{SCHOOL.phone}</span>
                </div>
                <div className="flex items-center gap-3 text-emerald-100">
                  <Mail size={16} className="text-amber-400 flex-shrink-0" />
                  <span>{SCHOOL.email}</span>
                </div>
                <div className="flex items-center gap-3 text-emerald-100">
                  <Clock size={16} className="text-amber-400 flex-shrink-0" />
                  <span>Mon–Sat: 7:30 AM – 1:30 PM</span>
                </div>
              </div>
              <div className="mt-6 pt-5 border-t border-white/20">
                <p className="text-xs text-emerald-200 mb-1">Principal</p>
                <p className="font-bold text-white">{SCHOOL.principal}</p>
                <p className="text-emerald-200 text-xs">{SCHOOL.principalPhone}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Programs ── */}
      <section id="programs" className="py-20 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <p className="text-emerald-600 font-semibold text-sm uppercase tracking-widest">Academic Programs</p>
            <h3 className="mt-2 text-3xl sm:text-4xl font-bold font-display text-slate-900">From Foundation to Matriculation</h3>
            <p className="mt-4 text-slate-500 max-w-xl mx-auto">We offer a complete educational journey from Play Group through to Class 10 Matriculation.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PROGRAMS.map((prog) => (
              <div key={prog.level} className="bg-white rounded-2xl border border-slate-200 p-6 hover:shadow-lg transition-shadow group">
                <div className={`w-12 h-12 rounded-xl border flex items-center justify-center mb-4 ${prog.color}`}>
                  <prog.icon size={24} />
                </div>
                <h4 className="font-bold text-slate-900 font-display">{prog.level}</h4>
                <p className="text-xs font-semibold text-slate-500 mt-1 mb-3">{prog.classes}</p>
                <p className="text-sm text-slate-600 leading-relaxed">{prog.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 bg-gradient-to-r from-emerald-900 to-emerald-700 rounded-3xl p-8 text-white text-center">
            <h4 className="text-xl font-bold font-display">Subjects Offered</h4>
            <div className="mt-4 flex flex-wrap justify-center gap-3">
              {['Quran & Islamiat', 'Urdu', 'English', 'Mathematics', 'Science', 'Social Studies', 'Computer', 'General Knowledge'].map((sub) => (
                <span key={sub} className="px-3 py-1.5 rounded-full bg-white/10 text-emerald-100 text-sm font-medium border border-white/20">{sub}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Notices ── */}
      <section id="notices" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <p className="text-emerald-600 font-semibold text-sm uppercase tracking-widest">Notices & Updates</p>
            <h3 className="mt-2 text-3xl sm:text-4xl font-bold font-display text-slate-900">Latest Announcements</h3>
          </div>

          {publicAnnouncements.length === 0 ? (
            <p className="text-center text-slate-400 py-12">No public notices at this time.</p>
          ) : (
            <div className="grid sm:grid-cols-2 gap-5">
              {publicAnnouncements.map((a) => (
                <div key={a.id} className="border border-slate-200 rounded-2xl p-5 hover:border-emerald-300 hover:shadow-md transition-all">
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 p-2.5 rounded-xl bg-emerald-50 text-emerald-600">
                      <Bell size={18} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h4 className="font-bold text-slate-900 text-sm">{a.title}</h4>
                        {a.priority === 'High' && (
                          <span className="px-2 py-0.5 rounded-full bg-rose-100 text-rose-600 text-xs font-semibold">Important</span>
                        )}
                      </div>
                      <p className="mt-1.5 text-slate-500 text-sm leading-relaxed line-clamp-2">{a.content}</p>
                      <p className="mt-2 text-xs text-slate-400">{a.date} · {a.createdBy ?? 'Administration'}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="mt-8 text-center">
            <button
              onClick={() => onNavigate('/login')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-700 text-white font-semibold text-sm hover:bg-emerald-800 transition-colors"
            >
              View All Notices in Portal <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* ── Contact ── */}
      <section id="contact" className="py-20 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <p className="text-emerald-600 font-semibold text-sm uppercase tracking-widest">Get In Touch</p>
            <h3 className="mt-2 text-3xl sm:text-4xl font-bold font-display text-slate-900">Contact Us</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: MapPin, label: 'Address', value: `${SCHOOL.address}, Ellah Abad, Punjab, Pakistan`, color: 'text-emerald-600 bg-emerald-50' },
              { icon: Phone, label: 'Phone', value: SCHOOL.phone, color: 'text-sky-600 bg-sky-50' },
              { icon: Mail, label: 'Email', value: SCHOOL.email, color: 'text-amber-600 bg-amber-50' },
            ].map((item) => (
              <div key={item.label} className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col items-center text-center">
                <div className={`w-14 h-14 rounded-2xl ${item.color} flex items-center justify-center mb-4`}>
                  <item.icon size={26} />
                </div>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">{item.label}</p>
                <p className="text-slate-800 font-medium text-sm">{item.value}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 bg-gradient-to-br from-emerald-900 via-emerald-800 to-emerald-900 rounded-3xl p-8 sm:p-10 text-center text-white">
            <h4 className="text-2xl font-bold font-display">Ready to Join BMHS?</h4>
            <p className="mt-3 text-emerald-200 max-w-md mx-auto">Admissions are open. Contact the school office or visit us at Madina Colony, Ellah Abad.</p>
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href={`tel:${SCHOOL.phone}`} className="flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-400 text-emerald-900 font-semibold text-sm hover:bg-amber-300 transition-colors">
                <Phone size={16} /> Call Now
              </a>
              <button onClick={() => onNavigate('/login')} className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 border border-white/20 text-white font-semibold text-sm hover:bg-white/20 transition-colors">
                <GraduationCap size={16} /> Portal Login
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="bg-emerald-950 text-white py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <img src="/logo.png" alt="BMHS" className="w-10 h-10 rounded-lg object-cover" />
              <div>
                <p className="font-bold text-sm font-display">{SCHOOL.name}</p>
                <p className="text-xs text-emerald-400">Affiliated with PEF · Est. {SCHOOL.established}</p>
              </div>
            </div>
            <div className="flex items-center gap-6 text-sm text-emerald-300">
              {NAV_ITEMS.map((item) => (
                <button key={item} onClick={() => scrollTo(item)} className="hover:text-white transition-colors">{item}</button>
              ))}
            </div>
          </div>
          <div className="mt-8 pt-6 border-t border-emerald-800 text-center text-xs text-emerald-500">
            © {new Date().getFullYear()} {SCHOOL.name}. All rights reserved. · Principal: {SCHOOL.principal}
          </div>
        </div>
      </footer>
    </div>
  );
}
