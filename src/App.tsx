/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { QuickSocialDock } from './components/QuickSocialDock';
import { PageId } from './data/ekspertizData';
import { AboutPage } from './pages/AboutPage';
import { BlogPage } from './pages/BlogPage';
import { ContactPage } from './pages/ContactPage';
import { GuidePage } from './pages/GuidePage';
import { HomePage } from './pages/HomePage';
import { ProcessFaqPage } from './pages/ProcessFaqPage';
import { ServicesPage } from './pages/ServicesPage';

const VALID_PAGES: PageId[] = [
  'anasayfa',
  'hizmetler',
  'blog',
  'rehber',
  'hakkimizda',
  'surec',
  'iletisim',
];

function getInitialPage(): PageId {
  const hash = window.location.hash.replace('#', '') as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'anasayfa';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(getInitialPage);
  const [selectedBlogId, setSelectedBlogId] = useState<string | null>(null);

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(getInitialPage());
      setSelectedBlogId(null);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (page: PageId) => {
    setCurrentPage(page);
    setSelectedBlogId(null);
    if (window.location.hash !== `#${page}`) {
      window.location.hash = page;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenBlogPost = (postId: string) => {
    setSelectedBlogId(postId);
    setCurrentPage('blog');
    if (window.location.hash !== '#blog') {
      window.location.hash = 'blog';
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F8F5] text-[#141416]">
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />

      <main className="flex-1">
        {currentPage === 'anasayfa' && (
          <HomePage
            onNavigate={handleNavigate}
            onOpenBlogPost={handleOpenBlogPost}
          />
        )}
        {currentPage === 'hizmetler' && <ServicesPage onNavigate={handleNavigate} />}
        {currentPage === 'blog' && (
          <BlogPage
            key={selectedBlogId ?? 'blog-list'}
            onNavigate={handleNavigate}
            initialPostId={selectedBlogId}
          />
        )}
        {currentPage === 'rehber' && <GuidePage onNavigate={handleNavigate} />}
        {currentPage === 'hakkimizda' && <AboutPage onNavigate={handleNavigate} />}
        {currentPage === 'surec' && <ProcessFaqPage onNavigate={handleNavigate} />}
        {currentPage === 'iletisim' && <ContactPage />}
      </main>

      <Footer onNavigate={handleNavigate} />
      <QuickSocialDock />
    </div>
  );
}
