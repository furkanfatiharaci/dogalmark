
"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { useAuth } from "./auth-context";

export interface Address {
  id: string;
  alias: string;
  fullName: string;
  phone: string;
  city: string;
  district: string;
  detail: string;
}

interface AddressContextType {
  addresses: Address[];
  selectedAddressId: string | null;
  addAddress: (address: Omit<Address, "id">) => void;
  removeAddress: (id: string) => void;
  selectAddress: (id: string) => void;
}

const AddressContext = createContext<AddressContextType | undefined>(undefined);

export const AddressProvider = ({ children }: { children: React.ReactNode }) => {
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(null);
  const { user } = useAuth();

  // Load addresses from localStorage when user changes
  useEffect(() => {
    if (user) {
      const saved = localStorage.getItem(`addresses_${user.uid}`);
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          setAddresses(parsed);
          if (parsed.length > 0) setSelectedAddressId(parsed[0].id);
        } catch (e) {
          console.error("Failed to parse addresses", e);
        }
      }
    } else {
      setAddresses([]);
      setSelectedAddressId(null);
    }
  }, [user]);

  // Save addresses to localStorage
  useEffect(() => {
    if (user) {
      localStorage.setItem(`addresses_${user.uid}`, JSON.stringify(addresses));
    }
  }, [addresses, user]);

  const addAddress = (newAddr: Omit<Address, "id">) => {
    const id = Math.random().toString(36).substr(2, 9);
    const addressWithId = { ...newAddr, id };
    setAddresses((prev) => [...prev, addressWithId]);
    if (!selectedAddressId) setSelectedAddressId(id);
  };

  const removeAddress = (id: string) => {
    setAddresses((prev) => prev.filter((a) => a.id !== id));
    if (selectedAddressId === id) setSelectedAddressId(null);
  };

  const selectAddress = (id: string) => setSelectedAddressId(id);

  return (
    <AddressContext.Provider
      value={{
        addresses,
        selectedAddressId,
        addAddress,
        removeAddress,
        selectAddress,
      }}
    >
      {children}
    </AddressContext.Provider>
  );
};

export const useAddress = () => {
  const context = useContext(AddressContext);
  if (!context) throw new Error("useAddress must be used within an AddressProvider");
  return context;
};
