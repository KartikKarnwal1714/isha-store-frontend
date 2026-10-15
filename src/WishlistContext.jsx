import { createContext, useContext, useEffect, useState } from "react";

const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const [wishlistItems, setWishlistItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem("wishlistItems") || "[]"); }
    catch { return []; }
  });

  useEffect(() => {
    try { localStorage.setItem("wishlistItems", JSON.stringify(wishlistItems)); }
    catch (error) { console.error("Could not save wishlist", error); }
  }, [wishlistItems]);

  const addToWishlist = (product) => {
    const exists = wishlistItems.find(
      (item) => item._id === product._id
    );

    if (!exists) {
      setWishlistItems((items) => [...items, product]);
    }
  };

  const removeFromWishlist = (id) => {
    setWishlistItems((items) => items.filter((item) => item._id !== id));
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlistItems,
        addToWishlist,
        removeFromWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => useContext(WishlistContext);