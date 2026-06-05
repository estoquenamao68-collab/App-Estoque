import AsyncStorage from "@react-native-async-storage/async-storage";
import React, {
    createContext,
    ReactNode,
    useContext,
    useEffect,
    useState,
} from "react";

export interface Product {
  id: string;
  name: string;
  code?: string;
  price: number;
  quantity: number;
  imageUri?: string;
  createdAt: Date;
}

interface ProductContextType {
  products: Product[];
  entriesCount: number;
  exitsCount: number;
  addProduct: (product: Omit<Product, "id" | "createdAt">) => Promise<void>;
  updateProduct: (id: string, product: Partial<Product>) => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;
  registerMovement: (
    productName: string,
    amount: number,
    type: "entrada" | "saida",
  ) => Promise<boolean>;
  loading: boolean;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export const useProducts = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error("useProducts must be used within a ProductProvider");
  }
  return context;
};

interface ProductProviderProps {
  children: ReactNode;
}

export const ProductProvider: React.FC<ProductProviderProps> = ({
  children,
}) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [entriesCount, setEntriesCount] = useState(0);
  const [exitsCount, setExitsCount] = useState(0);
  const [loading, setLoading] = useState(true);

  const PRODUCTS_STORAGE_KEY = "@products";

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const storedData = await AsyncStorage.getItem(PRODUCTS_STORAGE_KEY);
      if (storedData) {
        const parsed = JSON.parse(storedData);
        const parsedProducts = (parsed.products ?? []).map((product: any) => ({
          ...product,
          createdAt: new Date(product.createdAt),
        }));
        setProducts(parsedProducts);
        setEntriesCount(parsed.entriesCount ?? 0);
        setExitsCount(parsed.exitsCount ?? 0);
      }
    } catch (error) {
      console.error("Error loading products:", error);
      setProducts([]);
      setEntriesCount(0);
      setExitsCount(0);
    } finally {
      setLoading(false);
    }
  };

  const saveProducts = async (
    productsToSave: Product[],
    nextEntriesCount = entriesCount,
    nextExitsCount = exitsCount,
  ) => {
    try {
      const serializedProducts = JSON.stringify({
        products: productsToSave,
        entriesCount: nextEntriesCount,
        exitsCount: nextExitsCount,
      });
      await AsyncStorage.setItem(PRODUCTS_STORAGE_KEY, serializedProducts);
    } catch (error) {
      console.error("Error saving products:", error);
      throw error; // Re-throw to handle in calling functions
    }
  };

  const addProduct = async (productData: Omit<Product, "id" | "createdAt">) => {
    try {
      const newProduct: Product = {
        ...productData,
        id: Date.now().toString(),
        createdAt: new Date(),
      };

      const updatedProducts = [...products, newProduct];
      setProducts(updatedProducts);
      await saveProducts(updatedProducts, entriesCount, exitsCount);
    } catch (error) {
      console.error("Error adding product:", error);
      throw error;
    }
  };

  const updateProduct = async (id: string, productData: Partial<Product>) => {
    try {
      const updatedProducts = products.map((product) =>
        product.id === id ? { ...product, ...productData } : product,
      );
      setProducts(updatedProducts);
      await saveProducts(updatedProducts, entriesCount, exitsCount);
    } catch (error) {
      console.error("Error updating product:", error);
      throw error;
    }
  };

  const deleteProduct = async (id: string) => {
    try {
      const updatedProducts = products.filter((product) => product.id !== id);
      setProducts(updatedProducts);
      await saveProducts(updatedProducts, entriesCount, exitsCount);
    } catch (error) {
      console.error("Error deleting product:", error);
      throw error;
    }
  };

  const registerMovement = async (
    productName: string,
    amount: number,
    type: "entrada" | "saida",
  ) => {
    const normalizedName = productName.trim().toLowerCase();
    const product = products.find(
      (item) => item.name.toLowerCase() === normalizedName,
    );

    if (!product) {
      return false;
    }

    const newQuantity =
      type === "entrada"
        ? product.quantity + amount
        : product.quantity - amount;

    if (newQuantity < 0) {
      return false;
    }

    const updatedProducts = products.map((item) =>
      item.id === product.id ? { ...item, quantity: newQuantity } : item,
    );
    const nextEntriesCount =
      type === "entrada" ? entriesCount + 1 : entriesCount;
    const nextExitsCount = type === "saida" ? exitsCount + 1 : exitsCount;

    setProducts(updatedProducts);
    setEntriesCount(nextEntriesCount);
    setExitsCount(nextExitsCount);
    await saveProducts(updatedProducts, nextEntriesCount, nextExitsCount);
    return true;
  };

  const value: ProductContextType = {
    products,
    entriesCount,
    exitsCount,
    addProduct,
    updateProduct,
    deleteProduct,
    registerMovement,
    loading,
  };

  return (
    <ProductContext.Provider value={value}>{children}</ProductContext.Provider>
  );
};
