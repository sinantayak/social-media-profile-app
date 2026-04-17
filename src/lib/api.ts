import { User, Post, UserStats } from '@/types';

// Olaylari gercekci simule etmek icin bir gecikme fonksiyonu
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const MOCK_USER: User = {
  id: '1',
  username: 'sinantayak',
  displayName: 'Sinan Tayak',
  bio: 'Frontend Developer 💻🚀 | Kod yazmayı seven, detaylara takılan ama pratik çözümler bulmayı bilen biriyim. Yeni şeyler öğrenmeyi sever, öğrendiklerimi gerçek hayatta işe yarar hale getirmeye odaklanırım.',
  avatarUrl: '/avatar.png',
  isVerified: true,
  createdAt: new Date('2023-01-15').toISOString(),
};

const MOCK_STATS: UserStats = {
  followerCount: 2341,
  followingCount: 342,
  postCount: 15,
};

const generatePosts = (count: number): Post[] => {
  return Array.from({ length: count }).map((_, i) => ({
    id: `post-${i}`,
    content: `Bu benim ${count - i}. deneme gönderim. Frontend geliştirme süreçlerimi anlatıyorum... #coding #nextjs #2NTech`,
    likeCount: Math.floor(Math.random() * 500),
    commentCount: Math.floor(Math.random() * 50),
    createdAt: new Date(Date.now() - i * 86400000).toISOString(),
    imageUrl: i % 3 === 0 ? `https://picsum.photos/seed/${i}/600/400` : undefined,
  }));
};

const ALL_POSTS = generatePosts(45);

export const getUser = async (id: string): Promise<User> => {
  await delay(800);
  if (id !== '1') throw new Error('Kullanıcı bulunamadı');
  return MOCK_USER;
};

export const getUserStats = async (id: string): Promise<UserStats> => {
  await delay(600);
  if (id !== '1') throw new Error('Kullanıcı bulunamadı');
  return MOCK_STATS;
};

export const getUserPosts = async (id: string, page: number = 1, limit: number = 10): Promise<Post[]> => {
  await delay(1500);
  if (id !== '1') throw new Error('Kullanıcı bulunamadı');

  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  return ALL_POSTS.slice(startIndex, endIndex);
};

export const toggleFollowUser = async (id: string): Promise<{ success: boolean; isFollowing: boolean }> => {
  await delay(500);
  if (id !== '1') throw new Error('Kullanıcı bulunamadı');

  // Basit toggle mock - Gerçeklik açısından rastgele başarı veya state dönülebilir.
  // Burada hep başarılı toggle varsayıyoruz ama statik bir state tutamayız (server-side).
  // İstemcide optimistic UI yönetilecek.
  return { success: true, isFollowing: true };
};
