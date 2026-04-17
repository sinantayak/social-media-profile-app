import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import ProfileHeader from '@/components/ProfileHeader';
import { User, UserStats } from '@/types';

// FollowButon icin mock, çünkü içinde 'use client' ve hook barındırıyor.
// ve ProfileHeader sadece UI kısmını render eden bir bileşen o yüzden statik kalmalı.
vi.mock('@/components/FollowButton', () => ({
  default: ({ userId }: { userId: string }) => <button data-testid="mock-follow-btn">Takip Et {userId}</button>,
}));

describe('ProfileHeader Component', () => {
  const mockUser: User = {
    id: '123',
    username: 'testuser',
    displayName: 'Test User',
    bio: 'Test bio description',
    avatarUrl: 'https://example.com/avatar.jpg',
    isVerified: true,
    createdAt: '2023-01-01T00:00:00.000Z',
  };

  const mockStats: UserStats = {
    followerCount: 1500,
    followingCount: 300,
    postCount: 50,
  };

  it('Kullanıcı bilgilerini doğru render eder', () => {
    render(<ProfileHeader user={mockUser} stats={mockStats} />);
    
    // Display name ve username doğru görünmelidir
    expect(screen.getByText('Test User')).toBeInTheDocument();
    expect(screen.getByText('@testuser')).toBeInTheDocument();
    
    // Bio gozukmeli
    expect(screen.getByText('Test bio description')).toBeInTheDocument();
    
    // Avatar resmi alt text'i doğru olmalıdır
    const image = screen.getByAltText('testuser avatar');
    expect(image).toBeInTheDocument();
  });

  it('Kullanıcı doğrulanmışsa doğrulama rozetini gösterir', () => {
    render(<ProfileHeader user={mockUser} stats={mockStats} />);
    // Onaylanmış ikonu bir SVG/title barındırıyor
    expect(screen.getByTitle('Verified Account')).toBeInTheDocument();
  });

  it('Kullanıcı doğrulanmamışsa doğrulama rozetini göstermez', () => {
    const unverifiedUser = { ...mockUser, isVerified: false };
    render(<ProfileHeader user={unverifiedUser} stats={mockStats} />);
    
    expect(screen.queryByTitle('Verified Account')).not.toBeInTheDocument();
  });
});
