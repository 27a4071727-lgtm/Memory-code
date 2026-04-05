export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  category: 'Necklace' | 'Bracelet' | 'Ring' | 'Keychain';
  image: string;
  emotionalHeadline: string;
}

export interface CartItem extends Product {
  quantity: number;
  audioUrl?: string;
  audioName?: string;
}

export interface Memory {
  code: string;
  audioUrl: string;
  sender: string;
  receiver: string;
  message?: string;
  createdAt: string;
}
