import ProfileHeader from '@/components/ProfileHeader';
import ProfileTabs from '@/components/ProfileTabs';
import ThemeToggle from '@/components/ThemeToggle';
import { getUser, getUserStats, getUserPosts } from '@/lib/api';

export default async function ProfilePage() {
  const userId = '1';

  try {
    const [user, stats, posts] = await Promise.all([
      getUser(userId),
      getUserStats(userId),
      getUserPosts(userId, 1, 10)
    ]);

    return (
      <>
        <main className="pt-24 pb-32 max-w-3xl w-full mx-auto px-6">
          <header className="bg-white/80 dark:bg-[#0a0f14]/80 border-b border-black/5 dark:border-transparent backdrop-blur-xl font-['Inter'] antialiased fixed top-0 left-0 w-full z-50 transition-colors duration-300">
            <div className="flex justify-between items-center h-16 px-6 max-w-screen-xl mx-auto">
              <div className="flex items-center gap-4">
                <span className="text-xl font-bold tracking-tight text-gray-900 dark:text-[#e7ebf3]">2NTech</span>
              </div>
              <div className="flex items-center gap-2 md:gap-6">
                <ThemeToggle />
                <button className="text-gray-500 hover:bg-gray-100 dark:text-[#a7abb2] dark:hover:bg-[#1a2027] transition-colors duration-200 p-2 rounded-full active:scale-95 flex items-center justify-center">
                  <span className="material-symbols-outlined">settings</span>
                </button>
                <button className="text-gray-500 hover:bg-gray-100 dark:text-[#a7abb2] dark:hover:bg-[#1a2027] transition-colors duration-200 p-2 rounded-full active:scale-95 flex items-center justify-center">
                  <span className="material-symbols-outlined">share</span>
                </button>
              </div>
            </div>
          </header>

          <ProfileHeader user={user} stats={stats} />

          <ProfileTabs initialPosts={posts} userId={userId} user={user} />
        </main>

        {/* Bottom NavBar */}
      <nav className="fixed bottom-0 left-0 w-full flex justify-around items-center h-16 px-4 pb-safe bg-white/90 dark:bg-[#0a0f14]/80 backdrop-blur-xl z-50 md:hidden border-t border-black/5 dark:border-white/5 transition-colors duration-300">
        <div className="bg-gradient-to-t from-white dark:from-[#000000] to-transparent absolute inset-0 -z-10 transition-colors duration-300"></div>
        <a className="flex flex-col items-center justify-center text-gray-400 hover:text-black dark:text-[#a7abb2] dark:hover:text-[#e7ebf3] transition-colors tap-highlight-transparent" href="#">
          <span className="material-symbols-outlined text-3xl">home</span>
        </a>
        <a className="flex flex-col items-center justify-center text-gray-400 hover:text-black dark:text-[#a7abb2] dark:hover:text-[#e7ebf3] transition-colors tap-highlight-transparent" href="#">
          <span className="material-symbols-outlined text-3xl">search</span>
        </a>
        <a className="flex flex-col items-center justify-center text-gray-400 hover:text-black dark:text-[#a7abb2] dark:hover:text-[#e7ebf3] transition-colors tap-highlight-transparent" href="#">
          <span className="material-symbols-outlined text-3xl">notifications</span>
        </a>
        <a className="flex flex-col items-center justify-center text-primary after:content-[''] after:w-1 after:h-1 after:bg-primary after:rounded-full after:mt-1.5" href="#">
          <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>person</span>
        </a>
      </nav>
    </>
  );
} catch (error) {
    console.error(error);
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface">
        <div className="text-center p-8 bg-surface-container rounded-xl shadow-lg border border-error/20">
          <h1 className="text-2xl font-bold text-error mb-4">Bir Hata Oluştu</h1>
          <p className="text-on-surface-variant">Profil bilgileri yüklenemedi. Lütfen daha sonra tekrar deneyin.</p>
        </div>
      </div>
    );
  }
}
