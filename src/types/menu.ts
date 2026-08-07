export interface MenuItem {
  id: string;
  name: string;
  price: number;
  desc: string;
  image: string;
  category: string;
  spicy: boolean;
  popular: boolean;
  originalId?: string;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface ReservationFormData {
  name: string;
  phone: string;
  email: string;
  guests: string;
  date: string;
  time: string;
  notes: string;
}

export interface CheckoutFormData {
  name: string;
  email: string;
  phone: string;
  type: 'table' | 'takeaway';
  tableNumber: string;
  cookInstructions: string;
}

export interface OrderRecord {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  orderType: 'table' | 'takeaway';
  tableNumber: string;
  cookInstructions: string;
  items: CartItem[];
  subtotal: number;
  vat: number;
  total: number;
  status: 'pending' | 'preparing' | 'completed';
  createdAt: string;
}
