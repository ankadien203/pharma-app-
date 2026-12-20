export interface Category {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export const categories: Category[] = [
  {
    id: 'quan-ly-khoa-duoc',
    name: 'Quản lý khoa Dược',
    description: 'Chức năng, nhiệm vụ và tổ chức khoa Dược',
    icon: '🏥',
  },
  {
    id: 'lap-ke-hoach',
    name: 'Lập kế hoạch',
    description: 'Lập kế hoạch và dự trù thuốc',
    icon: '📋',
  },
  {
    id: 'cung-ung-thuoc',
    name: 'Cung ứng thuốc',
    description: 'Lựa chọn, mua sắm và cung ứng thuốc',
    icon: '💊',
  },
  {
    id: 'quan-ly-ton-kho',
    name: 'Quản lý tồn kho',
    description: 'Nhập, xuất, tồn và bảo quản thuốc',
    icon: '📦',
  },
  {
    id: 'duoc-lam-sang',
    name: 'Dược lâm sàng',
    description: 'Sử dụng thuốc an toàn, hợp lý',
    icon: '🩺',
  },
];
