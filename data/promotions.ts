import type { Promotion } from '../types';

// Promotion offers mapped by homestay id (kept separate from starter data/homestays.ts)
export const PROMOTIONS: Promotion[] = [
  {
    homestayId: 'h1',
    code: 'SV10',
    percent: 10,
    title: 'Giảm 10% cho sinh viên đặt phòng qua ứng dụng',
  },
  {
    homestayId: 'h2',
    code: 'XOAI15',
    percent: 15,
    title: 'Ưu đãi đặt sớm giảm 15% giá phòng/đêm',
  },
  {
    homestayId: 'h3',
    code: 'HOA10',
    percent: 10,
    title: 'Giảm 10% dịp cuối tuần tại làng hoa Sa Đéc',
  },
  {
    homestayId: 'h5',
    code: 'NHOM20',
    percent: 20,
    title: 'Ưu đãi nhóm bạn giảm 20% giá phòng/đêm',
  },
];

export function getPromotionByHomestayId(homestayId: string): Promotion | undefined {
  return PROMOTIONS.find((p) => p.homestayId === homestayId);
}

export function getDiscountAmount(price: number, promotion?: Promotion): number {
  if (!promotion) return 0;
  return Math.round((price * promotion.percent) / 100);
}
