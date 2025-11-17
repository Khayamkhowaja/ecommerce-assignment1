
export interface Product {
  id: number;
  name: string;
  price: number;
  imageUrl: string;
  description: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface MerchantInfo {
  accountName: string;
  apiKey: string;
  secretKey: string;
}
