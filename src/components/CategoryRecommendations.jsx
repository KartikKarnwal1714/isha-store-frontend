import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/client";

const departments = {
  "Mens-Cosmetics": "Men's Personal Care",
  "Womens-Cosmetics": "Women's Personal Care",
  "Kids-Cosmetics": "Kids' Personal Care",
  Jewellery: "Jewellery",
};

function ProductRow({ products, heading }) {
  if (!products.length) return null;
  const care = products.find(item => item.category !== "Jewellery");
  const jewellery = products.some(item => item.category === "Jewellery");
  const title = [departments[care?.category], jewellery && "Jewellery"].filter(Boolean).join(" & ");
  return (
    <section className="mx-auto max-w-[1440px] px-4 pb-12 sm:px-8 sm:pb-16">
      <div className="border-t border-[#e4e1da] pt-9 sm:pt-12">
        <h2 className="font-serif text-3xl font-normal text-[#30362c] sm:text-4xl">
          {heading || title || "Pairs well with"}
        </h2>
        <div className="mt-7 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-4">
          {products.map(item => {
            const image = item.colors?.[0]?.images?.[0] || item.images?.[0]?.url || item.images?.[0] || item.image;
            const price = Number(item.minimumPrice || item.price || 0);
            const original = Number(item.minimumOriginalPrice || item.originalPrice || 0);
            return (
              <Link key={item._id} to={`/product/${item._id}`} className="group block min-w-0">
                <div className="aspect-[4/5] overflow-hidden bg-[#f1efe9]">
                  {image && <img src={image} alt={item.name} loading="lazy" decoding="async"
                    className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105" />}
                </div>
                <p className="mt-4 text-[10px] uppercase tracking-[1.5px] text-[#856047]">
                  {departments[item.category] || item.category}
                </p>
                <h3 className="mt-1 line-clamp-2 text-sm font-medium text-[#30362c] group-hover:text-[#a66b4f]">
                  {item.name}
                </h3>
                <p className="mt-1 truncate text-xs text-[#77766f]">{item.brand}</p>
                <div className="mt-2 flex flex-wrap items-baseline gap-2 text-sm">
                  <span className="font-semibold">₹{price.toLocaleString("en-IN")}</span>
                  {original > price && <del className="text-xs text-[#88877f]">₹{original.toLocaleString("en-IN")}</del>}
                  {item.totalReviews > 0 && (
                    <span className="text-xs text-[#77766f]">★ {Number(item.averageRating || 0).toFixed(1)} ({item.totalReviews})</span>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// This block exists only below product results or a product detail page.
// Wait until it approaches the viewport so the primary collection loads first.
export default function CategoryRecommendations({ category, subCategory, productId }) {
  const marker = useRef(null);
  const [items, setItems] = useState([]);
  const [together, setTogether] = useState([]);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    const query = { view: "cards", limit: 8 };
    const load = () => {
      const path = productId ? `/products/${productId}/recommendations` : "/products/recommendations/category";
      const params = productId ? query : { ...query, category, subCategory };
      api.get(path, { params, signal })
        .then(({ data }) => {
          if (!signal.aborted) setItems(data.recommendations || []);
        }).catch(() => { /* Optional suggestions must never interrupt shopping. */ });

      if (productId) {
        api.get(`/products/${productId}/frequently-bought`, {
          params: { ...query, ordersOnly: 1 }, signal,
        }).then(({ data }) => {
          if (!signal.aborted && data.basedOnOrders) setTogether(data.products || []);
        }).catch(() => { /* A product can be purchased without order history. */ });
      }
    };
    let observer;
    if (typeof IntersectionObserver === "undefined") {
      load();
    } else {
      observer = new IntersectionObserver(entries => {
        if (!signal.aborted && entries.some(entry => entry.isIntersecting)) {
          observer.disconnect();
          load();
        }
      }, { rootMargin: "3000px 0px 600px 0px" });
      observer.observe(marker.current);
    }
    return () => {
      controller.abort();
      observer?.disconnect();
    };
  }, [category, subCategory, productId]);

  const seen = new Set(items.map(item => item._id));
  const otherPurchases = together.filter(item => !seen.has(item._id));
  return (
    <>
      <div ref={marker} aria-hidden="true" className="h-px" />
      <ProductRow products={items} />
      <ProductRow products={otherPurchases} heading="Customers Also Bought" />
    </>
  );
}
