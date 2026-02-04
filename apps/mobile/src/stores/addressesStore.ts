/**
 * VELORA - Addresses Store
 * Manage user addresses with Zustand
 */

import { create } from 'zustand';

export interface Address {
    id: string;
    label: string;
    fullName: string;
    phone: string;
    street: string;
    city: string;
    wilaya: string; // Algerian state/province
    postalCode: string;
    isDefault: boolean;
    createdAt: string;
}

interface AddressesState {
    addresses: Address[];
    defaultAddressId: string | null;

    // Actions
    addAddress: (address: Omit<Address, 'id' | 'createdAt'>) => void;
    updateAddress: (id: string, updates: Partial<Address>) => void;
    deleteAddress: (id: string) => void;
    setDefaultAddress: (id: string) => void;
    getDefaultAddress: () => Address | null;
}

export const useAddressesStore = create<AddressesState>()((set, get) => ({
    addresses: [],
    defaultAddressId: null,

    addAddress: (addressData) => {
        const newAddress: Address = {
            ...addressData,
            id: `addr-${Date.now()}`,
            createdAt: new Date().toISOString(),
        };

        set(state => {
            const addresses = [...state.addresses, newAddress];
            // If first address, make it default
            const defaultAddressId = state.addresses.length === 0
                ? newAddress.id
                : (addressData.isDefault ? newAddress.id : state.defaultAddressId);

            return { addresses, defaultAddressId };
        });
    },

    updateAddress: (id, updates) => {
        set(state => ({
            addresses: state.addresses.map(addr =>
                addr.id === id ? { ...addr, ...updates } : addr
            ),
        }));
    },

    deleteAddress: (id) => {
        set(state => {
            const addresses = state.addresses.filter(addr => addr.id !== id);
            const defaultAddressId = state.defaultAddressId === id
                ? (addresses[0]?.id || null)
                : state.defaultAddressId;
            return { addresses, defaultAddressId };
        });
    },

    setDefaultAddress: (id) => {
        set(state => ({
            defaultAddressId: id,
            addresses: state.addresses.map(addr => ({
                ...addr,
                isDefault: addr.id === id,
            })),
        }));
    },

    getDefaultAddress: () => {
        const { addresses, defaultAddressId } = get();
        return addresses.find(addr => addr.id === defaultAddressId) || null;
    },
}));
