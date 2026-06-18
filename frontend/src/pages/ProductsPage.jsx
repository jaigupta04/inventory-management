import { Plus, Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";

import { AddProductModal } from "../components/products/AddProductModal.jsx";
import { ProductTable } from "../components/products/ProductTable.jsx";
import { UpdateStockModal } from "../components/products/UpdateStockModal.jsx";
import { Button } from "../components/ui/Button.jsx";
import { EmptyState } from "../components/ui/EmptyState.jsx";
import { Loader } from "../components/ui/Loader.jsx";
import { useAuth } from "../contexts/AuthContext.jsx";
import { inventoryService } from "../services/inventoryService.js";
import { extractApiErrorMessage } from "../utils/api.js";

export function ProductsPage() {
  const { user } = useAuth();
  const isAdmin = user?.role === "ADMIN";
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [addModalOpen, setAddModalOpen] = useState(false);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const response = await inventoryService.getProducts();
      setProducts(response.data);
    } catch (error) {
      toast.error(extractApiErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    if (!query) {
      return products;
    }

    return products.filter((product) =>
      [product.name, product.sku, product.category].some((value) =>
        value.toLowerCase().includes(query),
      ),
    );
  }, [products, searchTerm]);

  if (loading) {
    return <Loader label="Loading products..." />;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-5xl font-bold tracking-tight">Inventory</h1>
          <p className="mt-2 text-lg text-slate-500">
            Browse products, monitor stock levels, and inspect transaction history.
          </p>
        </div>
        {isAdmin ? (
          <Button onClick={() => setAddModalOpen(true)}>
            <Plus size={18} />
            Add Product
          </Button>
        ) : null}
      </div>

      <div className="flex items-center gap-3 rounded-[24px] border border-slate-200 bg-white px-5 py-4 shadow-sm">
        <Search size={18} className="text-slate-400" />
        <input
          className="w-full border-none bg-transparent text-base outline-none placeholder:text-slate-400"
          placeholder="Search by name, SKU, or category..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />
      </div>

      {filteredProducts.length ? (
        <ProductTable
          products={filteredProducts}
          isAdmin={isAdmin}
          onUpdateStock={(product) => setSelectedProduct(product)}
        />
      ) : (
        <EmptyState
          title="No matching products"
          description="Try a different search or create your first product to populate the inventory list."
        />
      )}

      <AddProductModal
        open={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        onCreated={loadProducts}
      />
      <UpdateStockModal
        open={Boolean(selectedProduct)}
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onUpdated={loadProducts}
      />
    </div>
  );
}
