"use client";

import React, { useState, useEffect } from "react";

import "/public/css/obfuscated.min.css";

import "/public/css/apexcharts.css";

import "/public/css/Home.css";



interface Product {

  type: "product";

  id: string;

  image: string;

  name: string;

  category: string;

  price: number;

  oldPrice: number | null;

  rating: number;

  reviewCount: number;

  trending: boolean;

}



interface Promo {

  type: "promo";

  image: string;

  priceLabel: string;

  title: string;

  description: string;

  link: string;

}



type Asset = Product | Promo;



const assetsData: Asset[] = [

  {

    type: "promo",

    image: "https://images.unsplash.com/photo-1603218190297-df1c6af07965?q=80&w=560&auto=format&fit=crop",

    priceLabel: "$99",

    title: "Mahabis Classic",

    description: "Shop now",

    link: "#"

  },

  {

    type: "product",

    id: "prod_1",

    image: "https://images.unsplash.com/photo-1708443683202-a5be0ced5b8b?q=80&w=560&h=780&auto=format&fit=crop",

    name: "Slim Lyocell Trousers",

    category: "Men's Trousers",

    price: 50,

    oldPrice: null,

    rating: 4.0,

    reviewCount: 1,

    trending: false

  },

  {

    type: "product",

    id: "prod_2",

    image: "https://images.unsplash.com/photo-1708443683334-1e41c52f33ac?q=80&w=560&h=780&auto=format&fit=crop",

    name: "Camo Blend Jacket",

    category: "Men's Jackets",

    price: 40,

    oldPrice: 60,

    rating: 4.5,

    reviewCount: 675,

    trending: true

  },

  {

    type: "product",

    id: "prod_3",

    image: "https://images.unsplash.com/photo-1708443683198-a2b77a54c36e?q=80&w=560&h=780&auto=format&fit=crop",

    name: "Cotton T-Shirt",

    category: "Men's T-Shirts",

    price: 35,

    oldPrice: null,

    rating: 4.2,

    reviewCount: 7,

    trending: true

  },

  {

    type: "product",

    id: "prod_4",

    image: "https://images.unsplash.com/photo-1708443683276-8a3eb30faef2?q=80&w=560&h=780&auto=format&fit=crop",

    name: "Embroidered Hoodie",

    category: "Men's Sweaters",

    price: 69,

    oldPrice: null,

    rating: 4.7,

    reviewCount: 234,

    trending: false

  },

  {

    type: "product",

    id: "prod_5",

    image: "https://images.unsplash.com/photo-1627225793904-a2f900a6e4cf?q=80&w=560&h=780&auto=format&fit=crop",

    name: "Everyday Solid White T-Shirt",

    category: "Men's T-Shirts",

    price: 30,

    oldPrice: null,

    rating: 4.3,

    reviewCount: 130,

    trending: false

  },

  {

    type: "product",

    id: "prod_6",

    image: "https://images.unsplash.com/photo-1627225925683-1da7021732ea?q=80&w=560&h=780&auto=format&fit=crop",

    name: "Everyday Solid Black T-Shirt",

    category: "Men's T-Shirts",

    price: 40,

    oldPrice: 60,

    rating: 4.4,

    reviewCount: 99,

    trending: true

  },

  {

    type: "product",

    id: "prod_7",

    image: "https://images.unsplash.com/photo-1627225924765-552d49cf47ad?q=80&w=560&h=780&auto=format&fit=crop",

    name: "Basic Cotton Relaxed T-Shirt",

    category: "Men's T-Shirts",

    price: 39,

    oldPrice: null,

    rating: 4.0,

    reviewCount: 50,

    trending: false

  },

  {

    type: "product",

    id: "prod_8",

    image: "https://images.unsplash.com/photo-1627225925129-daf115268cda?q=80&w=560&h=780&auto=format&fit=crop",

    name: "Basic Cotton Relaxed T-Shirt",

    category: "Men's T-Shirts",

    price: 89,

    oldPrice: null,

    rating: 3.9,

    reviewCount: 0,

    trending: true

  },

  {

    type: "product",

    id: "prod_9",

    image: "https://images.unsplash.com/photo-1644483878398-b57d19f84ff8?q=80&w=560&h=780&auto=format&fit=crop",

    name: "Bowling Collar Cotton Shirt",

    category: "Men's Shirts",

    price: 125,

    oldPrice: null,

    rating: 4.9,

    reviewCount: 568,

    trending: true

  },

  {

    type: "product",

    id: "prod_10",

    image: "https://images.unsplash.com/photo-1650179506056-c779b68f8080?q=80&w=560&h=780&auto=format&fit=crop",

    name: "Flag Logo Crewneck Sweater",

    category: "Men's Sweaters",

    price: 190,

    oldPrice: null,

    rating: 4.2,

    reviewCount: 25,

    trending: false

  },

  {

    type: "promo",

    image: "https://images.unsplash.com/photo-1708443683295-5b9b4a125687?q=80&w=560&auto=format&fit=crop",

    priceLabel: "From $60",

    title: "Denims for Days",

    description: "Shop now",

    link: "#"

  }

];



const Home: React.FC = () => {

  const [favorites, setFavorites] = useState<Set<string>>(new Set());

  const [toastMessage, setToastMessage] = useState<string | null>(null);



  // Load favorites from localStorage

  useEffect(() => {

    const stored = localStorage.getItem("stylehub_favorites");

    if (stored) {

      try {

        const arr = JSON.parse(stored);

        setFavorites(new Set(arr));

      } catch (e) {}

    }

  }, []);



  // Save favorites to localStorage

  useEffect(() => {

    localStorage.setItem("stylehub_favorites", JSON.stringify([...favorites]));

  }, [favorites]);



  // Dark mode handling

  useEffect(() => {

    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark" || (!savedTheme && prefersDark)) {

      document.body.classList.add("dark");

    } else {

      document.body.classList.remove("dark");

    }



    const toggleBtn = document.getElementById("darkModeToggle");

    if (toggleBtn) {

      const handler = () => {

        document.body.classList.toggle("dark");

        const isDark = document.body.classList.contains("dark");

        localStorage.setItem("theme", isDark ? "dark" : "light");

      };

      toggleBtn.addEventListener("click", handler);

      return () => toggleBtn.removeEventListener("click", handler);

    }

  }, []);



  const toggleFavorite = (productId: string, event: React.MouseEvent) => {

    event.stopPropagation();

    setFavorites((prev) => {

      const newSet = new Set(prev);

      if (newSet.has(productId)) {

        newSet.delete(productId);

        setToastMessage("â™¡ Removed from favorites");

      } else {

        newSet.add(productId);

        setToastMessage("â¤ï¸ Added to favorites");

      }

      return newSet;

    });

    setTimeout(() => setToastMessage(null), 1500);

  };



  const renderStars = (rating: number, reviewCount: number) => {

    const fullStars = Math.floor(rating);

    const hasHalf = rating - fullStars >= 0.5;

    let starsHtml = [];

    for (let i = 0; i < fullStars; i++) {

      starsHtml.push(

        <svg key={`full-${i}`} viewBox="0 0 24 24" width="14" height="14" fill="currentColor">

          <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />

        </svg>

      );

    }

    if (hasHalf) {

      starsHtml.push(

        <svg key="half" viewBox="0 0 24 24" width="14" height="14" fill="currentColor">

          <path d="M12 15.4V6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z" />

        </svg>

      );

    }

    const emptyStars = 5 - Math.ceil(rating);

    for (let i = 0; i < emptyStars; i++) {

      starsHtml.push(

        <svg key={`empty-${i}`} className="empty" viewBox="0 0 24 24" width="14" height="14" fill="currentColor">

          <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />

        </svg>

      );

    }

    return (

      <div className="rating">

        <div className="stars">{starsHtml}</div>

        <span className="rating-count">({reviewCount})</span>

      </div>

    );

  };



  const handleProductClick = (product: Product) => {

    alert(`âœ¨ Quick view: ${product.name}\nPrice: $${product.price}\nCategory: ${product.category}`);

  };



  const handlePromoClick = (promo: Promo) => {

    alert(`ðŸ”¥ Special: ${promo.title} â€” ${promo.priceLabel} offer!`);

  };



  return (

    <>

      <div className="shop-header">

        <div className="logo-area">

          <h1>âš¡ StyleHub</h1>

          <p style={{ fontSize: "0.7rem", color: "#6c757d" }}>essential assets â€” curated collection</p>

        </div>

        <button className="theme-toggle" id="darkModeToggle" aria-label="Dark mode">

          ðŸŒ“ Dark / Light

        </button>

      </div>



      <div className="assets-grid">

        {assetsData.map((asset, index) => {

          if (asset.type === "product") {

            const product = asset as Product;

            const isFavorited = favorites.has(product.id);

            return (

              <div

                key={product.id}

                className="product-card"

                style={{ cursor: "pointer" }}

                onClick={() => handleProductClick(product)}

              >

                <div className="card-media">

                  <img src={product.image} alt={product.name} loading="lazy" />

                  {product.trending && <div className="trend-badge">ðŸ”¥ Trending</div>}

                  <button

                    className={`fav-btn ${isFavorited ? "active" : ""}`}

                    aria-label="Add to favorites"

                    onClick={(e) => toggleFavorite(product.id, e)}

                  >

                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">

                      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />

                    </svg>

                  </button>

                </div>

                <div className="card-info">

                  <span className="product-title">{product.name}</span>

                  <span className="product-category">{product.category}</span>

                  <div className="price-row">

                    <span className="current-price">${product.price}</span>

                    {product.oldPrice && <span className="old-price">${product.oldPrice}</span>}

                  </div>

                  {renderStars(product.rating, product.reviewCount)}

                </div>

              </div>

            );

          } else {

            const promo = asset as Promo;

            return (

              <a

                key={`promo-${index}`}

                href={promo.link}

                className="promo-card"

                style={{ display: "block", position: "relative", borderRadius: "1.25rem", overflow: "hidden", transition: "transform 0.2s", backgroundColor: "#f1f5f9", cursor: "pointer" }}

                onClick={(e) => {

                  e.preventDefault();

                  handlePromoClick(promo);

                }}

              >

                <img src={promo.image} alt={promo.title} style={{ width: "100%", aspectRatio: "4 / 5", objectFit: "cover" }} loading="lazy" />

                <div className="promo-overlay">

                  <span className="promo-price">{promo.priceLabel}</span>

                  <div className="promo-title">{promo.title}</div>

                  <span className="promo-cta">{promo.description} â†’</span>

                </div>

              </a>

            );

          }

        })}

      </div>



      <div className="footer-attribution">

        âœ¨ modern assets gallery â€¢ interactive favorites â€¢ dark mode ready

      </div>



      {toastMessage && (

        <div className="toast-message">

          {toastMessage}

        </div>

      )}

    </>

  );

};



export default Home;

