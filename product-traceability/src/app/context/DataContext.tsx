/**
 * Copyright (c) 2026 CÔNG TY TNHH TOLATECH
 * All rights reserved.
 */
import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import {
  products as initialProducts,
  suppliers as initialSuppliers,
  users as initialUsers,
  type Product,
  type Supplier,
  type User,
} from '../data/mockData';

interface DataContextType {
  // Products
  products: Product[];
  addProduct: (product: Omit<Product, 'id' | 'qrCode' | 'supplyChain'>) => void;
  updateProduct: (id: string, product: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  // Suppliers
  suppliers: Supplier[];
  addSupplier: (supplier: Omit<Supplier, 'id'>) => void;
  updateSupplier: (id: string, supplier: Partial<Supplier>) => void;
  deleteSupplier: (id: string) => void;
  // Users
  usersList: User[];
  addUser: (user: Omit<User, 'id'>) => void;
  updateUser: (id: string, user: Partial<User>) => void;
  deleteUser: (id: string) => void;
}

const DataContext = createContext<DataContextType | null>(null);

let productCounter = initialProducts.length + 1;
let supplierCounter = initialSuppliers.length + 1;
let userCounter = initialUsers.length + 1;

export function DataProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [suppliers, setSuppliers] = useState<Supplier[]>(initialSuppliers);
  const [usersList, setUsersList] = useState<User[]>(initialUsers);

  // ===== Products CRUD =====
  const addProduct = useCallback((product: Omit<Product, 'id' | 'qrCode' | 'supplyChain'>) => {
    const id = `PROD${String(productCounter++).padStart(3, '0')}`;
    const newProduct: Product = {
      ...product,
      id,
      qrCode: `QR-${id}-${Date.now()}`,
      supplyChain: [],
    };
    setProducts((prev) => [newProduct, ...prev]);
  }, []);

  const updateProduct = useCallback((id: string, updates: Partial<Product>) => {
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, ...updates } : p)));
  }, []);

  const deleteProduct = useCallback((id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  }, []);

  // ===== Suppliers CRUD =====
  const addSupplier = useCallback((supplier: Omit<Supplier, 'id'>) => {
    const id = `SUP${String(supplierCounter++).padStart(3, '0')}`;
    setSuppliers((prev) => [{ ...supplier, id }, ...prev]);
  }, []);

  const updateSupplier = useCallback((id: string, updates: Partial<Supplier>) => {
    setSuppliers((prev) => prev.map((s) => (s.id === id ? { ...s, ...updates } : s)));
  }, []);

  const deleteSupplier = useCallback((id: string) => {
    setSuppliers((prev) => prev.filter((s) => s.id !== id));
  }, []);

  // ===== Users CRUD =====
  const addUser = useCallback((user: Omit<User, 'id'>) => {
    const id = `USR${String(userCounter++).padStart(3, '0')}`;
    setUsersList((prev) => [{ ...user, id }, ...prev]);
  }, []);

  const updateUser = useCallback((id: string, updates: Partial<User>) => {
    setUsersList((prev) => prev.map((u) => (u.id === id ? { ...u, ...updates } : u)));
  }, []);

  const deleteUser = useCallback((id: string) => {
    setUsersList((prev) => prev.filter((u) => u.id !== id));
  }, []);

  return (
    <DataContext.Provider
      value={{
        products,
        addProduct,
        updateProduct,
        deleteProduct,
        suppliers,
        addSupplier,
        updateSupplier,
        deleteSupplier,
        usersList,
        addUser,
        updateUser,
        deleteUser,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}
