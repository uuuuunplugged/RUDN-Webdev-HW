export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  altText: string;
}

export interface GalleryImage {
  id: number;
  url: string;
  altText: string;
}

export interface ContactInfo {
  title: string;
  address: string;
  phone: string;
}

export interface OrderItem {
  productId: number;
  quantity: number;
  totalPrice: number;
}
