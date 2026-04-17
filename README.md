# Sosyal Medya Profil Sayfası

Bu proje, bir sosyal medya platformunun kullanıcı profil sayfasını simüle eden, modern frontend araçlarıyla geliştirilmiş bir Next.js uygulamasıdır.

## Teknolojiler
- Framework: Next.js 14 (App Router)
- Dil: TypeScript (Strict mode)
- Stilizasyon: Tailwind CSS
- Test: Vitest & React Testing Library

## Mimari ve Kararlar
- App Router Kullanımı: Sayfa verileri sunucu tarafında (Server Components) getirilmekte ve ardından client bileşenlerine prop olarak aktarılmaktadır. Bu da hızlı bir ilk yükleme ve SEO (SSR) optimizasyonu sunar.
- Client ve Server State Ayrımı: 
  - Server: Profil verisi, başlangıç gönderileri, istatistikler.
  - Client: Optimistic UI update yapılan FollowButton ve sayfalama mantığı içeren PostList bileşenleri 'use client' işaretlemesi ile ayrı bir yönetime sahiptir.
- Optimistic UI: Takip et veya Beğen/Kaydet butonlarına tıklandığında anlık olarak UI güncellenmektedir. İşlem arka planda API isteği yapar, başarılı olursa devam eder, başarısız olursa UI eski haline (rollback) döndürülür.
- State Lifting (Durum Yükseltme): Beğenilenler ve Kaydedilenler sekmelerindeki verilerin tüm sekmelerde senkronize kalabilmesi için ana bileşen üzerinden durum yönetimi alt bileşenlere dağıtılır.

## Temel Özellikler
- Profil Bilgileri: Kullanıcı adı, biyografi, takipçi sayısı, gönderi sayısı gibi temel bilgileri gösterir.
- Gönderi Listesi: Kullanıcının gönderilerini, beğenilen gönderileri ve kaydedilen gönderileri ayrı sekmelerde listeler. Her gönderi, beğenme ve kaydetme durumunu göstermekle kalmaz, aynı zamanda bu durumları değiştirmek için interaktif butonlar içerir.
- İnteraktif Yanıt Modalı (Thread): Gönderilere yanıt vermek için orijinal gönderiyi akış (thread) mantığında gösteren, akıllı telefonlara hizalanmış, açık/koyu temaya tam uyumlu bir yorum modalı sunar.
- Responsive Tasarım: 360px gibi çok dar mobil ekranlar dahil olmak üzere tüm cihaz boyutlarında metin boyutları, avatar ölçekleri ve esnek yapılar optimize edilmiştir.
- Dinamik Tema Desteği: Sistem ayarlarına entegre renk kontrastlarına sahip Açık (Light) ve Koyu (Dark) mod desteği barındırır.
- Sayfalama (Pagination) ve Skeleton Yükleyiciler: Gönderi veri akışı arka planda bir sayfalama (pagination) API'si tarafından yönetilmektedir. Yeni gönderiler yüklenirken kullanıcı deneyimini akıcı tutmak adına arayüzde doğrudan skeleton (iskelet) yükleyiciler gösterilir. (Gerçekçi bir API akışı sunmak için 1500ms'lik bir gecikme simüle edilmiştir).
  
## Kurulum ve Çalıştırma

1. Bağımlılıkları yükleyin:
```bash
npm install
```

2. Geliştirme sunucusunu başlatın:
```bash
npm run dev
```
Platforma erişmek için tarayıcınızdan http://localhost:3000 adresine gidin.

## Testleri Çalıştırma
Projeye Vitest ve React Testing Library entegre edilmiştir. Aşağıdaki komut ile izole edilmiş testleri çalıştırabilirsiniz:

```bash
npm run test
```
veya izleme modunda başlatmak için:
```bash
npx vitest
```