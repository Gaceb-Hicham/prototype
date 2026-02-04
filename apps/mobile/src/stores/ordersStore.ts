/**
 * VELORA - Orders Store
 * Order management with Zustand
 */

import { create } from 'zustand';

export type OrderStatus = 'pending' | 'confirmed' | 'preparing' | 'shipped' | 'delivered' | 'cancelled';
export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'refunded';
export type PaymentMethod = 'card' | 'cash_on_delivery' | 'ccp' | 'baridimob';

export interface OrderItem {
    id: string;
    productId: string;
    productName: string;
    productImage: string;
    quantity: number;
    unitPrice: number;
    totalPrice: number;
    selectedSize?: string;
    selectedColor?: string;
}

export interface Order {
    id: string;
    orderNumber: string;
    shopId: string;
    shopName: string;
    items: OrderItem[];
    status: OrderStatus;
    paymentMethod: PaymentMethod;
    paymentStatus: PaymentStatus;
    subtotal: number;
    deliveryFee: number;
    total: number;
    addressId: string;
    deliveryAddress: string;
    notes?: string;
    createdAt: string;
    updatedAt: string;
    estimatedDelivery?: string;
    trackingNumber?: string;
}

interface OrdersState {
    orders: Order[];
    isLoading: boolean;

    // Actions
    addOrder: (order: Omit<Order, 'id' | 'orderNumber' | 'createdAt' | 'updatedAt'>) => Order;
    updateOrderStatus: (orderId: string, status: OrderStatus) => void;
    getOrderById: (orderId: string) => Order | undefined;
    getOrdersByStatus: (status: OrderStatus) => Order[];
    cancelOrder: (orderId: string) => void;
}

const generateOrderNumber = (): string => {
    const date = new Date();
    const year = date.getFullYear().toString().slice(-2);
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    return `VEL-${year}${month}${day}-${random}`;
};

export const useOrdersStore = create<OrdersState>()((set, get) => ({
    orders: [],
    isLoading: false,

    addOrder: (orderData) => {
        const now = new Date().toISOString();
        const newOrder: Order = {
            ...orderData,
            id: `order-${Date.now()}`,
            orderNumber: generateOrderNumber(),
            createdAt: now,
            updatedAt: now,
        };

        set(state => ({
            orders: [newOrder, ...state.orders],
        }));

        return newOrder;
    },

    updateOrderStatus: (orderId, status) => {
        set(state => ({
            orders: state.orders.map(order =>
                order.id === orderId
                    ? { ...order, status, updatedAt: new Date().toISOString() }
                    : order
            ),
        }));
    },

    getOrderById: (orderId) => {
        return get().orders.find(order => order.id === orderId);
    },

    getOrdersByStatus: (status) => {
        return get().orders.filter(order => order.status === status);
    },

    cancelOrder: (orderId) => {
        set(state => ({
            orders: state.orders.map(order =>
                order.id === orderId
                    ? { ...order, status: 'cancelled' as OrderStatus, updatedAt: new Date().toISOString() }
                    : order
            ),
        }));
    },
}));
