import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import FollowButton from '@/components/FollowButton';
import * as api from '@/lib/api';

// lib/api'yi mockluyoruz
vi.mock('@/lib/api', () => ({
  toggleFollowUser: vi.fn(),
}));

describe('FollowButton Component', () => {
  it('Başlangıçta takip etmiyorsa "Takip Et" butonunu gösterir.', () => {
    render(<FollowButton userId="1" initialFollowing={false} />);
    const button = screen.getByRole('button');
    expect(button).toHaveTextContent('Takip Et');
  });

  it('Başlangıçta takip ediyorsa "Takibi Bırak" butonunu gösterir.', () => {
    render(<FollowButton userId="1" initialFollowing={true} />);
    const button = screen.getByRole('button');
    expect(button).toHaveTextContent('Takibi Bırak');
  });

  it('Tıklandığında optimistic UI ile anında durumu değiştirir ve APIye çağrıda bulunur', async () => {
    const mockToggleFollowUser = vi.mocked(api.toggleFollowUser);
    mockToggleFollowUser.mockResolvedValueOnce({ success: true, isFollowing: true });

    render(<FollowButton userId="1" initialFollowing={false} />);
    const button = screen.getByRole('button');
    
    // Tıklama işlemi
    fireEvent.click(button);

    // Anında UI güncellemesi (Optimistic update)
    expect(button).toHaveTextContent('Takibi Bırak');

    // Bekle, API çağrısı yapılmış mı kontrol et
    await waitFor(() => {
      expect(mockToggleFollowUser).toHaveBeenCalledWith('1');
    });
  });

  it('API hata donerse statei geri alir', async () => {
    const mockToggleFollowUser = vi.mocked(api.toggleFollowUser);
    mockToggleFollowUser.mockRejectedValueOnce(new Error('Network error'));

    render(<FollowButton userId="1" initialFollowing={false} />);
    const button = screen.getByRole('button');
    
    // Tıklama işlemi
    fireEvent.click(button);
    expect(button).toHaveTextContent('Takibi Bırak'); // Optimistic

    // Hata sonrası state'in geri dönmesini bekle
    await waitFor(() => {
      expect(button).toHaveTextContent('Takip Et');
    });
  });
});
