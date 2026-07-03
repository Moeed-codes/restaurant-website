"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { menuItems, menuCategories } from "@/lib/constants";
import { formatPrice, cn } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

const dietaryFilters = ["all", "vegetarian", "vegan", "gluten-free"] as const;

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState<string>("Breakfast");
  const [searchQuery, setSearchQuery] = useState("");
  const [dietaryFilter, setDietaryFilter] = useState<string>("all");
  const [selectedItem, setSelectedItem] = useState<typeof menuItems[0] | null>(null);
  const [cart, setCart] = useState<{ id: string; name: string; price: number; quantity: number }[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  const filtered = useMemo(() => {
    return menuItems.filter((item) => {
      const matchCategory = item.category === activeCategory;
      const matchSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.ingredients.some((i) => i.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchDiet =
        dietaryFilter === "all" || item.dietaryTags.includes(dietaryFilter);
      return matchCategory && (searchQuery === "" || matchSearch) && matchDiet;
    });
  }, [activeCategory, searchQuery, dietaryFilter]);

  const addToCart = (item: typeof menuItems[0]) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.id === item.id);
      if (existing) {
        return prev.map((c) =>
          c.id === item.id ? { ...c, quantity: c.quantity + 1 } : c
        );
      }
      return [...prev, { id: item.id, name: item.name, price: item.price, quantity: 1 }];
    });
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="pt-20 min-h-screen">
      {/* Hero */}
      <div className="relative py-16 md:py-24 overflow-hidden gradient-brand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-display font-bold text-white"
          >
            Our <span className="text-gradient-gold">Menu</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-white/60 mt-4 text-lg max-w-2xl mx-auto"
          >
            A carefully curated selection of dishes crafted with passion and the finest ingredients
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search & Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-foreground/30" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search dishes, ingredients..."
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-white dark:bg-navy-800/50 border border-gray-200 dark:border-navy-700 text-sm text-foreground placeholder:text-foreground/30 focus:outline-none focus:ring-2 focus:ring-electric-500/30"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {dietaryFilters.map((f) => (
              <button
                key={f}
                onClick={() => setDietaryFilter(f)}
                className={cn(
                  "px-4 py-2 rounded-xl text-xs font-medium transition-all",
                  dietaryFilter === f
                    ? "bg-electric-500 text-white"
                    : "bg-white dark:bg-navy-800/50 border border-gray-200 dark:border-navy-700 text-foreground/60 hover:text-foreground"
                )}
              >
                {f === "all" ? "All" : f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCartOpen(!cartOpen)}
            className="relative"
          >
            <span>Cart ({cartCount})</span>
          </Button>
        </div>

        {/* Category Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-4 mb-8 scrollbar-hide sticky top-20 z-10 bg-background py-2">
          {menuCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-5 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all duration-200",
                activeCategory === cat
                  ? "gradient-accent text-white shadow-lg shadow-electric-500/20"
                  : "glass-light dark:glass text-foreground/60 hover:text-foreground border border-gray-200 dark:border-white/5"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => setSelectedItem(item)}
                className="group cursor-pointer bg-white dark:bg-navy-800/30 rounded-2xl overflow-hidden border border-gray-200 dark:border-navy-700/50 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
              >
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                  {item.isSpecial && (
                    <div className="absolute top-3 left-3">
                      <Badge variant="gold">Special</Badge>
                    </div>
                  )}
                  <div className="absolute bottom-3 right-3">
                    <span className="text-white font-bold text-lg drop-shadow-lg">
                      {formatPrice(item.price)}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-semibold text-foreground group-hover:text-electric-400 transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-sm text-foreground/50 mt-1 line-clamp-2">{item.description}</p>
                  <div className="flex items-center gap-3 mt-3 text-xs text-foreground/40">
                    <span>{item.calories} cal</span>
                    <div className="flex gap-0.5">
                      {Array.from({ length: 3 }).map((_, j) => (
                        <span key={j} className={j < item.spiceLevel ? "text-red-400" : "opacity-10"}>🌶️</span>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {item.dietaryTags.map((tag) => (
                      <Badge key={tag} variant="green">{tag}</Badge>
                    ))}
                    {item.allergens.slice(0, 2).map((a) => (
                      <Badge key={a} variant="default" className="text-[10px]">{a}</Badge>
                    ))}
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      addToCart(item);
                    }}
                    className="mt-4 w-full py-2.5 rounded-xl text-sm font-medium bg-gradient-to-r from-electric-500 to-purple-accent text-white hover:shadow-lg hover:shadow-electric-500/20 transition-all active:scale-[0.98]"
                  >
                    Add to Cart
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <p className="text-foreground/40 text-lg">No dishes found matching your criteria.</p>
          </div>
        )}
      </div>

      {/* Item Detail Modal */}
      <AnimatePresence>
        {selectedItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={() => setSelectedItem(null)}>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full bg-white dark:bg-navy-800 rounded-2xl overflow-hidden shadow-2xl"
            >
              <div className="aspect-[16/9] relative">
                <img src={selectedItem.image} alt={selectedItem.name} className="w-full h-full object-cover" />
                <button
                  onClick={() => setSelectedItem(null)}
                  className="absolute top-4 right-4 p-2 rounded-xl bg-black/30 text-white hover:bg-black/50 transition-colors"
                >
                  <X size={18} />
                </button>
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h2 className="text-2xl font-bold text-foreground">{selectedItem.name}</h2>
                    <p className="text-foreground/50 mt-1">{selectedItem.description}</p>
                  </div>
                  <span className="text-2xl font-bold text-gradient">{formatPrice(selectedItem.price)}</span>
                </div>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <p className="text-sm text-foreground/40 mb-1">Ingredients</p>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedItem.ingredients.map((ing) => (
                        <Badge key={ing} variant="default">{ing}</Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-foreground/40 mb-1">Allergens</p>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedItem.allergens.map((a) => (
                        <Badge key={a} variant="red">{a}</Badge>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-sm text-foreground/50 mb-4">
                  <span>🔥 Spice Level: {"🌶️".repeat(selectedItem.spiceLevel) || "None"}</span>
                  <span>📊 {selectedItem.calories} calories</span>
                </div>
                <Button
                  className="w-full"
                  onClick={() => {
                    addToCart(selectedItem);
                    setSelectedItem(null);
                  }}
                >
                  Add to Cart - {formatPrice(selectedItem.price)}
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Cart Drawer */}
      <AnimatePresence>
        {cartOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCartOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="fixed right-0 top-0 h-full w-full max-w-md bg-white dark:bg-navy-800 shadow-2xl z-50"
            >
              <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-navy-700">
                <h2 className="text-lg font-semibold text-foreground">Your Cart ({cartCount})</h2>
                <button onClick={() => setCartOpen(false)} className="p-2 rounded-xl hover:bg-foreground/5 text-foreground/50">
                  <X size={18} />
                </button>
              </div>
              <div className="p-6 flex-1 overflow-y-auto max-h-[calc(100vh-200px)]">
                {cart.length === 0 ? (
                  <p className="text-center text-foreground/40 py-12">Your cart is empty</p>
                ) : (
                  <div className="space-y-4">
                    {cart.map((item) => (
                      <div key={item.id} className="flex items-center justify-between py-3 border-b border-gray-100 dark:border-navy-700/50">
                        <div>
                          <p className="text-sm font-medium text-foreground">{item.name}</p>
                          <p className="text-xs text-foreground/40">Qty: {item.quantity}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-sm font-medium">{formatPrice(item.price * item.quantity)}</span>
                          <button
                            onClick={() => setCart((prev) => prev.filter((c) => c.id !== item.id))}
                            className="text-xs text-red-400 hover:text-red-300"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              {cart.length > 0 && (
                <div className="p-6 border-t border-gray-200 dark:border-navy-700">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-lg font-semibold text-foreground">Total</span>
                    <span className="text-xl font-bold text-gradient">{formatPrice(cartTotal)}</span>
                  </div>
                  <Button className="w-full">Proceed to Checkout</Button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
