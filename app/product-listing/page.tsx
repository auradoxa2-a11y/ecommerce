"use client";

import React, { useEffect } from "react";

import "/public/css/obfuscated.min.css";

import "/public/css/apexcharts.css";

import "/public/css/ProductListing.css";



const ProductListing: React.FC = () => {

  useEffect(() => {

    // External JS injection

    const scripts = [

      "/public/js/hs-unavailable-color-themes.js",

      "/public/js/nouislider.min.js",

      "/public/js/floating-ui.core.umd.min.js",

      "/public/js/floating-ui.dom.umd.min.js",

      "/public/js/index.js",

      "/public/js/clipboard.min.js",

      "/public/js/hs-copy-clipboard-helper.js",

      "/public/js/app.js",

    ];



    scripts.forEach((src) => {

      const script = document.createElement("script");

      script.src = src;

      script.async = true;

      document.body.appendChild(script);

    });



    // Theme and brand management logic

    const generateVariables = (theme: string = "dashboard", brand: string = "blue") => {

      const styleId = "#hs-brand-variables";

      let style: HTMLStyleElement | null = null;



      if (!document.querySelector(styleId)) {

        const head = document.querySelector("head");

        style = document.createElement("style");

        style.id = "hs-brand-variables";

        head?.append(style);

      } else {

        style = document.querySelector(styleId);

      }



      if (style) {

        style.textContent = `

          :root[data-theme="theme-${theme}"],

          [data-theme="theme-${theme}"] {

            --primary-50:       var(--color-${brand}-50);

            --primary-100:      var(--color-${brand}-100);

            --primary-200:      var(--color-${brand}-200);

            --primary-300:      var(--color-${brand}-300);

            --primary-400:      var(--color-${brand}-400);

            --primary-500:      var(--color-${brand}-500);

            --primary-600:      var(--color-${brand}-600);

            --primary-700:      var(--color-${brand}-700);

            --primary-800:      var(--color-${brand}-800);

            --primary-900:      var(--color-${brand}-900);

            --primary-950:      var(--color-${brand}-950);

          }

        `;

      }

    };



    (function () {

      const unavailableColorThemes = (window as any).HS_UNAVAILABLE_COLOR_THEMES;

      const pathname = window.location.pathname;

      let reducedThemes: string[] = [];

      let defaultTheme = "default";

      let defaultBrand = "blue";

      let defaultFont = "sans";



      const themesDefaults: Record<string, string> = {

        "default": "blue",

        "harvest": "amber",

        "retro": "fuchsia",

        "ocean": "cyan",

        "autumn": "yellow",

        "moon": "gray",

        "bubblegum": "pink",

        "cashmere": "mauve",

        "olive": "avocado",

      };



      for (const [key_i, value_i] of Object.entries(unavailableColorThemes || {})) {

        const { theme, excludes } = value_i as any;



        if (pathname.includes(key_i)) {

          defaultTheme = theme;



          if (Array.isArray(excludes)) {

            reducedThemes = excludes;

            break;

          } else {

            const result: string[] = [];



            if (excludes['*']) result.push(...excludes['*']);



            for (const [key_j, value_j] of Object.entries(excludes)) {

              if (key_j !== '*' && pathname.includes(key_j)) result.push(...(value_j as string[]));

            }



            reducedThemes = result;

            break;

          }

        }

      }



      const colorTheme = localStorage.getItem('hs-clipboard-theme');

      const font = localStorage.getItem('hs-clipboard-font');

      const brand = localStorage.getItem('hs-clipboard-brand');

      const html = document.querySelector('html');

      const accessibleFilePathPatterns = [

        "/templates/",

        "/pro/agency/",

        "/pro/ai-chat/",

        "/pro/analytics/",

        "/pro/calendars/",

        "/pro/chat/",

        "/pro/cms/",

        "/pro/coffee-shop/",

        "/pro/crm/",

        "/pro/dashboard/",

        "/pro/ecommerce/",

        "/pro/files/",

        "/pro/inbox/",

        "/pro/payment/",

        "/pro/personal/",

        "/pro/project/",

        "/pro/shop/",

        "/pro/shop-marketplace/",

        "/pro/smart-home/",

        "/pro/startup/",

        "/pro/video-call/",

        "/pro/workspace/",

      ];

      const currentUrl = window.location.href;

      const isIncludedUrl = accessibleFilePathPatterns.some((pattern) => currentUrl.includes(pattern));



      if (isIncludedUrl) {

        (function () {

          const currentTheme = colorTheme && !reducedThemes.includes(colorTheme) ? colorTheme : defaultTheme;

          const currentBrand = brand || themesDefaults[currentTheme];



          console.log("Current Theme:", currentTheme);

          console.log("Current Brand:", brand, themesDefaults[currentTheme]);



          html?.setAttribute('data-theme', `theme-${currentTheme}`);

          html?.setAttribute('data-brand', currentBrand);



          generateVariables(currentTheme, currentBrand);

        })();



        (function () {

          const currentFont = font ?? defaultFont;

          html?.setAttribute('data-font', currentFont);

        })();

      }

    })();



    (function () {

      const html = document.querySelector('html');

      const isLightOrAuto = localStorage.getItem('hs_theme') === 'light' || (localStorage.getItem('hs_theme') === 'auto' && !window.matchMedia('(prefers-color-scheme: dark)').matches);

      const isDarkOrAuto = localStorage.getItem('hs_theme') === 'dark' || (localStorage.getItem('hs_theme') === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches);



      if (isLightOrAuto && html?.classList.contains('dark')) html.classList.remove('dark');

      else if (isDarkOrAuto && html?.classList.contains('light')) html.classList.remove('light');

      else if (isDarkOrAuto && !html?.classList.contains('dark')) html?.classList.add('dark');

      else if (isLightOrAuto && !html?.classList.contains('light')) html?.classList.add('light');

    })();



    // Range slider initialization

    const rangeElement = document.querySelector('#hs-pass-values-to-html-elements');

    if (rangeElement && (window as any).HSRangeSlider) {

      const rangeInstance = new (window as any).HSRangeSlider(rangeElement);

      const min = document.querySelector('#hs-pass-values-to-html-elements-min-target');

      const max = document.querySelector('#hs-pass-values-to-html-elements-max-target');



      if (rangeInstance?.noUiSlider) {

        rangeInstance.noUiSlider.on('update', (values: string[]) => {

          if (min) min.textContent = rangeInstance.formattedValue[0];

          if (max) max.textContent = rangeInstance.formattedValue[1];

        });

      }

    }



    // Additional event listeners

    window.addEventListener('load', () => {

      (function () {

        const { element } = (window as any).HSOverlay.getInstance('#hs-pro-shnsm', true);

        if (element) {

          element.on('open', () => {

            const carousel = (window as any).HSCarousel.getInstance(`#hs-pro-shnsm [data-hs-carousel]`, true);

            if (carousel) carousel.element.recalculateWidth();

          });

        }

      })();

    });



    (window as any).dataLayer = (window as any).dataLayer || [];

    function gtag(...args: any[]) {

      (window as any).dataLayer.push(args);

    }

    gtag('js', new Date());

    gtag('config', 'G-B73TDMXKF5');

  }, []);



  return (

    <>

        <meta content="text/html; charset=utf-8" http-equiv="Content-Type" />

        <meta content="max-snippet:-1, max-image-preview:large, max-video-preview:-1" name="robots" />

        <link href="https://preline.co/pro/templates.html" rel="canonical" />

        <meta content="width=device-width, initial-scale=1, shrink-to-fit=no" name="viewport" />

        <meta content="Engaging shopping experiences with advanced product filters, detailed descriptions, easy checkout, and full account management." name="description" />

        <meta content="@preline" name="twitter:site" />

        <meta content="@preline" name="twitter:creator" />

        <meta content="summary_large_image" name="twitter:card" />

        <meta content="Listing: Grid | Preline Pro" name="twitter:title" />

        <meta content="Engaging shopping experiences with advanced product filters, detailed descriptions, easy checkout, and full account management." name="twitter:description" />

        <meta content="https://preline.co/assets/img/og-image.png" name="twitter:image" />

        <meta content="https://preline.co/pro/templates.html" property="og:url" />

        <meta content="en_US" property="og:locale" />

        <meta content="website" property="og:type" />

        <meta content="Preline" property="og:site_name" />

        <meta content="Listing: Grid | Preline Pro" property="og:title" />

        <meta content="Engaging shopping experiences with advanced product filters, detailed descriptions, easy checkout, and full account management." property="og:description" />

        <meta content="https://preline.co/assets/img/og-image.png" property="og:image" />

        <title>Listing: Grid | Preline Pro</title>

        <link href="https://preline.co/favicon.ico" rel="shortcut icon" />

        <link href="/public/css/css2" rel="stylesheet" />

        <link href="/public/css/obfuscated.min.css" rel="stylesheet" />

        <script src="/public/js/hs-unavailable-color-themes.js" />

        <link href="/public/css/apexcharts.css" rel="stylesheet" />

        {/* Alert */}

        <div className="rm4xc sypgj plrzm w076t oy2em dark:via-purple-800/20">

          <div className="dvh79 w-full max-w-[85rem] cti9j gwqpr c4mnv mx-auto">

            <div className="relative w-full b70oy mx-auto init" data-hs-carousel='{"loadingClasses": "opacity-0","isAutoPlay": true}'>

              <div className="hs-carousel relative overflow-hidden w-full s9vr0">

                <div className="hs-carousel-body absolute bq7k1 o6jzh i1rbz flex flex-nowrap w47j1 wccsv">

                  <div className="hs-carousel-slide">

                    <p className="at2zb m859b knnc2 x0inr dark:text-foreground-inverse">Up to 30% off saleÂ on selected items</p>

                  </div>

                  <div className="hs-carousel-slide active">

                    <p className="at2zb m859b knnc2 x0inr dark:text-foreground-inverse">Extra 40% Off $100+ | 20% Off $80+</p>

                  </div>

                  <div className="hs-carousel-slide">

                    <p className="at2zb m859b knnc2 x0inr dark:text-foreground-inverse">Up to 70% Off Summer Sale</p>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

        {/* End Alert */}



        <main id="content">

          <div className="szi1h u3wpp w-full max-w-[85rem] cti9j gwqpr c4mnv mx-auto">

            {/* Header */}

            <div className="xsmwa">

              <h1 className="at2zb taweu c4t4j">Men's Clothing</h1>

            </div>

            {/* End Header */}



            <div className="njjrs">

              {/* Grid */}

              <div className="flex flex-wrap g26qa ocxlb">

                {/* Category Card */}

                <a className="i0yn8 group flex items-center nj29a s6i1l mak94 x3ljb ymevt focus:outline-hidden sqat8" href="/product-listing#">

                  <img alt="Product Image" className="y6rh0 uev8b fy2yn nj29a" src="./public/images/photo-1718252540617-6ecda2b56b57" />

                  <div className="t6ue9 dg39k b3k2r ns7yz">

                    <span className="text-[13px] at2zb k0ser group-hover:text-primary-hover group-focus:text-primary-focus">Jeans (21)</span>

                  </div>

                </a>

                {/* End Category Card */}

                {/* Category Card */}

                <a className="i0yn8 group flex items-center nj29a s6i1l mak94 x3ljb ymevt focus:outline-hidden sqat8" href="/product-listing#">

                  <img alt="Product Image" className="y6rh0 uev8b fy2yn nj29a" src="./public/images/photo-1591047139829-d91aecb6caea" />

                  <div className="t6ue9 dg39k b3k2r ns7yz">

                    <span className="text-[13px] at2zb k0ser group-hover:text-primary-hover group-focus:text-primary-focus">Jackets (15)</span>

                  </div>

                </a>

                {/* End Category Card */}

                {/* Category Card */}

                <a className="i0yn8 group flex items-center nj29a s6i1l mak94 x3ljb ymevt focus:outline-hidden sqat8" href="/product-listing#">

                  <img alt="Product Image" className="y6rh0 uev8b fy2yn nj29a" src="./public/images/photo-1720514496505-d6756368b0b3" />

                  <div className="t6ue9 dg39k b3k2r ns7yz">

                    <span className="text-[13px] at2zb k0ser group-hover:text-primary-hover group-focus:text-primary-focus">Polos (35)</span>

                  </div>

                </a>

                {/* End Category Card */}

                {/* Category Card */}

                <a className="i0yn8 group flex items-center nj29a s6i1l mak94 x3ljb ymevt focus:outline-hidden sqat8" href="/product-listing#">

                  <img alt="Product Image" className="y6rh0 uev8b fy2yn nj29a" src="./public/images/photo-1602810316693-3667c854239a" />

                  <div className="t6ue9 dg39k b3k2r ns7yz">

                    <span className="text-[13px] at2zb k0ser group-hover:text-primary-hover group-focus:text-primary-focus">Shirts (47)</span>

                  </div>

                </a>

                {/* End Category Card */}

                {/* Category Card */}

                <a className="i0yn8 group flex items-center nj29a s6i1l mak94 x3ljb ymevt focus:outline-hidden sqat8" href="/product-listing#">

                  <img alt="Product Image" className="y6rh0 uev8b fy2yn nj29a" src="./public/images/photo-1506629082955-511b1aa562c8" />

                  <div className="t6ue9 dg39k b3k2r ns7yz">

                    <span className="text-[13px] at2zb k0ser group-hover:text-primary-hover group-focus:text-primary-focus">Trousers (30)</span>

                  </div>

                </a>

                {/* End Category Card */}

              </div>

              {/* End Grid */}

            </div>



            {/* Filter Bar */}

            <div className="v60qq flex flex-wrap g86xu items-center oskez">

              <div className="t6ue9">

                {/* Filter Button */}

                <button aria-expanded="false" className="hs-dropdown-toggle flex items-center my9gz m859b rbu8c m4rra c4t4j edpyz a8v2i lpc02 disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden jnkmc" data-hs-overlay="#hs-pro-shflo" type="button">

                  <svg className="y6rh0 xqxx6" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                    <line x1="21" x2="14" y1="4" y2="4" />

                    <line x1="10" x2="3" y1="4" y2="4" />

                    <line x1="21" x2="12" y1="12" y2="12" />

                    <line x1="8" x2="3" y1="12" y2="12" />

                    <line x1="21" x2="16" y1="20" y2="20" />

                    <line x1="12" x2="3" y1="20" y2="20" />

                    <line x1="14" x2="14" y1="2" y2="6" />

                    <line x1="8" x2="8" y1="10" y2="14" />

                    <line x1="16" x2="16" y1="18" y2="22" />

                  </svg>

                  Filter

                </button>

                {/* End Filter Button */}

              </div>

              {/* Filter Group */}

              <div className="flex flex-wrap items-center">

                <span className="ia3as m859b rbu8c c4t4j">140 Items</span>

                <div className="mfc8e veyod ou6wn gffh2" />

                {/* Select */}

                <div className="relative qcd8a inline-flex items-center">

                  <span className="ia3as m859b rbu8c c4t4j">Sort By:</span>

                  <div className="hs-select relative">

                    <select className="hidden" data-hs-select='{"placeholder": "Sort","toggleTag": "\<button type=\"button\" aria-expanded=\"false\"\>\</button\>","toggleClasses": "hs-select-disabled:pointer-events-none hs-select-disabled:opacity-50 relative dg39k u5noc vjpo1 inline-flex y6rh0 lp3ls items-center i220p mak94 ijai8 yymkp f1ztf edpyz a8v2i lpc02 oxpaq focus:outline-hidden jnkmc rjy76 before:absolute before:inset-0 before:z-1","dropdownClasses": "m8htk vbvcb i0yn8 le4bh yj6gw mbl39 mak94 bdwjq ictpa p6d5j","optionClasses": "flex items-center h7z6o abuy9 aimp4 m859b sm:text-[13px] l8tbu o6yko edpyz focus:outline-hidden rpqlg","optionTemplate": "\<div class=\"flex g86xu items-center w-full \"\>\<span data-title\>\</span\>\<span class=\"hidden hs-selected:block \"\>\<svg class=\"y6rh0 xqxx6 c4t4j \" xmlns=\"http:.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"\>\<polyline points=\"20 6 9 17 4 12\"/\>\</svg\>\</span\>\</div\>","extraMarkup": "\<div class=\"absolute ue5ra u7uug cursor-pointer -translate-y-1/2 \"\>\<svg class=\"y6rh0 xqxx6 c4t4j \" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"\>\<path d=\"m6 9 6 6 6-6\"/\>\</svg\>\</div\>"}' style={{ display: "none" }}>

                      <option value="">Choose</option>

                      <option selected>Bestseller</option>

                      <option>Trending</option>

                      <option>Price low to high</option>

                      <option>Price hight to low</option>

                    </select>

                    <button aria-expanded="false" className="hs-select-disabled:pointer-events-none hs-select-disabled:opacity-50 relative dg39k u5noc vjpo1 inline-flex y6rh0 lp3ls items-center i220p mak94 ijai8 yymkp f1ztf edpyz a8v2i lpc02 oxpaq focus:outline-hidden jnkmc rjy76 before:absolute before:inset-0 before:z-1" type="button">

                      <span className="truncate">Bestseller</span>

                    </button>

                    <div aria-orientation="vertical" className="absolute m8htk vbvcb i0yn8 le4bh yj6gw mbl39 mak94 bdwjq ictpa p6d5j hidden" data-hs-select-dropdown="" role="listbox" tabIndex={-1}>

                      <div className="cursor-pointer selected flex items-center h7z6o abuy9 aimp4 m859b sm:text-[13px] l8tbu o6yko edpyz focus:outline-hidden rpqlg" data-id="0" data-title-value="Bestseller" data-value="Bestseller" tabIndex={0}>

                        <div className="flex g86xu items-center w-full">

                          <span data-title="">Bestseller</span>

                          <span className="hidden hs-selected:block">

                            <svg className="y6rh0 xqxx6 c4t4j" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http:.w3.org/2000/svg">

                              <polyline points="20 6 9 17 4 12" />

                            </svg>

                          </span>

                        </div>

                      </div>

                      <div className="cursor-pointer flex items-center h7z6o abuy9 aimp4 m859b sm:text-[13px] l8tbu o6yko edpyz focus:outline-hidden rpqlg" data-id="1" data-title-value="Trending" data-value="Trending" tabIndex={1}>

                        <div className="flex g86xu items-center w-full">

                          <span data-title="">Trending</span>

                          <span className="hidden hs-selected:block">

                            <svg className="y6rh0 xqxx6 c4t4j" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http:.w3.org/2000/svg">

                              <polyline points="20 6 9 17 4 12" />

                            </svg>

                          </span>

                        </div>

                      </div>

                      <div className="cursor-pointer flex items-center h7z6o abuy9 aimp4 m859b sm:text-[13px] l8tbu o6yko edpyz focus:outline-hidden rpqlg" data-id="2" data-title-value="Price low to high" data-value="Price low to high" tabIndex={2}>

                        <div className="flex g86xu items-center w-full">

                          <span data-title="">Price low to high</span>

                          <span className="hidden hs-selected:block">

                            <svg className="y6rh0 xqxx6 c4t4j" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http:.w3.org/2000/svg">

                              <polyline points="20 6 9 17 4 12" />

                            </svg>

                          </span>

                        </div>

                      </div>

                      <div className="cursor-pointer flex items-center h7z6o abuy9 aimp4 m859b sm:text-[13px] l8tbu o6yko edpyz focus:outline-hidden rpqlg" data-id="3" data-title-value="Price hight to low" data-value="Price hight to low" tabIndex={3}>

                        <div className="flex g86xu items-center w-full">

                          <span data-title="">Price hight to low</span>

                          <span className="hidden hs-selected:block">

                            <svg className="y6rh0 xqxx6 c4t4j" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http:.w3.org/2000/svg">

                              <polyline points="20 6 9 17 4 12" />

                            </svg>

                          </span>

                        </div>

                      </div>

                    </div>

                    <div className="absolute ue5ra u7uug cursor-pointer -translate-y-1/2">

                      <svg className="y6rh0 xqxx6 c4t4j" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                        <path d="m6 9 6 6 6-6" />

                      </svg>

                    </div>

                  </div>

                </div>

                {/* End Select */}

              </div>

              {/* End Filter Group */}

            </div>

            {/* End Filter Bar */}



            {/* Grid */}

            <div className="tex4h hfud4 z27bc fgi2s rn6hf h7z6o w0vti">

              {/* Card */}

              <a className="block relative nm4j1 ictpa focus:outline-hidden" href="/product-listing#">

                <img alt="Promo Image" className="e9n2b fy2yn ictpa" src="./public/images/photo-1603218190297-df1c6af07965" />

                <div className="absolute o6jzh mhm76 lulbn o8oua bnzaf rm4xc">

                  <span className="block at2zb z7an8 no74a">$99</span>

                  <span className="block ctc9x dxw73 nhzx2 no74a">Mahabis Classic</span>

                  <p className="liwkv yymkp no74a carpj a8v2i">Shop now</p>

                </div>

              </a>

              {/* End Card */}



              {/* Card */}

              <div className="group relative">

                <div className="relative">

                  <a className="block ictpa focus:outline-hidden" href="/product-detail">

                    <img alt="Product Image" className="ictpa" src="./public/images/photo-1708443683202-a5be0ced5b8b" />

                  </a>

                  {/* Add to Favorites */}

                  <div className="absolute bq7k1 m8htk nnhrf qqy1w wjvr4">

                    <button className="ckw1y flex lp3ls items-center jdzig nj29a m859b s6i1l k0ser disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden" type="button">

                      <svg className="y6rh0 xqxx6" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />

                      </svg>

                      <span className="rfrdb">Add to favorites</span>

                    </button>

                  </div>

                  {/* End Add to Favorites */}

                </div>

                <a className="after:z-1 after:absolute after:inset-0" href="/product-detail" />

                <div className="z3wmw">

                  <span className="block yymkp k80uv c4t4j">Slim Lyocell Trousers</span>

                  <p className="vbvcb yymkp f1ztf">Men's Trousers</p>

                  <p className="liwkv at2zb yymkp c4t4j">$50</p>

                  {/* Review */}

                  <div className="ljp3z flex items-center azl7k">

                    <svg className="y6rh0 qpvtc c4t4j" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                      <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />

                    </svg>

                    <svg className="y6rh0 qpvtc c4t4j" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                      <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />

                    </svg>

                    <svg className="y6rh0 qpvtc c4t4j" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                      <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />

                    </svg>

                    <svg className="y6rh0 qpvtc c4t4j" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                      <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />

                    </svg>

                    <svg className="y6rh0 qpvtc c4t4j" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                      <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />

                    </svg>

                    <span className="duiq5 m859b c4t4j">(1)</span>

                  </div>

                  {/* End Review */}

                </div>

              </div>

              {/* End Card */}



              {/* Card */}

              <div className="group relative">

                <div className="relative">

                  <a className="block ictpa focus:outline-hidden" href="/product-detail">

                    <img alt="Product Image" className="ictpa" src="./public/images/photo-1708443683334-1e41c52f33ac" />

                  </a>

                  {/* Add to Favorites */}

                  <div className="absolute bq7k1 m8htk nnhrf qqy1w wjvr4">

                    <button className="ckw1y flex lp3ls items-center jdzig nj29a m859b s6i1l k0ser disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden" type="button">

                      <svg className="y6rh0 xqxx6" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />

                      </svg>

                      <span className="rfrdb">Add to favorites</span>

                    </button>

                  </div>

                  {/* End Add to Favorites */}

                  {/* Badge Group */}

                  <div className="absolute bq7k1 i1rbz qqy1w b3k2r rlfos">

                    <div className="flex flex-col tuxfz">

                      <p>

                        <span className="dg39k u5noc wjvr4 s6i1l at2zb m859b k0ser nj29a cirj5">ðŸ”¥ Trending</span>

                      </p>

                    </div>

                  </div>

                  {/* End Badge Group */}

                </div>

                <a className="after:z-1 after:absolute after:inset-0" href="/product-detail" />

                <div className="z3wmw">

                  <span className="block yymkp k80uv c4t4j">Camo Blend Jacket</span>

                  <p className="vbvcb yymkp f1ztf">Men's Jackets</p>

                  <p className="liwkv yymkp">

                    <span className="yymkp f1ztf"><s>$60</s></span>

                    <span className="yymkp gwcbr">$40</span>

                  </p>

                  {/* Review */}

                  <div className="ljp3z flex items-center azl7k">

                    <svg className="y6rh0 qpvtc c4t4j" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                      <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />

                    </svg>

                    <svg className="y6rh0 qpvtc c4t4j" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                      <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />

                    </svg>

                    <svg className="y6rh0 qpvtc c4t4j" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                      <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />

                    </svg>

                    <svg className="y6rh0 qpvtc c4t4j" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                      <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />

                    </svg>

                    <svg className="y6rh0 qpvtc c4t4j" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                      <path d="M2.866 14.85c-.078.444.36.791.746.593l4.39-2.256 4.389 2.256c.386.198.824-.149.746-.592l-.83-4.73 3.522-3.356c.33-.314.16-.888-.282-.95l-4.898-.696L8.465.792a.513.513 0 0 0-.927 0L5.354 5.12l-4.898.696c-.441.062-.612.636-.283.95l3.523 3.356-.83 4.73zm4.905-2.767-3.686 1.894.694-3.957a.56.56 0 0 0-.163-.505L1.71 6.745l4.052-.576a.53.53 0 0 0 .393-.288L8 2.223l1.847 3.658a.53.53 0 0 0 .393.288l4.052.575-2.906 2.77a.56.56 0 0 0-.163.506l.694 3.957-3.686-1.894a.5.5 0 0 0-.461 0z" />

                    </svg>

                    <span className="duiq5 m859b c4t4j">(675)</span>

                  </div>

                  {/* End Review */}

                </div>

              </div>

              {/* End Card */}



              {/* Card */}

              <div className="group relative">

                <div className="relative">

                  <a className="block ictpa focus:outline-hidden" href="/product-detail">

                    <img alt="Product Image" className="ictpa" src="./public/images/photo-1708443683198-a2b77a54c36e" />

                  </a>

                  {/* Add to Favorites */}

                  <div className="absolute bq7k1 m8htk nnhrf qqy1w wjvr4">

                    <button className="ckw1y flex lp3ls items-center jdzig nj29a m859b s6i1l k0ser disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden" type="button">

                      <svg className="y6rh0 xqxx6" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />

                      </svg>

                      <span className="rfrdb">Add to favorites</span>

                    </button>

                  </div>

                  {/* End Add to Favorites */}

                  {/* Badge Group */}

                  <div className="absolute bq7k1 i1rbz qqy1w b3k2r rlfos">

                    <div className="flex flex-col tuxfz">

                      <p>

                        <span className="dg39k u5noc wjvr4 s6i1l at2zb m859b k0ser nj29a cirj5">ðŸ”¥ Trending</span>

                      </p>

                    </div>

                  </div>

                  {/* End Badge Group */}

                </div>

                <a className="after:z-1 after:absolute after:inset-0" href="/product-detail" />

                <div className="z3wmw">

                  <span className="block yymkp k80uv c4t4j">Cotton T-Shirt</span>

                  <p className="vbvcb yymkp f1ztf">Men's T-Shirts</p>

                  <p className="liwkv at2zb yymkp c4t4j">$35</p>

                  {/* Review */}

                  <div className="ljp3z flex items-center azl7k">

                    <svg className="y6rh0 qpvtc c4t4j" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                      <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />

                    </svg>

                    <svg className="y6rh0 qpvtc c4t4j" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                      <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />

                    </svg>

                    <svg className="y6rh0 qpvtc c4t4j" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                      <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />

                    </svg>

                    <svg className="y6rh0 qpvtc c4t4j" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                      <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />

                    </svg>

                    <svg className="y6rh0 qpvtc c4t4j" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                      <path d="M5.354 5.119 7.538.792A.52.52 0 0 1 8 .5c.183 0 .366.097.465.292l2.184 4.327 4.898.696A.54.54 0 0 1 16 6.32a.55.55 0 0 1-.17.445l-3.523 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256a.5.5 0 0 1-.146.05c-.342.06-.668-.254-.6-.642l.83-4.73L.173 6.765a.55.55 0 0 1-.172-.403.6.6 0 0 1 .085-.302.51.51 0 0 1 .37-.245zM8 12.027a.5.5 0 0 1 .232.056l3.686 1.894-.694-3.957a.56.56 0 0 1 .162-.505l2.907-2.77-4.052-.576a.53.53 0 0 1-.393-.288L8.001 2.223 8 2.226z" />

                    </svg>

                    <span className="duiq5 m859b c4t4j">(7)</span>

                  </div>

                  {/* End Review */}

                </div>

              </div>

              {/* End Card */}



              {/* Card */}

              <div className="group relative">

                <div className="relative">

                  <a className="block ictpa focus:outline-hidden" href="/product-detail">

                    <img alt="Product Image" className="ictpa" src="./public/images/photo-1708443683276-8a3eb30faef2" />

                  </a>

                  {/* Add to Favorites */}

                  <div className="absolute bq7k1 m8htk nnhrf qqy1w wjvr4">

                    <button className="ckw1y flex lp3ls items-center jdzig nj29a m859b s6i1l k0ser disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden" type="button">

                      <svg className="y6rh0 xqxx6" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />

                      </svg>

                      <span className="rfrdb">Add to favorites</span>

                    </button>

                  </div>

                  {/* End Add to Favorites */}

                </div>

                <a className="after:z-1 after:absolute after:inset-0" href="/product-detail" />

                <div className="z3wmw">

                  <span className="block yymkp k80uv c4t4j">Embroidered Hoodie</span>

                  <p className="vbvcb yymkp f1ztf">Men's Sweaters</p>

                  <p className="liwkv at2zb yymkp c4t4j">$69</p>

                  {/* Review */}

                  <div className="ljp3z flex items-center azl7k">

                    <svg className="y6rh0 qpvtc c4t4j" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                      <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />

                    </svg>

                    <svg className="y6rh0 qpvtc c4t4j" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                      <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />

                    </svg>

                    <svg className="y6rh0 qpvtc c4t4j" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                      <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />

                    </svg>

                    <svg className="y6rh0 qpvtc c4t4j" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                      <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />

                    </svg>

                    <svg className="y6rh0 qpvtc c4t4j" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                      <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />

                    </svg>

                    <span className="duiq5 m859b c4t4j">(234)</span>

                  </div>

                  {/* End Review */}

                </div>

              </div>

              {/* End Card */}



              {/* Card */}

              <div className="group relative">

                <div className="relative">

                  <a className="block ictpa focus:outline-hidden" href="/product-detail">

                    <img alt="Product Image" className="ictpa" src="./public/images/photo-1627225793904-a2f900a6e4cf" />

                  </a>

                  {/* Add to Favorites */}

                  <div className="absolute bq7k1 m8htk nnhrf qqy1w wjvr4">

                    <button className="ckw1y flex lp3ls items-center jdzig nj29a m859b s6i1l k0ser disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden" type="button">

                      <svg className="y6rh0 xqxx6" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />

                      </svg>

                      <span className="rfrdb">Add to favorites</span>

                    </button>

                  </div>

                  {/* End Add to Favorites */}

                </div>

                <a className="after:z-1 after:absolute after:inset-0" href="/product-detail" />

                <div className="z3wmw">

                  <span className="block yymkp k80uv c4t4j">Everyday Solid White T-Shirt</span>

                  <p className="vbvcb yymkp f1ztf">Men's T-Shirts</p>

                  <p className="liwkv at2zb yymkp c4t4j">$30</p>

                  {/* Review */}

                  <div className="ljp3z flex items-center azl7k">

                    <svg className="y6rh0 qpvtc c4t4j" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                      <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />

                    </svg>

                    <svg className="y6rh0 qpvtc c4t4j" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                      <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />

                    </svg>

                    <svg className="y6rh0 qpvtc c4t4j" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                      <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />

                    </svg>

                    <svg className="y6rh0 qpvtc c4t4j" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                      <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />

                    </svg>

                    <svg className="y6rh0 qpvtc c4t4j" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                      <path d="M2.866 14.85c-.078.444.36.791.746.593l4.39-2.256 4.389 2.256c.386.198.824-.149.746-.592l-.83-4.73 3.522-3.356c.33-.314.16-.888-.282-.95l-4.898-.696L8.465.792a.513.513 0 0 0-.927 0L5.354 5.12l-4.898.696c-.441.062-.612.636-.283.95l3.523 3.356-.83 4.73zm4.905-2.767-3.686 1.894.694-3.957a.56.56 0 0 0-.163-.505L1.71 6.745l4.052-.576a.53.53 0 0 0 .393-.288L8 2.223l1.847 3.658a.53.53 0 0 0 .393.288l4.052.575-2.906 2.77a.56.56 0 0 0-.163.506l.694 3.957-3.686-1.894a.5.5 0 0 0-.461 0z" />

                    </svg>

                    <span className="duiq5 m859b c4t4j">(130)</span>

                  </div>

                  {/* End Review */}

                </div>

              </div>

              {/* End Card */}



              {/* Card */}

              <div className="group relative">

                <div className="relative">

                  <a className="block ictpa focus:outline-hidden" href="/product-detail">

                    <img alt="Product Image" className="ictpa" src="./public/images/photo-1627225925683-1da7021732ea(1)" />

                  </a>

                  {/* Add to Favorites */}

                  <div className="absolute bq7k1 m8htk nnhrf qqy1w wjvr4">

                    <button className="ckw1y flex lp3ls items-center jdzig nj29a m859b s6i1l k0ser disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden" type="button">

                      <svg className="y6rh0 xqxx6" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />

                      </svg>

                      <span className="rfrdb">Add to favorites</span>

                    </button>

                  </div>

                  {/* End Add to Favorites */}

                  {/* Badge Group */}

                  <div className="absolute bq7k1 i1rbz qqy1w b3k2r rlfos">

                    <div className="flex flex-col tuxfz">

                      <p>

                        <span className="dg39k u5noc wjvr4 s6i1l at2zb m859b k0ser nj29a cirj5">ðŸ”¥ Trending</span>

                      </p>

                    </div>

                  </div>

                  {/* End Badge Group */}

                </div>

                <a className="after:z-1 after:absolute after:inset-0" href="/product-detail" />

                <div className="z3wmw">

                  <span className="block yymkp k80uv c4t4j">Everyday Solid Black T-Shirt</span>

                  <p className="vbvcb yymkp f1ztf">Men's T-Shirts</p>

                  <p className="liwkv yymkp">

                    <span className="yymkp f1ztf"><s>$60</s></span>

                    <span className="yymkp gwcbr">$40</span>

                  </p>

                  {/* Review */}

                  <div className="ljp3z flex items-center azl7k">

                    <svg className="y6rh0 qpvtc c4t4j" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                      <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />

                    </svg>

                    <svg className="y6rh0 qpvtc c4t4j" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                      <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />

                    </svg>

                    <svg className="y6rh0 qpvtc c4t4j" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                      <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />

                    </svg>

                    <svg className="y6rh0 qpvtc c4t4j" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                      <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />

                    </svg>

                    <svg className="y6rh0 qpvtc c4t4j" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                      <path d="M5.354 5.119 7.538.792A.52.52 0 0 1 8 .5c.183 0 .366.097.465.292l2.184 4.327 4.898.696A.54.54 0 0 1 16 6.32a.55.55 0 0 1-.17.445l-3.523 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256a.5.5 0 0 1-.146.05c-.342.06-.668-.254-.6-.642l.83-4.73L.173 6.765a.55.55 0 0 1-.172-.403.6.6 0 0 1 .085-.302.51.51 0 0 1 .37-.245zM8 12.027a.5.5 0 0 1 .232.056l3.686 1.894-.694-3.957a.56.56 0 0 1 .162-.505l2.907-2.77-4.052-.576a.53.53 0 0 1-.393-.288L8.001 2.223 8 2.226z" />

                    </svg>

                    <span className="duiq5 m859b c4t4j">(99)</span>

                  </div>

                  {/* End Review */}

                </div>

              </div>

              {/* End Card */}



              {/* Card */}

              <div className="group relative">

                <div className="relative">

                  <a className="block ictpa focus:outline-hidden" href="/product-detail">

                    <img alt="Product Image" className="ictpa" src="./public/images/photo-1627225924765-552d49cf47ad" />

                  </a>

                  {/* Add to Favorites */}

                  <div className="absolute bq7k1 m8htk nnhrf qqy1w wjvr4">

                    <button className="ckw1y flex lp3ls items-center jdzig nj29a m859b s6i1l k0ser disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden" type="button">

                      <svg className="y6rh0 xqxx6" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />

                      </svg>

                      <span className="rfrdb">Add to favorites</span>

                    </button>

                  </div>

                  {/* End Add to Favorites */}

                </div>

                <a className="after:z-1 after:absolute after:inset-0" href="/product-detail" />

                <div className="z3wmw">

                  <span className="block yymkp k80uv c4t4j">Basic Cotton Relaxed T-Shirt</span>

                  <p className="vbvcb yymkp f1ztf">Men's T-Shirts</p>

                  <p className="liwkv at2zb yymkp c4t4j">$39</p>

                  {/* Review */}

                  <div className="ljp3z flex items-center azl7k">

                    <svg className="y6rh0 qpvtc c4t4j" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                      <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />

                    </svg>

                    <svg className="y6rh0 qpvtc c4t4j" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                      <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />

                    </svg>

                    <svg className="y6rh0 qpvtc c4t4j" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                      <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />

                    </svg>

                    <svg className="y6rh0 qpvtc c4t4j" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                      <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />

                    </svg>

                    <svg className="y6rh0 qpvtc c4t4j" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                      <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />

                    </svg>

                    <span className="duiq5 m859b c4t4j">(50)</span>

                  </div>

                  {/* End Review */}

                </div>

              </div>

              {/* End Card */}



              {/* Card */}

              <div className="group relative">

                <div className="relative">

                  <a className="block ictpa focus:outline-hidden" href="/product-detail">

                    <img alt="Product Image" className="ictpa" src="./public/images/photo-1627225925129-daf115268cda" />

                  </a>

                  {/* Add to Favorites */}

                  <div className="absolute bq7k1 m8htk nnhrf qqy1w wjvr4">

                    <button className="ckw1y flex lp3ls items-center jdzig nj29a m859b s6i1l k0ser disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden" type="button">

                      <svg className="y6rh0 xqxx6" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />

                      </svg>

                      <span className="rfrdb">Add to favorites</span>

                    </button>

                  </div>

                  {/* End Add to Favorites */}

                  {/* Badge Group */}

                  <div className="absolute bq7k1 i1rbz qqy1w b3k2r rlfos">

                    <div className="flex flex-col tuxfz">

                      <p>

                        <span className="dg39k u5noc wjvr4 s6i1l at2zb m859b k0ser nj29a cirj5">ðŸ”¥ Trending</span>

                      </p>

                    </div>

                  </div>

                  {/* End Badge Group */}

                </div>

                <a className="after:z-1 after:absolute after:inset-0" href="/product-detail" />

                <div className="z3wmw">

                  <span className="block yymkp k80uv c4t4j">Basic Cotton Relaxed T-Shirt</span>

                  <p className="vbvcb yymkp f1ztf">Men's T-Shirts</p>

                  <p className="liwkv at2zb yymkp c4t4j">$89</p>

                  {/* Review */}

                  <div className="ljp3z flex items-center azl7k">

                    <svg className="y6rh0 qpvtc c4t4j" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                      <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />

                    </svg>

                    <svg className="y6rh0 qpvtc c4t4j" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                      <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />

                    </svg>

                    <svg className="y6rh0 qpvtc c4t4j" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                      <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />

                    </svg>

                    <svg className="y6rh0 qpvtc c4t4j" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                      <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />

                    </svg>

                    <svg className="y6rh0 qpvtc c4t4j" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                      <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />

                    </svg>

                    <span className="duiq5 m859b c4t4j">(0)</span>

                  </div>

                  {/* End Review */}

                </div>

              </div>

              {/* End Card */}



              {/* Card */}

              <div className="group relative">

                <div className="relative">

                  <a className="block ictpa focus:outline-hidden" href="/product-detail">

                    <img alt="Product Image" className="ictpa" src="./public/images/photo-1644483878398-b57d19f84ff8" />

                  </a>

                  {/* Add to Favorites */}

                  <div className="absolute bq7k1 m8htk nnhrf qqy1w wjvr4">

                    <button className="ckw1y flex lp3ls items-center jdzig nj29a m859b s6i1l k0ser disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden" type="button">

                      <svg className="y6rh0 xqxx6" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />

                      </svg>

                      <span className="rfrdb">Add to favorites</span>

                    </button>

                  </div>

                  {/* End Add to Favorites */}

                  {/* Badge Group */}

                  <div className="absolute bq7k1 i1rbz qqy1w b3k2r rlfos">

                    <div className="flex flex-col tuxfz">

                      <p>

                        <span className="dg39k u5noc wjvr4 s6i1l at2zb m859b k0ser nj29a cirj5">ðŸ”¥ Trending</span>

                      </p>

                    </div>

                  </div>

                  {/* End Badge Group */}

                </div>

                <a className="after:z-1 after:absolute after:inset-0" href="/product-detail" />

                <div className="z3wmw">

                  <span className="block yymkp k80uv c4t4j">Bowling Collar Cotton Shirt</span>

                  <p className="vbvcb yymkp f1ztf">Men's Shirts</p>

                  <p className="liwkv at2zb yymkp c4t4j">$125</p>

                  {/* Review */}

                  <div className="ljp3z flex items-center azl7k">

                    <svg className="y6rh0 qpvtc c4t4j" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                      <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />

                    </svg>

                    <svg className="y6rh0 qpvtc c4t4j" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                      <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />

                    </svg>

                    <svg className="y6rh0 qpvtc c4t4j" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                      <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />

                    </svg>

                    <svg className="y6rh0 qpvtc c4t4j" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                      <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />

                    </svg>

                    <svg className="y6rh0 qpvtc c4t4j" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                      <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />

                    </svg>

                    <span className="duiq5 m859b c4t4j">(568)</span>

                  </div>

                  {/* End Review */}

                </div>

              </div>

              {/* End Card */}



              {/* Card */}

              <div className="group relative">

                <div className="relative">

                  <a className="block ictpa focus:outline-hidden" href="/product-detail">

                    <img alt="Product Image" className="ictpa" src="./public/images/photo-1650179506056-c779b68f8080" />

                  </a>

                  {/* Add to Favorites */}

                  <div className="absolute bq7k1 m8htk nnhrf qqy1w wjvr4">

                    <button className="ckw1y flex lp3ls items-center jdzig nj29a m859b s6i1l k0ser disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden" type="button">

                      <svg className="y6rh0 xqxx6" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />

                      </svg>

                      <span className="rfrdb">Add to favorites</span>

                    </button>

                  </div>

                  {/* End Add to Favorites */}

                </div>

                <a className="after:z-1 after:absolute after:inset-0" href="/product-detail" />

                <div className="z3wmw">

                  <span className="block yymkp k80uv c4t4j">Flag Logo Crewneck Sweate</span>

                  <p className="vbvcb yymkp f1ztf">Men's Sweaters</p>

                  <p className="liwkv at2zb yymkp c4t4j">$190</p>

                  {/* Review */}

                  <div className="ljp3z flex items-center azl7k">

                    <svg className="y6rh0 qpvtc c4t4j" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                      <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />

                    </svg>

                    <svg className="y6rh0 qpvtc c4t4j" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                      <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />

                    </svg>

                    <svg className="y6rh0 qpvtc c4t4j" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                      <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />

                    </svg>

                    <svg className="y6rh0 qpvtc c4t4j" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                      <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />

                    </svg>

                    <svg className="y6rh0 qpvtc c4t4j" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                      <path d="M2.866 14.85c-.078.444.36.791.746.593l4.39-2.256 4.389 2.256c.386.198.824-.149.746-.592l-.83-4.73 3.522-3.356c.33-.314.16-.888-.282-.95l-4.898-.696L8.465.792a.513.513 0 0 0-.927 0L5.354 5.12l-4.898.696c-.441.062-.612.636-.283.95l3.523 3.356-.83 4.73zm4.905-2.767-3.686 1.894.694-3.957a.56.56 0 0 0-.163-.505L1.71 6.745l4.052-.576a.53.53 0 0 0 .393-.288L8 2.223l1.847 3.658a.53.53 0 0 0 .393.288l4.052.575-2.906 2.77a.56.56 0 0 0-.163.506l.694 3.957-3.686-1.894a.5.5 0 0 0-.461 0z" />

                    </svg>

                    <span className="duiq5 m859b c4t4j">(25)</span>

                  </div>

                  {/* End Review */}

                </div>

              </div>

              {/* End Card */}



              {/* Card */}

              <a className="block relative nm4j1 ictpa focus:outline-hidden" href="/product-listing#">

                <img alt="Promo Image" className="e9n2b fy2yn ictpa" src="./public/images/photo-1708443683295-5b9b4a125687" />

                <div className="absolute o6jzh mhm76 lulbn o8oua bnzaf rm4xc">

                  <span className="block at2zb z7an8 no74a">From $60</span>

                  <span className="block ctc9x dxw73 nhzx2 no74a">Denims for Days</span>

                  <p className="liwkv yymkp no74a carpj a8v2i">Shop now</p>

                </div>

              </a>

              {/* End Card */}

            </div>

            {/* End Grid */}



            {/* Loading Indicator */}

            <p className="ga3ss yymkp f1ztf">

              <span className="inline-flex items-center my9gz yymkp f1ztf">

                <svg className="ezhux y6rh0 x215h" fill="none" height="24" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                  <path className="l74pw" d="M24 12C24 18.6274 18.6274 24 12 24C5.37258 24 0 18.6274 0 12C0 5.37258 5.37258 0 12 0C18.6274 0 24 5.37258 24 12ZM3.13375 12C3.13375 16.8967 7.10331 20.8662 12 20.8662C16.8967 20.8662 20.8662 16.8967 20.8662 12C20.8662 7.10331 16.8967 3.13375 12 3.13375C7.10331 3.13375 3.13375 7.10331 3.13375 12Z" fill="currentColor" />

                  <path className="o53xq" d="M12 0C9.62662 -2.83022e-08 7.30655 0.703788 5.33316 2.02236C3.35977 3.34094 1.8217 5.21509 0.913446 7.4078C0.00519403 9.60051 -0.232446 12.0133 0.230577 14.3411C0.693599 16.6689 1.83649 18.8071 3.51472 20.4853L5.73062 18.2694C4.49065 17.0294 3.64622 15.4496 3.30412 13.7297C2.96201 12.0098 3.13759 10.2271 3.80866 8.60703C4.47972 6.98694 5.61613 5.60222 7.07418 4.62798C8.53222 3.65375 10.2464 3.13375 12 3.13375L12 0Z" fill="currentColor" />

                </svg>

                Loading ...

              </span>

            </p>

            {/* End Loading Indicator */}

          </div>

        </main>



        {/* Search Modal */}

        <div aria-label="Search" className="hs-overlay hidden e9n2b fixed bq7k1 i1rbz jh822 overflow-x-hidden overflow-y-auto rlfos" id="hs-pro-shnsm" role="dialog" tabIndex={-1}>

          <div className="hs-overlay-open:opacity-100 hs-overlay-open:duration-500 opacity-0 gj74m bfnp5 pei50 xl:w-full ru4cv xl:mx-auto h-[calc(100%-56px)] min-h-[calc(100%-56px)] flex items-center">

            <div className="xxt8a fsja8 w9m38 q1z22 relative w-full flex flex-col wzndj mak94 xz9o5 ictpa pointer-events-auto p6d5j">

              <div className="cti9j acy1r v60qq">

                {/* Search Input */}

                <div className="relative">

                  <div className="absolute psxec i1rbz flex items-center rlfos le4bh epj9p">

                    <svg className="y6rh0 x215h n7lpx" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                      <circle cx="11" cy="11" r="8" />

                      <path d="m21 21-4.3-4.3" />

                    </svg>

                  </div>

                  <input autoFocus className="abuy9 b08q0 aimp4 qk6zg block w-full nck10 ijai8 edpyz rbu8c n7lpx gzwp4 focus:outline-hidden iv6j9 ajd3x jobdj disabled:opacity-50 disabled:pointer-events-none" placeholder="Search" type="text" />

                  <div className="hidden absolute psxec m8htk flex items-center le4bh rai17">

                    <button aria-label="Close" className="inline-flex y6rh0 lp3ls items-center ckw1y nj29a f1ztf bz0ic focus:outline-hidden ti70c" type="button">

                      <span className="rfrdb">Close</span>

                      <svg className="y6rh0 x215h" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                        <circle cx="12" cy="12" r="10" />

                        <path d="m15 9-6 6" />

                        <path d="m9 9 6 6" />

                      </svg>

                    </button>

                  </div>

                </div>

                {/* End Search Input */}

              </div>

              {/* Body */}

              <div className="cti9j acy1r max-h-[75dvh] overflow-y-auto overflow-hidden [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:rounded-none [&::-webkit-scrollbar-track]:bg-scrollbar-track [&::-webkit-scrollbar-thumb]:bg-scrollbar-thumb">

                <span className="dofy3 block yymkp f1ztf">Suggestions</span>

                {/* List */}

                <div className="vbvcb -mx-2.5 j8oug space-y-1">

                  {/* List Item */}

                  <a className="block k85d4 zqj33 edpyz bnjlx focus:outline-hidden d298d" href="/product-listing#">

                    <div className="flex my9gz">

                      <div className="y6rh0 ckw1y flex lp3ls items-center">

                        <svg className="y6rh0 x215h n7lpx" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                          <circle cx="11" cy="11" r="8" />

                          <path d="m21 21-4.3-4.3" />

                        </svg>

                      </div>

                      <div className="t6ue9 uituw">

                        <div className="flex g86xu items-center my9gz">

                          <div className="t6ue9">

                            <p className="yymkp f1ztf">

                              Men's

                              <span className="at2zb c4t4j">Nike Shoes</span>

                            </p>

                          </div>

                          <p className="m859b f1ztf">300</p>

                        </div>

                      </div>

                    </div>

                  </a>

                  {/* End List Item */}

                  {/* List Item */}

                  <a className="block k85d4 zqj33 edpyz bnjlx focus:outline-hidden d298d" href="/product-listing#">

                    <div className="flex my9gz">

                      <div className="y6rh0 ckw1y flex lp3ls items-center">

                        <svg className="y6rh0 x215h n7lpx" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                          <circle cx="11" cy="11" r="8" />

                          <path d="m21 21-4.3-4.3" />

                        </svg>

                      </div>

                      <div className="t6ue9 uituw">

                        <div className="flex g86xu items-center my9gz">

                          <div className="t6ue9">

                            <p className="yymkp f1ztf">

                              Women's

                              <span className="at2zb c4t4j">Nike Shoes</span>

                            </p>

                          </div>

                          <p className="m859b f1ztf">253</p>

                        </div>

                      </div>

                    </div>

                  </a>

                  {/* End List Item */}

                  {/* List Item */}

                  <a className="block k85d4 zqj33 edpyz bnjlx focus:outline-hidden d298d" href="/product-listing#">

                    <div className="flex my9gz">

                      <div className="y6rh0 ckw1y flex lp3ls items-center">

                        <svg className="y6rh0 x215h n7lpx" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                          <circle cx="11" cy="11" r="8" />

                          <path d="m21 21-4.3-4.3" />

                        </svg>

                      </div>

                      <div className="t6ue9 uituw">

                        <div className="flex g86xu items-center my9gz">

                          <div className="t6ue9">

                            <p className="yymkp f1ztf">

                              <span className="at2zb c4t4j">Nike Shoes</span>

                            </p>

                          </div>

                          <p className="m859b f1ztf">61</p>

                        </div>

                      </div>

                    </div>

                  </a>

                  {/* End List Item */}

                  {/* List Item */}

                  <a className="block k85d4 zqj33 edpyz bnjlx focus:outline-hidden d298d" href="/product-listing#">

                    <div className="flex my9gz">

                      <div className="y6rh0 ckw1y flex lp3ls items-center">

                        <svg className="y6rh0 x215h n7lpx" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                          <circle cx="11" cy="11" r="8" />

                          <path d="m21 21-4.3-4.3" />

                        </svg>

                      </div>

                      <div className="t6ue9 uituw">

                        <div className="flex g86xu items-center my9gz">

                          <div className="t6ue9">

                            <p className="yymkp f1ztf">

                              Soccer

                              <span className="at2zb c4t4j">Nike Shoes</span>

                            </p>

                          </div>

                          <p className="m859b f1ztf">3</p>

                        </div>

                      </div>

                    </div>

                  </a>

                  {/* End List Item */}

                  {/* List Item */}

                  <a className="block k85d4 zqj33 edpyz bnjlx focus:outline-hidden d298d" href="/product-listing#">

                    <div className="flex my9gz">

                      <div className="y6rh0 ckw1y flex lp3ls items-center">

                        <svg className="y6rh0 x215h n7lpx" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                          <circle cx="11" cy="11" r="8" />

                          <path d="m21 21-4.3-4.3" />

                        </svg>

                      </div>

                      <div className="t6ue9 uituw">

                        <div className="flex g86xu items-center my9gz">

                          <div className="t6ue9">

                            <p className="yymkp f1ztf">

                              Running

                              <span className="at2zb c4t4j">Nike Shoes</span>

                            </p>

                          </div>

                          <p className="m859b f1ztf">84</p>

                        </div>

                      </div>

                    </div>

                  </a>

                  {/* End List Item */}

                  {/* List Item */}

                  <a className="block k85d4 zqj33 edpyz bnjlx focus:outline-hidden d298d" href="/product-listing#">

                    <div className="flex my9gz">

                      <div className="y6rh0 ckw1y flex lp3ls items-center">

                        <svg className="y6rh0 x215h n7lpx" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                          <circle cx="11" cy="11" r="8" />

                          <path d="m21 21-4.3-4.3" />

                        </svg>

                      </div>

                      <div className="t6ue9 uituw">

                        <div className="flex g86xu items-center my9gz">

                          <div className="t6ue9">

                            <p className="yymkp f1ztf">

                              Golf

                              <span className="at2zb c4t4j">Nike Shoes</span>

                            </p>

                          </div>

                          <p className="m859b f1ztf">97</p>

                        </div>

                      </div>

                    </div>

                  </a>

                  {/* End List Item */}

                </div>

                {/* End List */}

                <div className="lxjcs">

                  {/* Slider */}

                  <div className="relative init" data-hs-carousel='{"loadingClasses": "opacity-0","slidesQty": {"xs": 2,"sm": 3},"hasSnapSpacers": false,"isDraggable": true}'>

                    <div className="hs-carousel w-full max-w-full overflow-hidden">

                      <div className="hs-carousel-body flex flex-nowrap oskez jgd2q w47j1 wccsv beg8p fhapm safxd">

                        <div className="hs-carousel-slide active">

                          {/* Card */}

                          <a className="group block relative nm4j1 ictpa focus:outline-hidden" href="/product-detail">

                            <img alt="Product Image" className="y6rh0 ictpa" src="./public/images/photo-1699595749116-33a4a869503c(1)" />

                            <div className="absolute qsemm u7uug rlfos">

                              <span className="dg39k u5noc wjvr4 s6i1l at2zb m859b k0ser nj29a cirj5">ðŸ”¥ Trending</span>

                            </div>

                            <div className="z3wmw">

                              <span className="block at2zb yymkp k80uv c4t4j group-hover:text-primary-hover group-focus:text-primary-focus">Air Force 1</span>

                              <p className="yymkp f1ztf">Women's Shoes</p>

                              <p className="liwkv yymkp">

                                <span className="yymkp f1ztf"><s>$220</s></span>

                                <span className="at2zb yymkp gwcbr">$190</span>

                              </p>

                            </div>

                          </a>

                          {/* End Card */}

                        </div>

                        <div className="hs-carousel-slide active">

                          {/* Card */}

                          <a className="group block relative nm4j1 ictpa focus:outline-hidden" href="/product-detail">

                            <img alt="Product Image" className="y6rh0 ictpa" src="./public/images/photo-1699593022913-7068606059c8" />

                            <div className="absolute qsemm u7uug rlfos">

                              <span className="dg39k u5noc wjvr4 s6i1l at2zb m859b k0ser nj29a cirj5">ðŸ”¥ Trending</span>

                            </div>

                            <div className="z3wmw">

                              <span className="block at2zb yymkp k80uv c4t4j group-hover:text-primary-hover group-focus:text-primary-focus">Blazer</span>

                              <p className="yymkp f1ztf">Men's Shoes</p>

                              <p className="liwkv at2zb yymkp c4t4j">$110</p>

                            </div>

                          </a>

                          {/* End Card */}

                        </div>

                        <div className="hs-carousel-slide active">

                          {/* Card */}

                          <a className="group block relative nm4j1 ictpa focus:outline-hidden" href="/product-detail">

                            <img alt="Product Image" className="y6rh0 ictpa" src="./public/images/photo-1700853012811-ce0a42d2b6d3" />

                            <div className="absolute qsemm u7uug rlfos">

                              <span className="dg39k u5noc wjvr4 s6i1l at2zb m859b k0ser nj29a cirj5">ðŸ”¥ Trending</span>

                            </div>

                            <div className="z3wmw">

                              <span className="block at2zb yymkp k80uv c4t4j group-hover:text-primary-hover group-focus:text-primary-focus">Adidas</span>

                              <p className="yymkp f1ztf">Kid's Shoes</p>

                              <p className="liwkv at2zb yymkp c4t4j">$69</p>

                            </div>

                          </a>

                          {/* End Card */}

                        </div>

                      </div>

                    </div>

                    {/* Nav */}

                    <div className="sm:hidden">

                      <button className="hs-carousel-prev hs-carousel-disabled:opacity-50 hs-carousel-disabled:cursor-default absolute ue5ra w4rrl inline-flex lp3ls items-center oh9ou s6i1l mak94 apc4n k0ser nj29a cirj5 hover:bg-layer-muted -translate-y-1/2 focus:outline-hidden disabled" disabled type="button">

                        <span aria-hidden="true" className="rdfzh">

                          <svg className="y6rh0 optiv" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                            <path d="m15 18-6-6 6-6" />

                          </svg>

                        </span>

                        <span className="rfrdb">Previous</span>

                      </button>

                      <button className="hs-carousel-next hs-carousel-disabled:opacity-50 hs-carousel-disabled:cursor-default absolute ue5ra u7uug inline-flex lp3ls items-center oh9ou s6i1l mak94 apc4n k0ser nj29a cirj5 hover:bg-layer-muted -translate-y-1/2 focus:outline-hidden" type="button">

                        <span className="rfrdb">Next</span>

                        <span aria-hidden="true" className="rdfzh">

                          <svg className="y6rh0 optiv" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                            <path d="m9 18 6-6-6-6" />

                          </svg>

                        </span>

                      </button>

                    </div>

                    {/* End Nav */}

                  </div>

                  {/* End Slider */}

                </div>

              </div>

              {/* End Body */}

            </div>

          </div>

        </div>

        {/* End Search Modal */}



        {/* Location Modal */}

        <div aria-labelledby="hs-pro-shnlm-label" className="hs-overlay hidden e9n2b fixed bq7k1 i1rbz jh822 overflow-x-hidden overflow-y-auto [--close-when-click-inside:true] rlfos" id="hs-pro-shnlm" role="dialog" tabIndex={-1}>

          <div className="hs-overlay-open:mt-7 hs-overlay-open:opacity-100 hs-overlay-open:duration-500 w6z91 opacity-0 gj74m bfnp5 k7v9y sm:w-full ru4cv sm:mx-auto h-[calc(100%-56px)] min-h-[calc(100%-56px)] flex items-center">

            <div className="w-full q1z22 relative flex flex-col wzndj mak94 xz9o5 ictpa pointer-events-auto p6d5j">

              {/* Close Button */}

              <div className="absolute ax81k f1oya nnhrf">

                <button aria-expanded="false" aria-label="Close" className="uev8b y6rh0 flex lp3ls items-center my9gz nj29a mak94 ijai8 nck10 c4t4j b72le disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden h6ry8" data-hs-overlay="#hs-pro-shnlm" type="button">

                  <span className="rfrdb">Close</span>

                  <svg className="y6rh0 x215h" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                    <path d="M18 6 6 18" />

                    <path d="m6 6 12 12" />

                  </svg>

                </button>

              </div>

              {/* End Close Button */}

              {/* Body */}

              <div className="overflow-y-auto [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:rounded-none [&::-webkit-scrollbar-track]:bg-scrollbar-track [&::-webkit-scrollbar-thumb]:bg-scrollbar-thumb">

                <div className="uilco s7rj7">

                  <div className="x57ta">

                    <svg className="y6rh0 cr96u mx-auto" viewBox="0 0 60 30" xmlns="http://www.w3.org/2000/svg">

                      <clipPath id="a">

                        <path d="M0 0v30h60V0z" />

                      </clipPath>

                      <clipPath id="b">

                        <path d="M30 15h30v15zv15H0zH0V0zV0h30z" />

                      </clipPath>

                      <g clipPath="url(#a)">

                        <path d="M0 0v30h60V0z" fill="#012169" />

                        <path d="M0 0l60 30m0-30L0 30" stroke="#fff" strokeWidth="6" />

                        <path clipPath="url(#b)" d="M0 0l60 30m0-30L0 30" stroke="#C8102E" strokeWidth="4" />

                        <path d="M30 0v30M0 15h60" stroke="#fff" strokeWidth="10" />

                        <path d="M30 0v30M0 15h60" stroke="#C8102E" strokeWidth="6" />

                      </g>

                    </svg>

                  </div>

                  <h4 className="c4t4j" id="hs-pro-shnlm-label">

                    Your location set to

                    <span className="ctc9x">United Kingdom</span>

                  </h4>

                  <ul className="cah15 ffcg4 q1fho ljp3z space-y-1">

                    <li className="yymkp f1ztf">Shop in GBP Â£</li>

                    <li className="yymkp f1ztf">Get shipping options for United Kingdom</li>

                  </ul>

                  {/* Button Group */}

                  <div className="fkl1d space-y-3">

                    <button aria-expanded="false" className="dvh79 cti9j w-full inline-flex lp3ls items-center my9gz yymkp at2zb edpyz z0w76 mak94 dzdw5 cncwr wqd6j disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden k4bjs" data-hs-overlay="#hs-pro-shnlm" type="button">

                      Continue

                    </button>

                    <div className="rm4xc">

                      <button aria-expanded="false" className="inline-flex lp3ls items-center at2zb yymkp c4t4j carpj a8v2i qltf3 bz0ic focus:outline-hidden ti70c" data-hs-overlay="#hs-pro-shnrsm" type="button">

                        Change Country

                      </button>

                    </div>

                  </div>

                  {/* End Button Group */}

                </div>

              </div>

              {/* End Body */}

            </div>

          </div>

        </div>

        {/* End Location Modal */}



        {/* Regional Settings Modal */}

        <div aria-labelledby="hs-pro-shnrsm-label" className="hs-overlay hidden e9n2b fixed bq7k1 i1rbz jh822 overflow-x-hidden overflow-y-auto [--close-when-click-inside:true] rlfos" id="hs-pro-shnrsm" role="dialog" tabIndex={-1}>

          <div className="hs-overlay-open:mt-7 hs-overlay-open:opacity-100 hs-overlay-open:duration-500 w6z91 opacity-0 gj74m bfnp5 k7v9y sm:w-full ru4cv sm:mx-auto h-[calc(100%-56px)] min-h-[calc(100%-56px)] flex items-center">

            <div className="w-full q1z22 relative overflow-hidden flex flex-col wzndj mak94 xz9o5 ictpa pointer-events-auto p6d5j">

              {/* Header */}

              <div className="xxt8a pf6kx a37oj flex g86xu items-center e1azp u03j1">

                <h3 className="at2zb c4t4j" id="hs-pro-shnrsm-label">Which country would like to shop in?</h3>

                <button aria-expanded="false" aria-label="Close" className="uev8b y6rh0 flex lp3ls items-center my9gz nj29a mak94 ijai8 nck10 c4t4j b72le disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden h6ry8" data-hs-overlay="#hs-pro-shnrsm" type="button">

                  <span className="rfrdb">Close</span>

                  <svg className="y6rh0 x215h" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                    <path d="M18 6 6 18" />

                    <path d="m6 6 12 12" />

                  </svg>

                </button>

              </div>

              {/* End Header */}

              {/* Body */}

              <div className="overflow-y-auto [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:rounded-none [&::-webkit-scrollbar-track]:bg-scrollbar-track [&::-webkit-scrollbar-thumb]:bg-scrollbar-thumb" id="hs-pro-shnlm-body">

                <div className="uilco s7rj7 space-y-5">

                  {/* Select Input */}

                  <div>

                    <label className="block wgwtz yymkp at2zb c4t4j">Language</label>

                    {/* Language Select */}

                    <div className="relative">

                      <div className="hs-select relative">

                        <select className="hidden" data-hs-select='{"placeholder": "Select country","toggleTag": "\<button type=\"button\" aria-expanded=\"false\"\>\<div data-icon\>\</div\>\</button\>","dropdownClasses": "jh822 w-full mdgzi hripi i0yn8 space-y-0.5 hh3zb w-full overflow-hidden overflow-y-auto mbl39 mak94 bdwjq ictpa p6d5j [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:rounded-none [&::-webkit-scrollbar-track]:bg-scrollbar-track [&::-webkit-scrollbar-thumb]:bg-scrollbar-thumb","toggleClasses": "hs-select-disabled:pointer-events-none hs-select-disabled:opacity-50 relative dvh79 h2il3 nhp2m flex items-center my9gz sqexa w-full cursor-pointer s6i1l mak94 x3ljb k0ser edpyz m4rra yymkp focus:outline-hidden ajd3x v02ii xyucr","optionClasses": "hs-selected:bg-select-item-active abuy9 cti9j w-full yymkp l8tbu cursor-pointer o6yko edpyz focus:outline-hidden rpqlg","optionTemplate": "\<div\>\<div class=\"flex items-center my9gz \"\>\<div data-icon\>\</div\>\<div class=\"c4t4j \" data-title\>\</div\>\<span class=\"hidden hs-selected:block ms-auto \"\>\<svg class=\"y6rh0 xqxx6 c4t4j \" xmlns=\"http:.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"\>\<polyline points=\"20 6 9 17 4 12\"/\>\</svg\>\</span\>\</div\>\</div\>","extraMarkup": "\<div class=\"absolute ue5ra u7uug cursor-pointer -translate-y-1/2 \"\>\<svg class=\"y6rh0 x215h f1ztf \" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"\>\<path d=\"m7 15 5 5 5-5\"/\>\<path d=\"m7 9 5-5 5 5\"/\>\</svg\>\</div\>","dropdownScope": "window","viewport": "#hs-pro-shnlm-body"}' id="hs-pro-select-language" style={{ display: "none" }}>

                          <option value="">Choose</option>

                          <option data-hs-select-option='{"icon": "\<svg class=\"y6rh0 x215h nj29a \" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"\>\<g fill-rule=\"evenodd\"\>\<g stroke-width=\"1pt\"\>\<path fill=\"#bd3d44\" d=\"M0 0h247v10H0zm0 20h247v10H0zm0 20h247v10H0zm0 20h247v10H0zm0 20h247v10H0zm0 20h247v10H0zm0 20h247v10H0z\" transform=\"scale(3.9385)\"/\>\<path fill=\"#fff\" d=\"M0 10h247v10H0zm0 20h247v10H0zm0 20h247v10H0zm0 20h247v10H0zm0 20h247v10H0zm0 20h247v10H0z\" transform=\"scale(3.9385)\"/\>\</g\>\<path fill=\"#192f5d\" d=\"M0 0h98.8v70H0z\" transform=\"scale(3.9385)\"/\>\<path fill=\"#fff\" d=\"M8.2 3l1 2.8H12L9.7 7.5l.9 2.7-2.4-1.7L6 10.2l.9-2.7-2.4-1.7h3zm16.5 0l.9 2.8h2.9l-2.4 1.7 1 2.7-2.4-1.7-2.4 1.7 1-2.7-2.4-1.7h2.9zm16.5 0l.9 2.8H45l-2.4 1.7 1 2.7-2.4-1.7-2.4 1.7 1-2.7-2.4-1.7h2.9zm16.4 0l1 2.8h2.8l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h3zm16.5 0l.9 2.8h2.9l-2.4 1.7 1 2.7L74 8.5l-2.3 1.7.9-2.7-2.4-1.7h2.9zm16.5 0l.9 2.8h2.9L92 7.5l1 2.7-2.4-1.7-2.4 1.7 1-2.7-2.4-1.7h2.9zm-74.1 7l.9 2.8h2.9l-2.4 1.7 1 2.7-2.4-1.7-2.4 1.7 1-2.7-2.4-1.7h2.9zm16.4 0l1 2.8h2.8l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h3zm16.5 0l.9 2.8h2.9l-2.4 1.7 1 2.7-2.4-1.7-2.4 1.7 1-2.7-2.4-1.7h2.9zm16.5 0l.9 2.8h2.9l-2.4 1.7 1 2.7-2.4-1.7-2.4 1.7 1-2.7-2.4-1.7H65zm16.4 0l1 2.8H86l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h3zm-74 7l.8 2.8h3l-2.4 1.7.9 2.7-2.4-1.7L6 24.2l.9-2.7-2.4-1.7h3zm16.4 0l.9 2.8h2.9l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h2.9zm16.5 0l.9 2.8H45l-2.4 1.7 1 2.7-2.4-1.7-2.4 1.7 1-2.7-2.4-1.7h2.9zm16.4 0l1 2.8h2.8l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h3zm16.5 0l.9 2.8h2.9l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h2.9zm16.5 0l.9 2.8h2.9L92 21.5l1 2.7-2.4-1.7-2.4 1.7 1-2.7-2.4-1.7h2.9zm-74.1 7l.9 2.8h2.9l-2.4 1.7 1 2.7-2.4-1.7-2.4 1.7 1-2.7-2.4-1.7h2.9zm16.4 0l1 2.8h2.8l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h3zm16.5 0l.9 2.8h2.9l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h2.9zm16.5 0l.9 2.8h2.9l-2.4 1.7 1 2.7-2.4-1.7-2.4 1.7 1-2.7-2.4-1.7H65zm16.4 0l1 2.8H86l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h3zm-74 7l.8 2.8h3l-2.4 1.7.9 2.7-2.4-1.7L6 38.2l.9-2.7-2.4-1.7h3zm16.4 0l.9 2.8h2.9l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h2.9zm16.5 0l.9 2.8H45l-2.4 1.7 1 2.7-2.4-1.7-2.4 1.7 1-2.7-2.4-1.7h2.9zm16.4 0l1 2.8h2.8l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h3zm16.5 0l.9 2.8h2.9l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h2.9zm16.5 0l.9 2.8h2.9L92 35.5l1 2.7-2.4-1.7-2.4 1.7 1-2.7-2.4-1.7h2.9zm-74.1 7l.9 2.8h2.9l-2.4 1.7 1 2.7-2.4-1.7-2.4 1.7 1-2.7-2.4-1.7h2.9zm16.4 0l1 2.8h2.8l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h3zm16.5 0l.9 2.8h2.9l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h2.9zm16.5 0l.9 2.8h2.9l-2.4 1.7 1 2.7-2.4-1.7-2.4 1.7 1-2.7-2.4-1.7H65zm16.4 0l1 2.8H86l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h3zm-74 7l.8 2.8h3l-2.4 1.7.9 2.7-2.4-1.7L6 52.2l.9-2.7-2.4-1.7h3zm16.4 0l.9 2.8h2.9l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h2.9zm16.5 0l.9 2.8H45l-2.4 1.7 1 2.7-2.4-1.7-2.4 1.7 1-2.7-2.4-1.7h2.9zm16.4 0l1 2.8h2.8l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h3zm16.5 0l.9 2.8h2.9l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h2.9zm16.5 0l.9 2.8h2.9L92 49.5l1 2.7-2.4-1.7-2.4 1.7 1-2.7-2.4-1.7h2.9zm-74.1 7l.9 2.8h2.9l-2.4 1.7 1 2.7-2.4-1.7-2.4 1.7 1-2.7-2.4-1.7h2.9zm16.4 0l1 2.8h2.8l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h3zm16.5 0l.9 2.8h2.9l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h2.9zm16.5 0l.9 2.8h2.9l-2.4 1.7 1 2.7-2.4-1.7-2.4 1.7 1-2.7-2.4-1.7H65zm16.4 0l1 2.8H86l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h3zm-74 7l.8 2.8h3l-2.4 1.7.9 2.7-2.4-1.7L6 66.2l.9-2.7-2.4-1.7h3zm16.4 0l.9 2.8h2.9l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h2.9zm16.5 0l.9 2.8H45l-2.4 1.7 1 2.7-2.4-1.7-2.4 1.7 1-2.7-2.4-1.7h2.9zm16.4 0l1 2.8h2.8l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h3zm16.5 0l.9 2.8h2.9l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h2.9zm16.5 0l.9 2.8h2.9L92 63.5l1 2.7-2.4-1.7-2.4 1.7 1-2.7-2.4-1.7h2.9z" transform=\"scale(3.9385)\"/\>\</g\>\</svg\>"}' value="English-us">

                            English (United States)

                          </option>

                          <option data-hs-select-option='{"icon": "\<svg class=\"y6rh0 x215h nj29a \" xmlns=\"http://www.w3.org/2000/svg\" id=\"flag-icon-css-gb\" viewBox=\"0 0 512 512\"\>\<path fill=\"#012169\" d=\"M0 0h512v512H0z\"/\>\<path fill=\"#FFF\" d=\"M512 0v64L322 256l190 187v69h-67L254 324 68 512H0v-68l186-187L0 74V0h62l192 188L440 0z\"/\>\<path fill=\"#C8102E\" d=\"M184 324l11 34L42 512H0v-3l184-185zm124-12l54 8 150 147v45L308 312zM512 0L320 196l-4-44L466 0h46zM0 1l193 189-59-8L0 49V1z\"/\>\<path fill=\"#FFF\" d=\"M176 0v512h160V0H176zM0 176v160h512V176H0z\"/\>\<path fill=\"#C8102E\" d=\"M0 208v96h512v-96H0zM208 0v512h96V0h-96z\"/\>\</svg\>"}' selected value="English-uk">

                            English (United Kingdom)

                          </option>

                          <option data-hs-select-option='{"icon": "\<svg class=\"y6rh0 x215h nj29a \" xmlns=\"http://www.w3.org/2000/svg\" id=\"flag-icon-css-de\" viewBox=\"0 0 512 512\"\>\<path fill=\"#ffce00\" d=\"M0 341.3h512V512H0z\"/\>\<path d=\"M0 0h512v170.7H0z\"/\>\<path fill=\"#d00\" d=\"M0 170.7h512v170.6H0z\"/\>\</svg\>"}' value="Deutsch">

                            Deutsch

                          </option>

                          <option data-hs-select-option='{"icon": "\<svg class=\"y6rh0 x215h nj29a \" xmlns=\"http://www.w3.org/2000/svg\" id=\"flag-icon-css-dk\" viewBox=\"0 0 512 512\"\>\<path fill=\"#c8102e\" d=\"M0 0h512.1v512H0z\"/\>\<path fill=\"#fff\" d=\"M144 0h73.1v512H144z\"/\>\<path fill=\"#fff\" d=\"M0 219.4h512.1v73.2H0z\"/\>\</svg\>"}' value="Dansk">

                            Dansk

                          </option>

                          <option data-hs-select-option='{"icon": "\<svg class=\"y6rh0 x215h nj29a \" xmlns=\"http://www.w3.org/2000/svg\" id=\"flag-icon-css-it\" viewBox=\"0 0 512 512\"\>\<g fill-rule=\"evenodd\" stroke-width=\"1pt\"\>\<path fill=\"#fff\" d=\"M0 0h512v512H0z\"/\>\<path fill=\"#009246\" d=\"M0 0h170.7v512H0z\"/\>\<path fill=\"#ce2b37\" d=\"M341.3 0H512v512H341.3z\"/\>\</g\>\</svg\>"}' value="Italiano">

                            Italiano

                          </option>

                          <option data-hs-select-option='{"icon": "\<svg class=\"y6rh0 x215h nj29a \" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" id=\"flag-icon-css-cn\" viewBox=\"0 0 512 512\"\>\<defs\>\<path id=\"a\" fill=\"#ffde00\" d=\"M1-.3L-.7.8 0-1 .6.8-1-.3z\"/\>\</defs\>\<path fill=\"#de2910\" d=\"M0 0h512v512H0z\"/\>\<use width=\"30\" height=\"20\" transform=\"matrix(76.8 0 0 76.8 128 128)\" xlink:href=\"#a\"/\>\<use width=\"30\" height=\"20\" transform=\"rotate(-121 142.6 -47) scale(25.5827)\" xlink:href=\"#a\"/\>\<use width=\"30\" height=\"20\" transform=\"rotate(-98.1 198 -82) scale(25.6)\" xlink:href=\"#a\"/\>\<use width=\"30\" height=\"20\" transform=\"rotate(-74 272.4 -114) scale(25.6137)\" xlink:href=\"#a\"/\>\<use width=\"30\" height=\"20\" transform=\"matrix(16 -19.968 19.968 16 256 230.4)\" xlink:href=\"#a\"/\>\</svg\>"}' value="ä¸­æ–‡-ç¹é«”">

                            ä¸­æ–‡ (ç¹é«”)

                          </option>

                        </select>

                        <button aria-expanded="false" className="hs-select-disabled:pointer-events-none hs-select-disabled:opacity-50 relative dvh79 h2il3 nhp2m flex items-center my9gz sqexa w-full cursor-pointer s6i1l mak94 x3ljb k0ser edpyz m4rra yymkp focus:outline-hidden ajd3x v02ii xyucr" type="button">

                          <div data-icon="">

                            <svg className="y6rh0 x215h nj29a" id="flag-icon-css-gb" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">

                              <path d="M0 0h512v512H0z" fill="#012169" />

                              <path d="M512 0v64L322 256l190 187v69h-67L254 324 68 512H0v-68l186-187L0 74V0h62l192 188L440 0z" fill="#FFF" />

                              <path d="M184 324l11 34L42 512H0v-3l184-185zm124-12l54 8 150 147v45L308 312zM512 0L320 196l-4-44L466 0h46zM0 1l193 189-59-8L0 49V1z" fill="#C8102E" />

                              <path d="M176 0v512h160V0H176zM0 176v160h512V176H0z" fill="#FFF" />

                              <path d="M0 208v96h512v-96H0zM208 0v512h96V0h-96z" fill="#C8102E" />

                            </svg>

                          </div>

                          <span className="truncate">English (United Kingdom)</span>

                        </button>

                        <div className="absolute ue5ra u7uug cursor-pointer -translate-y-1/2">

                          <svg className="y6rh0 x215h f1ztf" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                            <path d="m7 15 5 5 5-5" />

                            <path d="m7 9 5-5 5 5" />

                          </svg>

                        </div>

                      </div>

                      {/* End Header */}

                    </div>

                    {/* End Language Select */}

                  </div>

                  {/* End Select Input */}

                  {/* Select Input */}

                  <div>

                    <label className="block wgwtz yymkp at2zb c4t4j">Country</label>

                    {/* Select */}

                    <div className="relative">

                      <div className="hs-select relative">

                        <select className="hidden" data-hs-select='{"placeholder": "","hasSearch": true,"searchPlaceholder": "Country","searchClasses": "k85d4 utq7k aimp4 block w-full rbu8c robkw mjfwa edpyz c4t4j gzwp4 ajd3x jobdj","searchWrapperClasses": "mbl39 ltybu -mx-1 qyrcd bq7k1","toggleTag": "\<button type=\"button\" aria-expanded=\"false\"\>\<span class=\"flex \" data-icon\>\</span\>\<span class=\"c4t4j \" data-title\>\</span\>\</button\>","toggleClasses": "hs-select-disabled:pointer-events-none hs-select-disabled:opacity-50 relative dvh79 h2il3 nhp2m flex my9gz sqexa w-full cursor-pointer s6i1l mak94 x3ljb k0ser edpyz m4rra yymkp focus:outline-hidden ajd3x v02ii xyucr","dropdownClasses": "jh822 hripi i0yn8 v5pll space-y-0.5 hh3zb w-full overflow-hidden overflow-y-auto mbl39 mak94 bdwjq ictpa p6d5j [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:rounded-none [&::-webkit-scrollbar-track]:bg-scrollbar-track [&::-webkit-scrollbar-thumb]:bg-scrollbar-thumb","optionClasses": "hs-selected:bg-select-item-active abuy9 cti9j w-full yymkp l8tbu cursor-pointer o6yko edpyz focus:outline-hidden rpqlg","optionTemplate": "\<div\>\<div class=\"flex items-center \"\>\<div class=\"uuoi7 \" data-icon\>\</div\>\<div class=\"c4t4j \" data-title\>\</div\>\</div\>\</div\>","extraMarkup": "\<div class=\"absolute ue5ra u7uug cursor-pointer -translate-y-1/2 \"\>\<svg class=\"y6rh0 x215h f1ztf \" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"\>\<path d=\"m7 15 5 5 5-5\"/\>\<path d=\"m7 9 5-5 5 5\"/\>\</svg\>\</div\>","dropdownScope": "window","viewport": "#hs-pro-shnlm-body"}' style={{ display: "none" }}>

                          <option value="">Choose</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/af.png\" alt=\"Afghanistan\" /\>"}' value="AF">Afghanistan</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/ax.png\" alt=\"Aland Islands\" /\>"}' value="AX">Aland Islands</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/al.png\" alt=\"Albania\" /\>"}' value="AL">Albania</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/dz.png\" alt=\"Algeria\" /\>"}' value="DZ">Algeria</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/as.png\" alt=\"American Samoa\" /\>"}' value="AS">American Samoa</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/ad.png\" alt=\"Andorra\" /\>"}' value="AD">Andorra</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/ao.png\" alt=\"Angola\" /\>"}' value="AO">Angola</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/ai.png\" alt=\"Anguilla\" /\>"}' value="AI">Anguilla</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/ag.png\" alt=\"Antigua and Barbuda\" /\>"}' value="AG">Antigua and Barbuda</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/ar.png\" alt=\"Argentina\" /\>"}' value="AR">Argentina</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/am.png\" alt=\"Armenia\" /\>"}' value="AM">Armenia</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/aw.png\" alt=\"Aruba\" /\>"}' value="AW">Aruba</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/au.png\" alt=\"Australia\" /\>"}' value="AU">Australia</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/at.png\" alt=\"Austria\" /\>"}' value="AT">Austria</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/az.png\" alt=\"Azerbaijan\" /\>"}' value="AZ">Azerbaijan</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/bs.png\" alt=\"Bahamas\" /\>"}' value="BS">Bahamas</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/bh.png\" alt=\"Bahrain\" /\>"}' value="BH">Bahrain</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/bd.png\" alt=\"Bangladesh\" /\>"}' value="BD">Bangladesh</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/bb.png\" alt=\"Barbados\" /\>"}' value="BB">Barbados</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/by.png\" alt=\"Belarus\" /\>"}' value="BY">Belarus</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/be.png\" alt=\"Belgium\" /\>"}' value="BE">Belgium</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/bz.png\" alt=\"Belize\" /\>"}' value="BZ">Belize</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/bj.png\" alt=\"Benin\" /\>"}' value="BJ">Benin</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/bm.png\" alt=\"Bermuda\" /\>"}' value="BM">Bermuda</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/bt.png\" alt=\"Bhutan\" /\>"}' value="BT">Bhutan</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/bo.png\" alt=\"Bolivia (Plurinational State of)\" /\>"}' value="BO">Bolivia (Plurinational State of)</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/bq.png\" alt=\"Bonaire, Sint Eustatius and Saba\" /\>"}' value="BQ">Bonaire, Sint Eustatius and Saba</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/ba.png\" alt=\"Bosnia and Herzegovina\" /\>"}' value="BA">Bosnia and Herzegovina</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/bw.png\" alt=\"Botswana\" /\>"}' value="BW">Botswana</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/br.png\" alt=\"Brazil\" /\>"}' value="BR">Brazil</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/io.png\" alt=\"British Indian Ocean Territory\" /\>"}' value="IO">British Indian Ocean Territory</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/bn.png\" alt=\"Brunei Darussalam\" /\>"}' value="BN">Brunei Darussalam</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/bg.png\" alt=\"Bulgaria\" /\>"}' value="BG">Bulgaria</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/bf.png\" alt=\"Burkina Faso\" /\>"}' value="BF">Burkina Faso</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/bi.png\" alt=\"Burundi\" /\>"}' value="BI">Burundi</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/cv.png\" alt=\"Cabo Verde\" /\>"}' value="CV">Cabo Verde</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/kh.png\" alt=\"Cambodia\" /\>"}' value="KH">Cambodia</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/cm.png\" alt=\"Cameroon\" /\>"}' value="CM">Cameroon</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/ca.png\" alt=\"Canada\" /\>"}' value="CA">Canada</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/ky.png\" alt=\"Cayman Islands\" /\>"}' value="KY">Cayman Islands</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/cf.png\" alt=\"Central African Republic\" /\>"}' value="CF">Central African Republic</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/td.png\" alt=\"Chad\" /\>"}' value="TD">Chad</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/cl.png\" alt=\"Chile\" /\>"}' value="CL">Chile</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/cn.png\" alt=\"China\" /\>"}' value="CN">China</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/cx.png\" alt=\"Christmas Island\" /\>"}' value="CX">Christmas Island</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/cc.png\" alt=\"Cocos (Keeling) Islands\" /\>"}' value="CC">Cocos (Keeling) Islands</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/co.png\" alt=\"Colombia\" /\>"}' value="CO">Colombia</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/km.png\" alt=\"Comoros\" /\>"}' value="KM">Comoros</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/ck.png\" alt=\"Cook Islands\" /\>"}' value="CK">Cook Islands</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/cr.png\" alt=\"Costa Rica\" /\>"}' value="CR">Costa Rica</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/hr.png\" alt=\"Croatia\" /\>"}' value="HR">Croatia</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/cu.png\" alt=\"Cuba\" /\>"}' value="CU">Cuba</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/cw.png\" alt=\"CuraÃ§ao\" /\>"}' value="CW">CuraÃ§ao</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/cy.png\" alt=\"Cyprus\" /\>"}' value="CY">Cyprus</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/cz.png\" alt=\"Czech Republic\" /\>"}' value="CZ">Czech Republic</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/ci.png\" alt="CÃ´te dIvoire\" /\>"}' value="CI">CÃ´te dIvoire</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/cd.png\" alt=\"Democratic Republic of the Congo\" /\>"}' value="CD">Democratic Republic of the Congo</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/dk.png\" alt=\"Denmark\" /\>"}' value="DK">Denmark</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/dj.png\" alt=\"Djibouti\" /\>"}' value="DJ">Djibouti</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/dm.png\" alt=\"Dominica\" /\>"}' value="DM">Dominica</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/do.png\" alt=\"Dominican Republic\" /\>"}' value="DO">Dominican Republic</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/ec.png\" alt=\"Ecuador\" /\>"}' value="EC">Ecuador</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/eg.png\" alt=\"Egypt\" /\>"}' value="EG">Egypt</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/sv.png\" alt=\"El Salvador\" /\>"}' value="SV">El Salvador</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/gb.png\" alt=\"England\" /\>"}' value="GB-ENG">England</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/gq.png\" alt=\"Equatorial Guinea\" /\>"}' value="GQ">Equatorial Guinea</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/er.png\" alt=\"Eritrea\" /\>"}' value="ER">Eritrea</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/ee.png\" alt=\"Estonia\" /\>"}' value="EE">Estonia</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/et.png\" alt=\"Ethiopia\" /\>"}' value="ET">Ethiopia</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/fk.png\" alt=\"Falkland Islands\" /\>"}' value="FK">Falkland Islands</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/fo.png\" alt=\"Faroe Islands\" /\>"}' value="FO">Faroe Islands</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/fm.png\" alt=\"Federated States of Micronesia\" /\>"}' value="FM">Federated States of Micronesia</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/fj.png\" alt=\"Fiji\" /\>"}' value="FJ">Fiji</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/fi.png\" alt=\"Finland\" /\>"}' value="FI">Finland</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/fr.png\" alt=\"France\" /\>"}' value="FR">France</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/gf.png\" alt=\"French Guiana\" /\>"}' value="GF">French Guiana</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/pf.png\" alt=\"French Polynesia\" /\>"}' value="PF">French Polynesia</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/tf.png\" alt=\"French Southern Territories\" /\>"}' value="TF">French Southern Territories</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/ga.png\" alt=\"Gabon\" /\>"}' value="GA">Gabon</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/gm.png\" alt=\"Gambia\" /\>"}' value="GM">Gambia</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/ge.png\" alt=\"Georgia\" /\>"}' value="GE">Georgia</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/de.png\" alt=\"Germany\" /\>"}' value="DE">Germany</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/gh.png\" alt=\"Ghana\" /\>"}' value="GH">Ghana</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/gi.png\" alt=\"Gibraltar\" /\>"}' value="GI">Gibraltar</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/gr.png\" alt=\"Greece\" /\>"}' value="GR">Greece</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/gl.png\" alt=\"Greenland\" /\>"}' value="GL">Greenland</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/gd.png\" alt=\"Grenada\" /\>"}' value="GD">Grenada</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/gp.png\" alt=\"Guadeloupe\" /\>"}' value="GP">Guadeloupe</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/gu.png\" alt=\"Guam\" /\>"}' value="GU">Guam</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/gt.png\" alt=\"Guatemala\" /\>"}' value="GT">Guatemala</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/gg.png\" alt=\"Guernsey\" /\>"}' value="GG">Guernsey</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/gn.png\" alt=\"Guinea\" /\>"}' value="GN">Guinea</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/gw.png\" alt=\"Guinea-Bissau\" /\>"}' value="GW">Guinea-Bissau</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/gy.png\" alt=\"Guyana\" /\>"}' value="GY">Guyana</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/ht.png\" alt=\"Haiti\" /\>"}' value="HT">Haiti</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/va.png\" alt=\"Holy See\" /\>"}' value="VA">Holy See</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/hn.png\" alt=\"Honduras\" /\>"}' value="HN">Honduras</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/hk.png\" alt=\"Hong Kong\" /\>"}' value="HK">Hong Kong</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/hu.png\" alt=\"Hungary\" /\>"}' value="HU">Hungary</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/is.png\" alt=\"Iceland\" /\>"}' value="IS">Iceland</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/in.png\" alt=\"India\" /\>"}' value="IN">India</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/id.png\" alt=\"Indonesia\" /\>"}' value="ID">Indonesia</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/ir.png\" alt=\"Iran (Islamic Republic of)\" /\>"}' value="IR">Iran (Islamic Republic of)</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/iq.png\" alt=\"Iraq\" /\>"}' value="IQ">Iraq</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/ie.png\" alt=\"Ireland\" /\>"}' value="IE">Ireland</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/im.png\" alt=\"Isle of Man\" /\>"}' value="IM">Isle of Man</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/il.png\" alt=\"Israel\" /\>"}' value="IL">Israel</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/it.png\" alt=\"Italy\" /\>"}' value="IT">Italy</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/jm.png\" alt=\"Jamaica\" /\>"}' value="JM">Jamaica</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/jp.png\" alt=\"Japan\" /\>"}' value="JP">Japan</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/je.png\" alt=\"Jersey\" /\>"}' value="JE">Jersey</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/jo.png\" alt=\"Jordan\" /\>"}' value="JO">Jordan</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/kz.png\" alt=\"Kazakhstan\" /\>"}' value="KZ">Kazakhstan</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/ke.png\" alt=\"Kenya\" /\>"}' value="KE">Kenya</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/ki.png\" alt=\"Kiribati\" /\>"}' value="KI">Kiribati</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/kw.png\" alt=\"Kuwait\" /\>"}' value="KW">Kuwait</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/kg.png\" alt=\"Kyrgyzstan\" /\>"}' value="KG">Kyrgyzstan</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/la.png\" alt=\"Laos\" /\>"}' value="LA">Laos</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/lv.png\" alt=\"Latvia\" /\>"}' value="LV">Latvia</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/lb.png\" alt=\"Lebanon\" /\>"}' value="LB">Lebanon</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/ls.png\" alt=\"Lesotho\" /\>"}' value="LS">Lesotho</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/lr.png\" alt=\"Liberia\" /\>"}' value="LR">Liberia</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/ly.png\" alt=\"Libya\" /\>"}' value="LY">Libya</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/li.png\" alt=\"Liechtenstein\" /\>"}' value="LI">Liechtenstein</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/lt.png\" alt=\"Lithuania\" /\>"}' value="LT">Lithuania</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/lu.png\" alt=\"Luxembourg\" /\>"}' value="LU">Luxembourg</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/mo.png\" alt=\"Macau\" /\>"}' value="MO">Macau</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/mg.png\" alt=\"Madagascar\" /\>"}' value="MG">Madagascar</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/mw.png\" alt=\"Malawi\" /\>"}' value="MW">Malawi</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/my.png\" alt=\"Malaysia\" /\>"}' value="MY">Malaysia</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/mv.png\" alt=\"Maldives\" /\>"}' value="MV">Maldives</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/ml.png\" alt=\"Mali\" /\>"}' value="ML">Mali</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/mt.png\" alt=\"Malta\" /\>"}' value="MT">Malta</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/mh.png\" alt=\"Marshall Islands\" /\>"}' value="MH">Marshall Islands</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/mq.png\" alt=\"Martinique\" /\>"}' value="MQ">Martinique</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/mr.png\" alt=\"Mauritania\" /\>"}' value="MR">Mauritania</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/mu.png\" alt=\"Mauritius\" /\>"}' value="MU">Mauritius</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/yt.png\" alt=\"Mayotte\" /\>"}' value="YT">Mayotte</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/mx.png\" alt=\"Mexico\" /\>"}' value="MX">Mexico</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/md.png\" alt=\"Moldova\" /\>"}' value="MD">Moldova</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/mc.png\" alt=\"Monaco\" /\>"}' value="MC">Monaco</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/mn.png\" alt=\"Mongolia\" /\>"}' value="MN">Mongolia</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/me.png\" alt=\"Montenegro\" /\>"}' value="ME">Montenegro</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/ms.png\" alt=\"Montserrat\" /\>"}' value="MS">Montserrat</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/ma.png\" alt=\"Morocco\" /\>"}' value="MA">Morocco</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/mz.png\" alt=\"Mozambique\" /\>"}' value="MZ">Mozambique</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/mm.png\" alt=\"Myanmar\" /\>"}' value="MM">Myanmar</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/na.png\" alt=\"Namibia\" /\>"}' value="NA">Namibia</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/nr.png\" alt=\"Nauru\" /\>"}' value="NR">Nauru</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/np.png\" alt=\"Nepal\" /\>"}' value="NP">Nepal</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/nl.png\" alt=\"Netherlands\" /\>"}' value="NL">Netherlands</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/nc.png\" alt=\"New Caledonia\" /\>"}' value="NC">New Caledonia</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/nz.png\" alt=\"New Zealand\" /\>"}' value="NZ">New Zealand</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/ni.png\" alt=\"Nicaragua\" /\>"}' value="NI">Nicaragua</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/ne.png\" alt=\"Niger\" /\>"}' value="NE">Niger</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/ng.png\" alt=\"Nigeria\" /\>"}' value="NG">Nigeria</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/nu.png\" alt=\"Niue\" /\>"}' value="NU">Niue</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/nf.png\" alt=\"Norfolk Island\" /\>"}' value="NF">Norfolk Island</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/kp.png\" alt=\"North Korea\" /\>"}' value="KP">North Korea</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/mk.png\" alt=\"North Macedonia\" /\>"}' value="MK">North Macedonia</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/gb.png\" alt=\"Northern Ireland\" /\>"}' value="GB-NIR">Northern Ireland</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/mp.png\" alt=\"Northern Mariana Islands\" /\>"}' value="MP">Northern Mariana Islands</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/no.png\" alt=\"Norway\" /\>"}' value="NO">Norway</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/om.png\" alt=\"Oman\" /\>"}' value="OM">Oman</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/pk.png\" alt=\"Pakistan\" /\>"}' value="PK">Pakistan</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/pw.png\" alt=\"Palau\" /\>"}' value="PW">Palau</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/pa.png\" alt=\"Panama\" /\>"}' value="PA">Panama</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/pg.png\" alt=\"Papua New Guinea\" /\>"}' value="PG">Papua New Guinea</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/py.png\" alt=\"Paraguay\" /\>"}' value="PY">Paraguay</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/pe.png\" alt=\"Peru\" /\>"}' value="PE">Peru</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/ph.png\" alt=\"Philippines\" /\>"}' value="PH">Philippines</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/pn.png\" alt=\"Pitcairn\" /\>"}' value="PN">Pitcairn</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/pl.png\" alt=\"Poland\" /\>"}' value="PL">Poland</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/pt.png\" alt=\"Portugal\" /\>"}' value="PT">Portugal</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/pr.png\" alt=\"Puerto Rico\" /\>"}' value="PR">Puerto Rico</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/qa.png\" alt=\"Qatar\" /\>"}' value="QA">Qatar</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/cg.png\" alt=\"Republic of the Congo\" /\>"}' value="CG">Republic of the Congo</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/ro.png\" alt=\"Romania\" /\>"}' value="RO">Romania</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/ru.png\" alt=\"Russia\" /\>"}' value="RU">Russia</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/rw.png\" alt=\"Rwanda\" /\>"}' value="RW">Rwanda</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/re.png\" alt=\"RÃ©union\" /\>"}' value="RE">RÃ©union</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/bl.png\" alt=\"Saint BarthÃ©lemy\" /\>"}' value="BL">Saint BarthÃ©lemy</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/sh.png\" alt=\"Saint Helena, Ascension and Tristan da Cunha\" /\>"}' value="SH">Saint Helena, Ascension and Tristan da Cunha</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/kn.png\" alt=\"Saint Kitts and Nevis\" /\>"}' value="KN">Saint Kitts and Nevis</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/lc.png\" alt=\"Saint Lucia\" /\>"}' value="LC">Saint Lucia</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/mf.png\" alt=\"Saint Martin\" /\>"}' value="MF">Saint Martin</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/pm.png\" alt=\"Saint Pierre and Miquelon\" /\>"}' value="PM">Saint Pierre and Miquelon</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/vc.png\" alt=\"Saint Vincent and the Grenadines\" /\>"}' value="VC">Saint Vincent and the Grenadines</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/ws.png\" alt=\"Samoa\" /\>"}' value="WS">Samoa</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/sm.png\" alt=\"San Marino\" /\>"}' value="SM">San Marino</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/st.png\" alt=\"Sao Tome and Principe\" /\>"}' value="ST">Sao Tome and Principe</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/sa.png\" alt=\"Saudi Arabia\" /\>"}' value="SA">Saudi Arabia</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/gb.png\" alt=\"Scotland\" /\>"}' value="GB-SCT">Scotland</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/sn.png\" alt=\"Senegal\" /\>"}' value="SN">Senegal</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/rs.png\" alt=\"Serbia\" /\>"}' value="RS">Serbia</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/sc.png\" alt=\"Seychelles\" /\>"}' value="SC">Seychelles</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/sl.png\" alt=\"Sierra Leone\" /\>"}' value="SL">Sierra Leone</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/sg.png\" alt=\"Singapore\" /\>"}' value="SG">Singapore</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/sx.png\" alt=\"Sint Maarten\" /\>"}' value="SX">Sint Maarten</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/sk.png\" alt=\"Slovakia\" /\>"}' value="SK">Slovakia</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/si.png\" alt=\"Slovenia\" /\>"}' value="SI">Slovenia</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/sb.png\" alt=\"Solomon Islands\" /\>"}' value="SB">Solomon Islands</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/so.png\" alt=\"Somalia\" /\>"}' value="SO">Somalia</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/za.png\" alt=\"South Africa\" /\>"}' value="ZA">South Africa</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/gs.png\" alt=\"South Georgia and the South Sandwich Islands\" /\>"}' value="GS">South Georgia and the South Sandwich Islands</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/kr.png\" alt=\"South Korea\" /\>"}' value="KR">South Korea</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/ss.png\" alt=\"South Sudan\" /\>"}' value="SS">South Sudan</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/es.png\" alt=\"Spain\" /\>"}' value="ES">Spain</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/lk.png\" alt=\"Sri Lanka\" /\>"}' value="LK">Sri Lanka</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/ps.png\" alt=\"State of Palestine\" /\>"}' value="PS">State of Palestine</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/sd.png\" alt=\"Sudan\" /\>"}' value="SD">Sudan</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/sr.png\" alt=\"Suriname\" /\>"}' value="SR">Suriname</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/sj.png\" alt=\"Svalbard and Jan Mayen\" /\>"}' value="SJ">Svalbard and Jan Mayen</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/sz.png\" alt=\"Swaziland\" /\>"}' value="SZ">Swaziland</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/se.png\" alt=\"Sweden\" /\>"}' value="SE">Sweden</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/ch.png\" alt=\"Switzerland\" /\>"}' value="CH">Switzerland</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/sy.png\" alt=\"Syrian Arab Republic\" /\>"}' value="SY">Syrian Arab Republic</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/tw.png\" alt=\"Taiwan\" /\>"}' value="TW">Taiwan</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/tj.png\" alt=\"Tajikistan\" /\>"}' value="TJ">Tajikistan</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/tz.png\" alt=\"Tanzania\" /\>"}' value="TZ">Tanzania</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/th.png\" alt=\"Thailand\" /\>"}' value="TH">Thailand</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/tl.png\" alt=\"Timor-Leste\" /\>"}' value="TL">Timor-Leste</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/tg.png\" alt=\"Togo\" /\>"}' value="TG">Togo</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/tk.png\" alt=\"Tokelau\" /\>"}' value="TK">Tokelau</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/to.png\" alt=\"Tonga\" /\>"}' value="TO">Tonga</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/tt.png\" alt=\"Trinidad and Tobago\" /\>"}' value="TT">Trinidad and Tobago</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/tn.png\" alt=\"Tunisia\" /\>"}' value="TN">Tunisia</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/tr.png\" alt=\"Turkey\" /\>"}' value="TR">Turkey</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/tm.png\" alt=\"Turkmenistan\" /\>"}' value="TM">Turkmenistan</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/tc.png\" alt=\"Turks and Caicos Islands\" /\>"}' value="TC">Turks and Caicos Islands</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/tv.png\" alt=\"Tuvalu\" /\>"}' value="TV">Tuvalu</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/ug.png\" alt=\"Uganda\" /\>"}' value="UG">Uganda</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/ua.png\" alt=\"Ukraine\" /\>"}' value="UA">Ukraine</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/ae.png\" alt=\"United Arab Emirates\" /\>"}' value="AE">United Arab Emirates</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/gb.png\" alt=\"United Kingdom\" /\>"}' value="GB">United Kingdom</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/um.png\" alt=\"United States Minor Outlying Islands\" /\>"}' value="UM">United States Minor Outlying Islands</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/us.png\" alt=\"United States of America\" /\>"}' selected value="US">United States of America</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/uy.png\" alt=\"Uruguay\" /\>"}' value="UY">Uruguay</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/uz.png\" alt=\"Uzbekistan\" /\>"}' value="UZ">Uzbekistan</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/vu.png\" alt=\"Vanuatu\" /\>"}' value="VU">Vanuatu</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/ve.png\" alt=\"Venezuela (Bolivarian Republic of)\" /\>"}' value="VE">Venezuela (Bolivarian Republic of)</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/vn.png\" alt=\"Vietnam\" /\>"}' value="VN">Vietnam</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/vg.png\" alt=\"Virgin Islands (British)\" /\>"}' value="VG">Virgin Islands (British)</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/vi.png\" alt=\"Virgin Islands (U.S.)\" /\>"}' value="VI">Virgin Islands (U.S.)</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/gb.png\" alt=\"Wales\" /\>"}' value="GB-WLS">Wales</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/wf.png\" alt=\"Wallis and Futuna\" /\>"}' value="WF">Wallis and Futuna</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/eh.png\" alt=\"Western Sahara\" /\>"}' value="EH">Western Sahara</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/ye.png\" alt=\"Yemen\" /\>"}' value="YE">Yemen</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/zm.png\" alt=\"Zambia\" /\>"}' value="ZM">Zambia</option>

                          <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/zw.png\" alt=\"Zimbabwe\" /\>"}' value="ZW">Zimbabwe</option>

                        </select>

                        <button aria-expanded="false" className="hs-select-disabled:pointer-events-none hs-select-disabled:opacity-50 relative dvh79 h2il3 nhp2m flex my9gz sqexa w-full cursor-pointer s6i1l mak94 x3ljb k0ser edpyz m4rra yymkp focus:outline-hidden ajd3x v02ii xyucr" type="button">

                          <span className="flex" data-icon="">

                            <img alt="United States of America" className="inline-block x215h nj29a" src="./public/images/us.png" />

                          </span>

                          <span className="c4t4j truncate" data-title="">United States of America</span>

                        </button>

                        <div className="absolute ue5ra u7uug cursor-pointer -translate-y-1/2">

                          <svg className="y6rh0 x215h f1ztf" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                            <path d="m7 15 5 5 5-5" />

                            <path d="m7 9 5-5 5 5" />

                          </svg>

                        </div>

                      </div>

                    </div>

                  </div>

                  {/* End Select Input */}

                  {/* Select Input */}

                  <div>

                    <label className="block wgwtz yymkp at2zb c4t4j">Currency</label>

                    {/* Select */}

                    <div className="relative">

                      <div className="hs-select relative">

                        <select className="hidden" data-hs-select='{"placeholder": "Select currency","hasSearch": true,"searchPlaceholder": "Select currency","searchClasses": "k85d4 utq7k aimp4 block w-full rbu8c robkw mjfwa edpyz c4t4j gzwp4 ajd3x jobdj","searchWrapperClasses": "mbl39 ltybu -mx-1 qyrcd bq7k1","toggleTag": "\<button type=\"button\" aria-expanded=\"false\"\>\<span class=\"flex \" data-icon\>\</span\>\<span class=\"c4t4j \" data-title\>\</span\>\</button\>","toggleClasses": "hs-select-disabled:pointer-events-none hs-select-disabled:opacity-50 relative dvh79 h2il3 nhp2m flex my9gz sqexa w-full cursor-pointer s6i1l mak94 x3ljb k0ser edpyz m4rra yymkp focus:outline-hidden ajd3x v02ii xyucr","dropdownClasses": "jh822 hripi i0yn8 v5pll space-y-0.5 hh3zb w-full overflow-hidden overflow-y-auto mbl39 mak94 bdwjq ictpa p6d5j [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:rounded-none [&::-webkit-scrollbar-track]:bg-scrollbar-track [&::-webkit-scrollbar-thumb]:bg-scrollbar-thumb","optionClasses": "hs-selected:bg-select-item-active abuy9 cti9j w-full yymkp l8tbu cursor-pointer o6yko edpyz focus:outline-hidden rpqlg","optionTemplate": "\<div\>\<div class=\"flex items-center \"\>\<div class=\"uuoi7 \" data-icon\>\</div\>\<div class=\"c4t4j \" data-title\>\</div\>\</div\>\</div\>","extraMarkup": "\<div class=\"absolute ue5ra u7uug cursor-pointer -translate-y-1/2 \"\>\<svg class=\"y6rh0 x215h f1ztf \" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"\>\<path d=\"m7 15 5 5 5-5\"/\>\<path d=\"m7 9 5-5 5 5\"/\>\</svg\>\</div\>","dropdownScope": "window","viewport": "#hs-pro-shnlm-body"}' style={{ display: "none" }}>

                          <option value="">Choose</option>

                          <option selected value="USD">USD</option>

                          <option value="AED">AED</option>

                          <option value="AFN">AFN</option>

                          <option value="ALL">ALL</option>

                          <option value="AMD">AMD</option>

                          <option value="ANG">ANG</option>

                          <option value="AOA">AOA</option>

                          <option value="ARS">ARS</option>

                          <option value="AUD">AUD</option>

                          <option value="AWG">AWG</option>

                          <option value="AZN">AZN</option>

                          <option value="BAM">BAM</option>

                          <option value="BBD">BBD</option>

                          <option value="BDT">BDT</option>

                          <option value="BGN">BGN</option>

                          <option value="BIF">BIF</option>

                          <option value="BMD">BMD</option>

                          <option value="BND">BND</option>

                          <option value="BOB">BOB</option>

                          <option value="BRL">BRL</option>

                          <option value="BSD">BSD</option>

                          <option value="BWP">BWP</option>

                          <option value="BZD">BZD</option>

                          <option value="CAD">CAD</option>

                          <option value="CDF">CDF</option>

                          <option value="CHF">CHF</option>

                          <option value="CLP">CLP</option>

                          <option value="CNY">CNY</option>

                          <option value="COP">COP</option>

                          <option value="CRC">CRC</option>

                          <option value="CVE">CVE</option>

                          <option value="CZK">CZK</option>

                          <option value="DJF">DJF</option>

                          <option value="DKK">DKK</option>

                          <option value="DOP">DOP</option>

                          <option value="DZD">DZD</option>

                          <option value="EGP">EGP</option>

                          <option value="ETB">ETB</option>

                          <option value="EUR">EUR</option>

                          <option value="FJD">FJD</option>

                          <option value="FKP">FKP</option>

                          <option value="GBP">GBP</option>

                          <option value="GEL">GEL</option>

                          <option value="GIP">GIP</option>

                          <option value="GMD">GMD</option>

                          <option value="GNF">GNF</option>

                          <option value="GTQ">GTQ</option>

                          <option value="GYD">GYD</option>

                          <option value="HKD">HKD</option>

                          <option value="HNL">HNL</option>

                          <option value="HRK">HRK</option>

                          <option value="HTG">HTG</option>

                          <option value="HUF">HUF</option>

                          <option value="IDR">IDR</option>

                          <option value="ILS">ILS</option>

                          <option value="INR">INR</option>

                          <option value="ISK">ISK</option>

                          <option value="JMD">JMD</option>

                          <option value="JPY">JPY</option>

                          <option value="KES">KES</option>

                          <option value="KGS">KGS</option>

                          <option value="KHR">KHR</option>

                          <option value="KMF">KMF</option>

                          <option value="KRW">KRW</option>

                          <option value="KYD">KYD</option>

                          <option value="KZT">KZT</option>

                          <option value="LAK">LAK</option>

                          <option value="LBP">LBP</option>

                          <option value="LKR">LKR</option>

                          <option value="LRD">LRD</option>

                          <option value="LSL">LSL</option>

                          <option value="MAD">MAD</option>

                          <option value="MDL">MDL</option>

                          <option value="MGA">MGA</option>

                          <option value="MKD">MKD</option>

                          <option value="MMK">MMK</option>

                          <option value="MNT">MNT</option>

                          <option value="MOP">MOP</option>

                          <option value="MRO">MRO</option>

                          <option value="MUR">MUR</option>

                          <option value="MVR">MVR</option>

                          <option value="MWK">MWK</option>

                          <option value="MXN">MXN</option>

                          <option value="MYR">MYR</option>

                          <option value="MZN">MZN</option>

                          <option value="NAD">NAD</option>

                          <option value="NGN">NGN</option>

                          <option value="NIO">NIO</option>

                          <option value="NOK">NOK</option>

                          <option value="NPR">NPR</option>

                          <option value="NZD">NZD</option>

                          <option value="PAB">PAB</option>

                          <option value="PEN">PEN</option>

                          <option value="PGK">PGK</option>

                          <option value="PHP">PHP</option>

                          <option value="PKR">PKR</option>

                          <option value="PLN">PLN</option>

                          <option value="PYG">PYG</option>

                          <option value="QAR">QAR</option>

                          <option value="RON">RON</option>

                          <option value="RSD">RSD</option>

                          <option value="RUB">RUB</option>

                          <option value="RWF">RWF</option>

                          <option value="SAR">SAR</option>

                          <option value="SBD">SBD</option>

                          <option value="SCR">SCR</option>

                          <option value="SEK">SEK</option>

                          <option value="SGD">SGD</option>

                          <option value="SHP">SHP</option>

                          <option value="SLL">SLL</option>

                          <option value="SOS">SOS</option>

                          <option value="SRD">SRD</option>

                          <option value="STD">STD</option>

                          <option value="SZL">SZL</option>

                          <option value="THB">THB</option>

                          <option value="TJS">TJS</option>

                          <option value="TOP">TOP</option>

                          <option value="TRY">TRY</option>

                          <option value="TTD">TTD</option>

                          <option value="TWD">TWD</option>

                          <option value="TZS">TZS</option>

                          <option value="UAH">UAH</option>

                          <option value="UGX">UGX</option>

                          <option value="UYU">UYU</option>

                          <option value="UZS">UZS</option>

                          <option value="VND">VND</option>

                          <option value="VUV">VUV</option>

                          <option value="WST">WST</option>

                          <option value="XAF">XAF</option>

                          <option value="XCD">XCD</option>

                          <option value="XOF">XOF</option>

                          <option value="XPF">XPF</option>

                          <option value="YER">YER</option>

                          <option value="ZAR">ZAR</option>

                          <option value="ZMW">ZMW</option>

                        </select>

                        <button aria-expanded="false" className="hs-select-disabled:pointer-events-none hs-select-disabled:opacity-50 relative dvh79 h2il3 nhp2m flex my9gz sqexa w-full cursor-pointer s6i1l mak94 x3ljb k0ser edpyz m4rra yymkp focus:outline-hidden ajd3x v02ii xyucr" type="button">

                          <span className="flex hidden" data-icon="" />

                          <span className="c4t4j truncate" data-title="">USD</span>

                        </button>

                        <div className="absolute ue5ra u7uug cursor-pointer -translate-y-1/2">

                          <svg className="y6rh0 x215h f1ztf" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                            <path d="m7 15 5 5 5-5" />

                            <path d="m7 9 5-5 5 5" />

                          </svg>

                        </div>

                      </div>

                    </div>

                  </div>

                  {/* End Select Input */}

                  <p className="text-[13px] f1ztf">

                    By continuing, you accept the

                    <a className="f1ztf a8v2i carpj cihbd focus:outline-hidden hj22m" href="/product-listing#">

                      Terms and Conditions

                    </a>

                    of your chosen country or region.

                  </p>

                </div>

              </div>

              {/* End Body */}

              {/* Footer */}

              <div className="uilco qqy1w s7rj7 ws8vo flex flex-col osjzw">

                <button aria-expanded="false" className="dvh79 cti9j w-full inline-flex lp3ls items-center my9gz yymkp at2zb edpyz z0w76 mak94 dzdw5 cncwr wqd6j disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden k4bjs" data-hs-overlay="#hs-pro-shnrsm" type="button">

                  Accept

                </button>

                <div className="rm4xc">

                  <button aria-expanded="false" className="dvh79 cti9j w-full inline-flex lp3ls items-center i220p yymkp at2zb edpyz s6i1l mak94 x3ljb k0ser cirj5 bnjlx disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden d298d" data-hs-overlay="#hs-pro-shnrsm" type="button">

                    Cancel

                  </button>

                </div>

              </div>

              {/* End Footer */}

            </div>

          </div>

        </div>

        {/* End Regional Settings Modal */}



        {/* Feedback Modal */}

        <div aria-labelledby="hs-pro-shwrm-label" className="hs-overlay hidden e9n2b fixed bq7k1 i1rbz jh822 overflow-x-hidden overflow-y-auto [--close-when-click-inside:true] rlfos" id="hs-pro-shwrm" role="dialog" tabIndex={-1}>

          <div className="hs-overlay-open:mt-7 hs-overlay-open:opacity-100 hs-overlay-open:duration-500 w6z91 opacity-0 gj74m bfnp5 yvm7p sm:w-full ru4cv sm:mx-auto h-[calc(100%-56px)] min-h-[calc(100%-56px)] flex items-center">

            <div className="w-full q1z22 relative overflow-hidden flex flex-col wzndj mak94 xz9o5 ictpa pointer-events-auto p6d5j">

              {/* Header */}

              <div className="xxt8a pf6kx a37oj flex g86xu items-center e1azp u03j1">

                <h3 className="at2zb c4t4j" id="hs-pro-shwrm-label">Send feedback</h3>

                <button aria-expanded="false" aria-label="Close" className="uev8b y6rh0 flex lp3ls items-center my9gz nj29a mak94 ijai8 nck10 c4t4j b72le disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden h6ry8" data-hs-overlay="#hs-pro-shwrm" type="button">

                  <span className="rfrdb">Close</span>

                  <svg className="y6rh0 x215h" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                    <path d="M18 6 6 18" />

                    <path d="m6 6 12 12" />

                  </svg>

                </button>

              </div>

              {/* End Header */}

              {/* Body */}

              <div className="overflow-y-auto [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:rounded-none [&::-webkit-scrollbar-track]:bg-scrollbar-track [&::-webkit-scrollbar-thumb]:bg-scrollbar-thumb">

                <div className="uilco h4905 s7rj7 b64rv space-y-6">

                  {/* Select */}

                  <div>

                    <label className="block wgwtz yymkp at2zb c4t4j">What would you like to tell us about?</label>

                    {/* Checkbox Grid */}

                    <div className="tex4h nt9ka oskez">

                      {/* Checkbox */}

                      <label className="ltybu cvj0s m859b flex flex-col lp3ls items-center sm:text-[13px] rm4xc s6i1l k0ser mak94 x3ljb bax7d vo967 wtype cursor-pointer edpyz" htmlFor="hs-pro-shwrvtgri1">

                        <input className="hidden" id="hs-pro-shwrvtgri1" name="hs-pro-shwrvtgri" type="radio" value="@@title" />

                        <svg className="y6rh0 mxukx mx-auto" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                          <rect height="16" rx="2" width="20" x="2" y="4" />

                          <path d="M6 8h.01" />

                          <path d="M10 8h.01" />

                          <path d="M14 8h.01" />

                        </svg>

                        <span className="block vbvcb">Preline Website</span>

                      </label>

                      {/* End Checkbox */}

                      {/* Checkbox */}

                      <label className="ltybu cvj0s m859b flex flex-col lp3ls items-center sm:text-[13px] rm4xc s6i1l k0ser mak94 x3ljb bax7d vo967 wtype cursor-pointer edpyz" htmlFor="hs-pro-shwrvtgri2">

                        <input className="hidden" id="hs-pro-shwrvtgri2" name="hs-pro-shwrvtgri" type="radio" value="@@title" />

                        <svg className="y6rh0 mxukx mx-auto" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                          <path d="M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z" />

                          <path d="M21 16v2a4 4 0 0 1-4 4h-5" />

                        </svg>

                        <span className="block vbvcb">Customer Service</span>

                      </label>

                      {/* End Checkbox */}

                      {/* Checkbox */}

                      <label className="ltybu cvj0s m859b flex flex-col lp3ls items-center sm:text-[13px] rm4xc s6i1l k0ser mak94 x3ljb bax7d vo967 wtype cursor-pointer edpyz" htmlFor="hs-pro-shwrvtgri3">

                        <input className="hidden" id="hs-pro-shwrvtgri3" name="hs-pro-shwrvtgri" type="radio" value="@@title" />

                        <svg className="y6rh0 mxukx mx-auto" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                          <path d="M18 8c0 3.613-3.869 7.429-5.393 8.795a1 1 0 0 1-1.214 0C9.87 15.429 6 11.613 6 8a6 6 0 0 1 12 0" />

                          <circle cx="12" cy="8" r="2" />

                          <path d="M8.714 14h-3.71a1 1 0 0 0-.948.683l-2.004 6A1 1 0 0 0 3 22h18a1 1 0 0 0 .948-1.316l-2-6a1 1 0 0 0-.949-.684h-3.712" />

                        </svg>

                        <span className="block vbvcb">Our Store</span>

                      </label>

                      {/* End Checkbox */}

                    </div>

                    {/* End Checkbox Grid */}

                  </div>

                  {/* End Select */}

                  {/* Select */}

                  <div>

                    <label className="block wgwtz yymkp at2zb c4t4j">How easy was it to accomplish that goal?</label>

                    {/* Checkbox Grid */}

                    <div className="tex4h ld6qx g26qa ocxlb">

                      {/* Checkbox */}

                      <label className="ltybu cvj0s m859b flex flex-col lp3ls items-center sm:text-[13px] rm4xc s6i1l k0ser mak94 x3ljb bax7d vo967 wtype cursor-pointer edpyz" htmlFor="hs-pro-shwrvtgre1">

                        <input className="hidden" id="hs-pro-shwrvtgre1" name="hs-pro-shwrvtgre" type="radio" value="@@title" />

                        <span className="block p3x4c taweu">ðŸ˜ </span>

                        Awful

                      </label>

                      {/* End Checkbox */}

                      {/* Checkbox */}

                      <label className="ltybu cvj0s m859b flex flex-col lp3ls items-center sm:text-[13px] rm4xc s6i1l k0ser mak94 x3ljb bax7d vo967 wtype cursor-pointer edpyz" htmlFor="hs-pro-shwrvtgre2">

                        <input className="hidden" id="hs-pro-shwrvtgre2" name="hs-pro-shwrvtgre" type="radio" value="@@title" />

                        <span className="block p3x4c taweu">ðŸ™</span>

                        Bad

                      </label>

                      {/* End Checkbox */}

                      {/* Checkbox */}

                      <label className="ltybu cvj0s m859b flex flex-col lp3ls items-center sm:text-[13px] rm4xc s6i1l k0ser mak94 x3ljb bax7d vo967 wtype cursor-pointer edpyz" htmlFor="hs-pro-shwrvtgre3">

                        <input className="hidden" id="hs-pro-shwrvtgre3" name="hs-pro-shwrvtgre" type="radio" value="@@title" />

                        <span className="block p3x4c taweu">ðŸ™‚</span>

                        Okay

                      </label>

                      {/* End Checkbox */}

                      {/* Checkbox */}

                      <label className="ltybu cvj0s m859b flex flex-col lp3ls items-center sm:text-[13px] rm4xc s6i1l k0ser mak94 x3ljb bax7d vo967 wtype cursor-pointer edpyz" htmlFor="hs-pro-shwrvtgre4">

                        <input className="hidden" id="hs-pro-shwrvtgre4" name="hs-pro-shwrvtgre" type="radio" value="@@title" />

                        <span className="block p3x4c taweu">ðŸ˜ƒ</span>

                        Good

                      </label>

                      {/* End Checkbox */}

                      {/* Checkbox */}

                      <label className="ltybu cvj0s m859b flex flex-col lp3ls items-center sm:text-[13px] rm4xc s6i1l k0ser mak94 x3ljb bax7d vo967 wtype cursor-pointer edpyz" htmlFor="hs-pro-shwrvtgre5">

                        <input className="hidden" id="hs-pro-shwrvtgre5" name="hs-pro-shwrvtgre" type="radio" value="@@title" />

                        <span className="block p3x4c taweu">ðŸ˜</span>

                        Great

                      </label>

                      {/* End Checkbox */}

                    </div>

                    {/* End Checkbox Grid */}

                  </div>

                  {/* End Select */}

                  {/* Rating */}

                  <div>

                    <label className="block wgwtz yymkp at2zb c4t4j">How was your experience?</label>

                    {/* Rating */}

                    <div className="flex flex-row-reverse r49qf items-center azl7k">

                      <input className="peer -ms-7 mxukx robkw ebn8b dz341 cursor-pointer p4hxt checked:bg-none z4zq7 jw8en qgcqn" id="hs-pro-shfdr-1" name="hs-pro-shfdr" type="radio" value="1" />

                      <label className="peer-checked:text-primary-checked peer-hover:text-primary-checked x52xx rlfos" htmlFor="hs-pro-shfdr-1">

                        <svg className="y6rh0 mxukx" fill="currentColor" height="24" stroke="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />

                        </svg>

                      </label>

                      <input className="peer -ms-7 mxukx robkw ebn8b dz341 cursor-pointer p4hxt checked:bg-none z4zq7 jw8en qgcqn" id="hs-pro-shfdr-2" name="hs-pro-shfdr" type="radio" value="2" />

                      <label className="peer-checked:text-primary-checked peer-hover:text-primary-checked x52xx rlfos" htmlFor="hs-pro-shfdr-2">

                        <svg className="y6rh0 mxukx" fill="currentColor" height="24" stroke="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />

                        </svg>

                      </label>

                      <input className="peer -ms-7 mxukx robkw ebn8b dz341 cursor-pointer p4hxt checked:bg-none z4zq7 jw8en qgcqn" id="hs-pro-shfdr-3" name="hs-pro-shfdr" type="radio" value="3" />

                      <label className="peer-checked:text-primary-checked peer-hover:text-primary-checked x52xx rlfos" htmlFor="hs-pro-shfdr-3">

                        <svg className="y6rh0 mxukx" fill="currentColor" height="24" stroke="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />

                        </svg>

                      </label>

                      <input className="peer -ms-7 mxukx robkw ebn8b dz341 cursor-pointer p4hxt checked:bg-none z4zq7 jw8en qgcqn" id="hs-pro-shfdr-4" name="hs-pro-shfdr" type="radio" value="4" />

                      <label className="peer-checked:text-primary-checked peer-hover:text-primary-checked x52xx rlfos" htmlFor="hs-pro-shfdr-4">

                        <svg className="y6rh0 mxukx" fill="currentColor" height="24" stroke="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />

                        </svg>

                      </label>

                      <input className="peer -ms-7 mxukx robkw ebn8b dz341 cursor-pointer p4hxt checked:bg-none z4zq7 jw8en qgcqn" id="hs-pro-shfdr-5" name="hs-pro-shfdr" type="radio" value="5" />

                      <label className="peer-checked:text-primary-checked peer-hover:text-primary-checked x52xx rlfos" htmlFor="hs-pro-shfdr-5">

                        <svg className="y6rh0 mxukx" fill="currentColor" height="24" stroke="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />

                        </svg>

                      </label>

                    </div>

                    {/* End Rating */}

                  </div>

                  {/* End Rating */}

                  {/* Select */}

                  <div>

                    <label className="block wgwtz yymkp at2zb c4t4j">What brought you to our site today?</label>

                    {/* Select */}

                    <div className="relative">

                      <div className="hs-select relative">

                        <select className="hidden" data-hs-select='{"placeholder": "Select a reason","toggleTag": "\<button type=\"button\" aria-expanded=\"false\"\>\</button\>","toggleClasses": "hs-select-disabled:pointer-events-none hs-select-disabled:opacity-50 relative dvh79 h2il3 nhp2m flex my9gz sqexa w-full cursor-pointer s6i1l mak94 x3ljb k0ser edpyz m4rra yymkp focus:outline-hidden ajd3x v02ii jobdj","dropdownClasses": "jh822 hripi i0yn8 space-y-0.5 hh3zb w-full overflow-hidden overflow-y-auto mbl39 mak94 bdwjq ictpa p6d5j [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:rounded-none [&::-webkit-scrollbar-track]:bg-scrollbar-track [&::-webkit-scrollbar-thumb]:bg-scrollbar-thumb","optionClasses": "hs-selected:bg-select-item-active abuy9 cti9j w-full yymkp l8tbu cursor-pointer o6yko edpyz focus:outline-hidden rpqlg","extraMarkup": "\<div class=\"absolute ue5ra u7uug cursor-pointer -translate-y-1/2 \"\>\<svg class=\"y6rh0 x215h f1ztf \" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"\>\<path d=\"m7 15 5 5 5-5\"/\>\<path d=\"m7 9 5-5 5 5\"/\>\</svg\>\</div\>","dropdownScope": "window"}' style={{ display: "none" }}>

                          <option value="">Choose</option>

                          <option>Discover new arrivals</option>

                          <option>Find a specific item</option>

                          <option>Compare products (features, size, price)</option>

                          <option>Check out special offers</option>

                          <option>Plan an in-store visit</option>

                          <option>Reach out for customer support</option>

                          <option>Other reasons</option>

                        </select>

                        <button aria-expanded="false" className="hs-select-disabled:pointer-events-none hs-select-disabled:opacity-50 relative dvh79 h2il3 nhp2m flex my9gz sqexa w-full cursor-pointer s6i1l mak94 x3ljb k0ser edpyz m4rra yymkp focus:outline-hidden ajd3x v02ii jobdj" type="button">

                          <span className="truncate">Select a reason</span>

                        </button>

                        <div className="absolute ue5ra u7uug cursor-pointer -translate-y-1/2">

                          <svg className="y6rh0 x215h f1ztf" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                            <path d="m7 15 5 5 5-5" />

                            <path d="m7 9 5-5 5 5" />

                          </svg>

                        </div>

                      </div>

                    </div>

                    {/* End Select */}

                  </div>

                  {/* End Select */}

                  {/* Input */}

                  <div>

                    <label className="block wgwtz yymkp at2zb c4t4j" htmlFor="hs-pro-shfmt">Comments</label>

                    <textarea className="dvh79 cti9j block w-full s6i1l x3ljb edpyz rbu8c c4t4j gzwp4 ajd3x jobdj disabled:opacity-50 disabled:pointer-events-none" id="hs-pro-shfmt" rows={3} />

                  </div>

                  {/* End Input */}

                  <p className="m859b f1ztf">

                    While we appreciate your feedback, we're not equipped to handle support requests here. For product or service help, please use our official

                    <a className="at2zb c4t4j carpj a8v2i bz0ic focus:outline-hidden ti70c" href="https://preline.co/pro/shop/help.html">

                      contact methods.

                    </a>

                  </p>

                </div>

              </div>

              {/* End Body */}

              {/* Footer */}

              <div className="uilco s7rj7 flex flex-col osjzw">

                <button aria-expanded="false" className="dvh79 cti9j w-full inline-flex lp3ls items-center my9gz yymkp at2zb edpyz z0w76 mak94 dzdw5 cncwr wqd6j disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden cw5w5" data-hs-overlay="#hs-pro-shwrm" type="button">

                  Submit feedback

                </button>

              </div>

              {/* End Footer */}

            </div>

          </div>

        </div>

        {/* End Feedback Modal */}



        {/* Cart Offcanvas */}

        <div aria-labelledby="hs-pro-shco-label" className="hs-overlay hs-overlay-open:translate-x-0 hidden cjsle fixed bq7k1 m8htk bfnp5 d5ksw l8hgh e9n2b spgdj jh822 flex flex-col wzndj mak94 xz9o5" id="hs-pro-shco" role="dialog" tabIndex={-1}>

          {/* Header */}

          <div className="dvh79 pf6kx flex g86xu items-center e1azp u03j1">

            <h3 className="at2zb c4t4j" id="hs-pro-shco-label">Cart (3 items)</h3>

            <button aria-expanded="false" aria-label="Close" className="k85d4 o8oua inline-flex lp3ls items-center jdzig nj29a s6i1l mak94 x3ljb m859b c4t4j bnjlx focus:outline-hidden d298d disabled:opacity-50 disabled:pointer-events-none" data-hs-overlay="#hs-pro-shco" type="button">

              <span className="hidden lg:block">Esc</span>

              <span className="block lg:hidden">Close</span>

              <svg className="y6rh0 x215h" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                <path d="M18 6 6 18" />

                <path d="m6 6 12 12" />

              </svg>

            </button>

          </div>

          {/* End Header */}

          {/* Body */}

          <div className="nm4j1 overflow-y-auto overflow-hidden [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:rounded-none [&::-webkit-scrollbar-track]:bg-scrollbar-track [&::-webkit-scrollbar-thumb]:bg-scrollbar-thumb">

            {/* Alert */}

            <div aria-labelledby="hs-pro-shfshal-label" className="xxt8a pf6kx relative overflow-hidden sypgj nrnm1 psbed js926 mgjky dark:from-orange-800 dark:via-purple-800 dark:to-indigo-800" role="alert" tabIndex={-1}>

              <h4 className="at2zb k0ser" id="hs-pro-shfshal-label">Free shipping on orders over $50</h4>

              <p className="liwkv m859b f1ztf">

                <a className="at2zb m859b k0ser carpj a8v2i bz0ic focus:outline-hidden ti70c" href="/login">Log In</a>

                or

                <a className="at2zb m859b k0ser carpj a8v2i bz0ic focus:outline-hidden ti70c" href="/create-account">Register</a>

              </p>

            </div>

            {/* End Alert */}

            <div className="uilco space-y-7">

              {/* Item */}

              <div className="hs-removing:opacity-0 d5ksw flex haw2c" id="hs-pro-shcopci1">

                <div className="relative">

                  <img alt="Product Image" className="y6rh0 cr96u aruvj fy2yn edpyz" src="./public/images/photo-1699595749116-33a4a869503c(2)" />

                  <div className="absolute bq7k1 m8htk nnhrf o3j93 rai17">

                    <button className="optiv flex lp3ls items-center jdzig nj29a m859b s6i1l mak94 ijai8 k0ser jtgqa disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden iv6j9" type="button">

                      <svg className="y6rh0 qpvtc" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />

                      </svg>

                      <span className="rfrdb">Add to favorites</span>

                    </button>

                  </div>

                </div>

                <div className="t6ue9 flex flex-col">

                  <h4 className="yymkp c4t4j">Nike Air Force 1</h4>

                  <ul className="j9itz space-y-1">

                    <li className="m859b f1ztf">Color: White</li>

                    <li className="m859b f1ztf">Size: M</li>

                  </ul>

                  <p className="j9itz m859b f1ztf"><span>Qty:</span><span>1</span></p>

                  <span className="j9itz yymkp c4t4j">$149</span>

                  <div className="">

                    <button className="inline-flex items-center i220p text-[13px] c4t4j carpj a8v2i bz0ic focus:outline-hidden ti70c" data-hs-remove-element="#hs-pro-shcopci1" type="button">Remove</button>

                  </div>

                </div>

              </div>

              {/* End Item */}

              {/* Item */}

              <div className="hs-removing:opacity-0 d5ksw flex haw2c" id="hs-pro-shcopci2">

                <div className="relative">

                  <img alt="Product Image" className="y6rh0 cr96u aruvj fy2yn edpyz" src="./public/images/photo-1708443683334-1e41c52f33ac(1)" />

                  <div className="absolute bq7k1 m8htk nnhrf o3j93 rai17">

                    <button className="optiv flex lp3ls items-center jdzig nj29a m859b s6i1l mak94 ijai8 k0ser jtgqa disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden iv6j9" type="button">

                      <svg className="y6rh0 qpvtc" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />

                      </svg>

                      <span className="rfrdb">Add to favorites</span>

                    </button>

                  </div>

                </div>

                <div className="t6ue9 flex flex-col">

                  <h4 className="yymkp c4t4j">Camo Blend Jacket</h4>

                  <ul className="j9itz space-y-1">

                    <li className="m859b f1ztf">Color: Camo</li>

                    <li className="m859b f1ztf">Size: M</li>

                  </ul>

                  <p className="j9itz m859b f1ztf"><span>Qty:</span><span>1</span></p>

                  <span className="j9itz">

                    <span className="yymkp f1ztf"><s>$60</s></span>

                    <span className="yymkp pnjtm">$40</span>

                  </span>

                  <div className="">

                    <button className="inline-flex items-center i220p text-[13px] c4t4j carpj a8v2i bz0ic focus:outline-hidden ti70c" data-hs-remove-element="#hs-pro-shcopci2" type="button">Remove</button>

                  </div>

                </div>

              </div>

              {/* End Item */}

              {/* Item */}

              <div className="hs-removing:opacity-0 d5ksw flex haw2c" id="hs-pro-shcopci3">

                <div className="relative">

                  <img alt="Product Image" className="y6rh0 cr96u aruvj fy2yn edpyz" src="./public/images/photo-1603218183500-7e1d62c3c679" />

                  <div className="absolute bq7k1 m8htk nnhrf o3j93 rai17">

                    <button className="optiv flex lp3ls items-center jdzig nj29a m859b s6i1l mak94 ijai8 k0ser jtgqa disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden iv6j9" type="button">

                      <svg className="y6rh0 qpvtc" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />

                      </svg>

                      <span className="rfrdb">Add to favorites</span>

                    </button>

                  </div>

                </div>

                <div className="t6ue9 flex flex-col">

                  <h4 className="yymkp c4t4j">Mahabis Classic</h4>

                  <ul className="j9itz space-y-1">

                    <li className="m859b f1ztf">Color: White</li>

                    <li className="m859b f1ztf">Size: M</li>

                  </ul>

                  <p className="j9itz m859b f1ztf"><span>Qty:</span><span>1</span></p>

                  <span className="j9itz yymkp c4t4j">$40</span>

                  <div className="">

                    <button className="inline-flex items-center i220p text-[13px] c4t4j carpj a8v2i bz0ic focus:outline-hidden ti70c" data-hs-remove-element="#hs-pro-shcopci3" type="button">Remove</button>

                  </div>

                </div>

              </div>

              {/* End Item */}

            </div>

          </div>

          {/* End Body */}

          {/* Footer */}

          <div className="xxt8a d4o9i pf6kx r4caq gm0tj">

            {/* List */}

            <div className="p3x4c tex4h hfud4 osjzw">

              <div><p className="ctc9x k0ser">Subtotal</p></div>

              <div className="qk13w"><span className="ctc9x k0ser">$229</span></div>

            </div>

            {/* End List */}

            <p className="a3olr d8kj8 text-[13px] f1ztf">Shipping, taxes and discounts are calculated at checkout.</p>

            <div className="flex items-center my9gz">

              <a className="dvh79 cti9j relative w-full inline-flex lp3ls items-center i220p yymkp at2zb edpyz s6i1l mak94 x3ljb k0ser cirj5 bnjlx disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden d298d" href="/cart">View cart (3)</a>

              <a className="dvh79 cti9j w-full inline-flex lp3ls items-center my9gz yymkp at2zb edpyz z0w76 mak94 dzdw5 cncwr wqd6j disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden cw5w5" href="/checkout">Checkout</a>

            </div>

          </div>

          {/* End Footer */}

        </div>

        {/* End Cart Offcanvas */}



        {/* Filter Offcanvas */}

        <div aria-labelledby="hs-pro-shflo-label" className="hs-overlay hs-overlay-open:translate-x-0 cjsle bfnp5 d5ksw l8hgh e9n2b spgdj fixed bq7k1 m8htk jh822 flex flex-col wzndj zdxgv xz9o5 hidden" id="hs-pro-shflo" role="dialog">

          {/* Header */}

          <div className="dvh79 pf6kx flex g86xu items-center e1azp u03j1">

            <h3 className="at2zb c4t4j" id="hs-pro-shflo-label">Filter</h3>

            <button aria-expanded="false" aria-label="Close" className="k85d4 o8oua inline-flex lp3ls items-center jdzig nj29a s6i1l mak94 x3ljb m859b c4t4j bnjlx focus:outline-hidden d298d disabled:opacity-50 disabled:pointer-events-none" data-hs-overlay="#hs-pro-shflo" type="button">

              <span className="hidden lg:block">Esc</span>

              <span className="block lg:hidden">Close</span>

              <svg className="y6rh0 x215h" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                <path d="M18 6 6 18" />

                <path d="m6 6 12 12" />

              </svg>

            </button>

          </div>

          {/* End Header */}

          {/* Body */}

          <div className="nck10 nm4j1 overflow-y-auto overflow-hidden [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:rounded-none [&::-webkit-scrollbar-track]:bg-scrollbar-track [&::-webkit-scrollbar-thumb]:bg-scrollbar-thumb">

            <div className="ltybu space-y-2">

              {/* Card */}

              <div className="en2kw s6i1l edpyz cirj5">

                <div className="a3olr">

                  <span className="at2zb yymkp c4t4j">Applied filters</span>

                </div>

                {/* Item */}

                <span className="hs-removing:opacity-0 a38gk d5ksw i0yn8 b3k2r inline-flex items-center sfwe3 nck10 h3ns9 yymkp y9dku" id="hs-pro-shfdaf1">

                  Women

                  <button className="inline-flex y6rh0 lp3ls items-center optiv y9dku mnod2 b72le focus:outline-hidden h6ry8 yymkp" data-hs-remove-element="#hs-pro-shfdaf1" type="button">

                    <svg className="y6rh0 x215h" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                      <path d="M18 6 6 18" />

                      <path d="m6 6 12 12" />

                    </svg>

                  </button>

                </span>

                {/* End Item */}

                {/* Item */}

                <span className="hs-removing:opacity-0 a38gk d5ksw i0yn8 b3k2r inline-flex items-center sfwe3 nck10 h3ns9 yymkp y9dku" id="hs-pro-shfdaf2">

                  Clothing

                  <button className="inline-flex y6rh0 lp3ls items-center optiv y9dku mnod2 b72le focus:outline-hidden h6ry8 yymkp" data-hs-remove-element="#hs-pro-shfdaf2" type="button">

                    <svg className="y6rh0 x215h" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                      <path d="M18 6 6 18" />

                      <path d="m6 6 12 12" />

                    </svg>

                  </button>

                </span>

                {/* End Item */}

              </div>

              {/* End Card */}

              {/* Card */}

              <div className="en2kw s6i1l edpyz cirj5">

                <div className="a3olr">

                  <span className="at2zb yymkp c4t4j">Category</span>

                </div>

                {/* List */}

                <div className="space-y-0.5">

                  {/* Checkbox */}

                  <div className="flex items-center">

                    <label className="ltybu group w-full inline-flex items-center cursor-pointer yymkp edpyz bnjlx" htmlFor="hs-pro-shfloc-shirts">

                      <input className="y6rh0 x215h robkw fsj2t ftf66 cirj5 s7mjk jw8en qgcqn checked:bg-primary-checked checked:border-primary-checked disabled:opacity-50 disabled:pointer-events-none" id="hs-pro-shfloc-shirts" type="checkbox" />

                      <span className="s5kuw c4t4j">Shirts</span>

                      <span className="ms-auto m859b f1ztf">(47)</span>

                    </label>

                  </div>

                  {/* End Checkbox */}

                  {/* Checkbox */}

                  <div className="flex items-center">

                    <label className="ltybu group w-full inline-flex items-center cursor-pointer yymkp edpyz bnjlx" htmlFor="hs-pro-shfloc-tshirts">

                      <input className="y6rh0 x215h robkw fsj2t ftf66 cirj5 s7mjk jw8en qgcqn checked:bg-primary-checked checked:border-primary-checked disabled:opacity-50 disabled:pointer-events-none" id="hs-pro-shfloc-tshirts" type="checkbox" />

                      <span className="s5kuw c4t4j">T-shirts</span>

                      <span className="ms-auto m859b f1ztf">(89)</span>

                    </label>

                  </div>

                  {/* End Checkbox */}

                  {/* Checkbox */}

                  <div className="flex items-center">

                    <label className="ltybu group w-full inline-flex items-center cursor-pointer yymkp edpyz bnjlx" htmlFor="hs-pro-shfloc-polos">

                      <input className="y6rh0 x215h robkw fsj2t ftf66 cirj5 s7mjk jw8en qgcqn checked:bg-primary-checked checked:border-primary-checked disabled:opacity-50 disabled:pointer-events-none" id="hs-pro-shfloc-polos" type="checkbox" />

                      <span className="s5kuw c4t4j">Polos</span>

                      <span className="ms-auto m859b f1ztf">(35)</span>

                    </label>

                  </div>

                  {/* End Checkbox */}

                  {/* Checkbox */}

                  <div className="flex items-center">

                    <label className="ltybu group w-full inline-flex items-center cursor-pointer yymkp edpyz bnjlx" htmlFor="hs-pro-shfloc-trousers">

                      <input className="y6rh0 x215h robkw fsj2t ftf66 cirj5 s7mjk jw8en qgcqn checked:bg-primary-checked checked:border-primary-checked disabled:opacity-50 disabled:pointer-events-none" id="hs-pro-shfloc-trousers" type="checkbox" />

                      <span className="s5kuw c4t4j">Trousers</span>

                      <span className="ms-auto m859b f1ztf">(30)</span>

                    </label>

                  </div>

                  {/* End Checkbox */}

                  {/* Checkbox */}

                  <div className="flex items-center">

                    <label className="ltybu group w-full inline-flex items-center cursor-pointer yymkp edpyz bnjlx" htmlFor="hs-pro-shfloc-jeans">

                      <input className="y6rh0 x215h robkw fsj2t ftf66 cirj5 s7mjk jw8en qgcqn checked:bg-primary-checked checked:border-primary-checked disabled:opacity-50 disabled:pointer-events-none" id="hs-pro-shfloc-jeans" type="checkbox" />

                      <span className="s5kuw c4t4j">Jeans</span>

                      <span className="ms-auto m859b f1ztf">(21)</span>

                    </label>

                  </div>

                  {/* End Checkbox */}

                  {/* Checkbox */}

                  <div className="flex items-center">

                    <label className="ltybu group w-full inline-flex items-center cursor-pointer yymkp edpyz bnjlx" htmlFor="hs-pro-shfloc-shorts">

                      <input className="y6rh0 x215h robkw fsj2t ftf66 cirj5 s7mjk jw8en qgcqn checked:bg-primary-checked checked:border-primary-checked disabled:opacity-50 disabled:pointer-events-none" id="hs-pro-shfloc-shorts" type="checkbox" />

                      <span className="s5kuw c4t4j">Shorts</span>

                      <span className="ms-auto m859b f1ztf">(5)</span>

                    </label>

                  </div>

                  {/* End Checkbox */}

                  {/* Checkbox */}

                  <div className="flex items-center">

                    <label className="ltybu group w-full inline-flex items-center cursor-pointer yymkp edpyz bnjlx" htmlFor="hs-pro-shfloc-jackets">

                      <input className="y6rh0 x215h robkw fsj2t ftf66 cirj5 s7mjk jw8en qgcqn checked:bg-primary-checked checked:border-primary-checked disabled:opacity-50 disabled:pointer-events-none" id="hs-pro-shfloc-jackets" type="checkbox" />

                      <span className="s5kuw c4t4j">Jackets</span>

                      <span className="ms-auto m859b f1ztf">(15)</span>

                    </label>

                  </div>

                  {/* End Checkbox */}

                </div>

                <div aria-labelledby="hs-pro-shfcc" className="hs-collapse hidden w-full overflow-hidden transition-[height] d5ksw" id="hs-pro-shfcc-heading" role="region">

                  <div className="space-y-0.5">

                    {/* Checkbox */}

                    <div className="flex items-center">

                      <label className="ltybu group w-full inline-flex items-center cursor-pointer yymkp edpyz bnjlx" htmlFor="hs-pro-shfloc-sweaters">

                        <input className="y6rh0 x215h robkw fsj2t ftf66 cirj5 s7mjk jw8en qgcqn checked:bg-primary-checked checked:border-primary-checked disabled:opacity-50 disabled:pointer-events-none" id="hs-pro-shfloc-sweaters" type="checkbox" />

                        <span className="s5kuw c4t4j">Sweaters</span>

                        <span className="ms-auto m859b f1ztf">(44)</span>

                      </label>

                    </div>

                    {/* End Checkbox */}

                    {/* Checkbox */}

                    <div className="flex items-center">

                      <label className="ltybu group w-full inline-flex items-center cursor-pointer yymkp edpyz bnjlx" htmlFor="hs-pro-shfloc-blazers">

                        <input className="y6rh0 x215h robkw fsj2t ftf66 cirj5 s7mjk jw8en qgcqn checked:bg-primary-checked checked:border-primary-checked disabled:opacity-50 disabled:pointer-events-none" id="hs-pro-shfloc-blazers" type="checkbox" />

                        <span className="s5kuw c4t4j">Blazers</span>

                        <span className="ms-auto m859b f1ztf">(1)</span>

                      </label>

                    </div>

                    {/* End Checkbox */}

                  </div>

                </div>

                {/* End List */}

                <div className="liwkv">

                  <button aria-controls="hs-pro-shfcc-heading" aria-expanded="false" className="hs-collapse-toggle inline-flex items-center i220p text-[13px] c4t4j carpj a8v2i bz0ic focus:outline-hidden ti70c" data-hs-collapse="#hs-pro-shfcc-heading" id="hs-pro-shfcc" type="button">

                    <span className="hs-collapse-open:hidden">Show more</span>

                    <span className="hs-collapse-open:block hidden">Show less</span>

                    <svg className="hs-collapse-open:rotate-180 y6rh0 xqxx6" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                      <path d="m6 9 6 6 6-6" />

                    </svg>

                  </button>

                </div>

              </div>

              {/* End Card */}

              {/* Card */}

              <div className="en2kw s6i1l edpyz cirj5">

                <div className="a3olr">

                  <span className="at2zb yymkp c4t4j">Size</span>

                </div>

                {/* Grid */}

                <div className="euxay tex4h nt9ka osjzw">

                  {/* Checkbox */}

                  <label className="n0kov group relative flex lp3ls items-center h7z6o rm4xc m859b mak94 x3ljb k0ser cursor-pointer edpyz h8ubl bax7d vo967 wtype has-disabled:pointer-events-none has-disabled:opacity-70 has-disabled:text-line-2 has-disabled:after:absolute has-disabled:after:inset-0 has-disabled:after:bg-[linear-gradient(to_right_bottom,transparent_calc(50%-1px),var(--color-line-2)_calc(50%-1px),var(--color-line-2)_50%,transparent_50%)]" htmlFor="hs-pro-shfdsrOneSize">

                    <input className="hidden" id="hs-pro-shfdsrOneSize" name="hs-pro-shfdsr" type="checkbox" />

                    <span className="block">One size</span>

                  </label>

                  {/* End Checkbox */}

                  {/* Checkbox */}

                  <label className="n0kov group relative flex lp3ls items-center h7z6o rm4xc m859b mak94 x3ljb k0ser cursor-pointer edpyz h8ubl bax7d vo967 wtype has-disabled:pointer-events-none has-disabled:opacity-70 has-disabled:text-line-2 has-disabled:after:absolute has-disabled:after:inset-0 has-disabled:after:bg-[linear-gradient(to_right_bottom,transparent_calc(50%-1px),var(--color-line-2)_calc(50%-1px),var(--color-line-2)_50%,transparent_50%)]" htmlFor="hs-pro-shfdsr2XS">

                    <input className="hidden" id="hs-pro-shfdsr2XS" name="hs-pro-shfdsr" type="checkbox" />

                    <span className="block">2XS</span>

                  </label>

                  {/* End Checkbox */}

                  {/* Checkbox */}

                  <label className="n0kov group relative flex lp3ls items-center h7z6o rm4xc m859b mak94 x3ljb k0ser cursor-pointer edpyz h8ubl bax7d vo967 wtype has-disabled:pointer-events-none has-disabled:opacity-70 has-disabled:text-line-2 has-disabled:after:absolute has-disabled:after:inset-0 has-disabled:after:bg-[linear-gradient(to_right_bottom,transparent_calc(50%-1px),var(--color-line-2)_calc(50%-1px),var(--color-line-2)_50%,transparent_50%)]" htmlFor="hs-pro-shfdsrXS">

                    <input className="hidden" id="hs-pro-shfdsrXS" name="hs-pro-shfdsr" type="checkbox" />

                    <span className="block">XS</span>

                  </label>

                  {/* End Checkbox */}

                  {/* Checkbox */}

                  <label className="n0kov group relative flex lp3ls items-center h7z6o rm4xc m859b mak94 x3ljb k0ser cursor-pointer edpyz h8ubl bax7d vo967 wtype has-disabled:pointer-events-none has-disabled:opacity-70 has-disabled:text-line-2 has-disabled:after:absolute has-disabled:after:inset-0 has-disabled:after:bg-[linear-gradient(to_right_bottom,transparent_calc(50%-1px),var(--color-line-2)_calc(50%-1px),var(--color-line-2)_50%,transparent_50%)]" htmlFor="hs-pro-shfdsrS">

                    <input className="hidden" id="hs-pro-shfdsrS" name="hs-pro-shfdsr" type="checkbox" />

                    <span className="block">S</span>

                  </label>

                  {/* End Checkbox */}

                  {/* Checkbox */}

                  <label className="n0kov group relative flex lp3ls items-center h7z6o rm4xc m859b mak94 x3ljb k0ser cursor-pointer edpyz h8ubl bax7d vo967 wtype has-disabled:pointer-events-none has-disabled:opacity-70 has-disabled:text-line-2 has-disabled:after:absolute has-disabled:after:inset-0 has-disabled:after:bg-[linear-gradient(to_right_bottom,transparent_calc(50%-1px),var(--color-line-2)_calc(50%-1px),var(--color-line-2)_50%,transparent_50%)]" htmlFor="hs-pro-shfdsrM">

                    <input className="hidden" id="hs-pro-shfdsrM" name="hs-pro-shfdsr" type="checkbox" />

                    <span className="block">M</span>

                  </label>

                  {/* End Checkbox */}

                  {/* Checkbox */}

                  <label className="n0kov group relative flex lp3ls items-center h7z6o rm4xc m859b mak94 x3ljb k0ser cursor-pointer edpyz h8ubl bax7d vo967 wtype has-disabled:pointer-events-none has-disabled:opacity-70 has-disabled:text-line-2 has-disabled:after:absolute has-disabled:after:inset-0 has-disabled:after:bg-[linear-gradient(to_right_bottom,transparent_calc(50%-1px),var(--color-line-2)_calc(50%-1px),var(--color-line-2)_50%,transparent_50%)]" htmlFor="hs-pro-shfdsrL">

                    <input className="hidden" id="hs-pro-shfdsrL" name="hs-pro-shfdsr" type="checkbox" />

                    <span className="block">L</span>

                  </label>

                  {/* End Checkbox */}

                  {/* Checkbox */}

                  <label className="n0kov group relative flex lp3ls items-center h7z6o rm4xc m859b mak94 x3ljb k0ser cursor-pointer edpyz h8ubl bax7d vo967 wtype has-disabled:pointer-events-none has-disabled:opacity-70 has-disabled:text-line-2 has-disabled:after:absolute has-disabled:after:inset-0 has-disabled:after:bg-[linear-gradient(to_right_bottom,transparent_calc(50%-1px),var(--color-line-2)_calc(50%-1px),var(--color-line-2)_50%,transparent_50%)]" htmlFor="hs-pro-shfdsrXL">

                    <input className="hidden" id="hs-pro-shfdsrXL" name="hs-pro-shfdsr" type="checkbox" />

                    <span className="block">XL</span>

                  </label>

                  {/* End Checkbox */}

                  {/* Checkbox */}

                  <label className="n0kov group relative flex lp3ls items-center h7z6o rm4xc m859b mak94 x3ljb k0ser cursor-pointer edpyz h8ubl bax7d vo967 wtype has-disabled:pointer-events-none has-disabled:opacity-70 has-disabled:text-line-2 has-disabled:after:absolute has-disabled:after:inset-0 has-disabled:after:bg-[linear-gradient(to_right_bottom,transparent_calc(50%-1px),var(--color-line-2)_calc(50%-1px),var(--color-line-2)_50%,transparent_50%)]" htmlFor="hs-pro-shfdsr2XL">

                    <input className="hidden" id="hs-pro-shfdsr2XL" name="hs-pro-shfdsr" type="checkbox" />

                    <span className="block">2XL</span>

                  </label>

                  {/* End Checkbox */}

                  {/* Checkbox */}

                  <label className="n0kov group relative flex lp3ls items-center h7z6o rm4xc m859b mak94 x3ljb k0ser cursor-pointer edpyz h8ubl bax7d vo967 wtype has-disabled:pointer-events-none has-disabled:opacity-70 has-disabled:text-line-2 has-disabled:after:absolute has-disabled:after:inset-0 has-disabled:after:bg-[linear-gradient(to_right_bottom,transparent_calc(50%-1px),var(--color-line-2)_calc(50%-1px),var(--color-line-2)_50%,transparent_50%)]" htmlFor="hs-pro-shfdsr3XL">

                    <input className="hidden" id="hs-pro-shfdsr3XL" name="hs-pro-shfdsr" type="checkbox" />

                    <span className="block">3XL</span>

                  </label>

                  {/* End Checkbox */}

                  {/* Checkbox */}

                  <label className="n0kov group relative flex lp3ls items-center h7z6o rm4xc m859b mak94 x3ljb k0ser cursor-pointer edpyz h8ubl bax7d vo967 wtype has-disabled:pointer-events-none has-disabled:opacity-70 has-disabled:text-line-2 has-disabled:after:absolute has-disabled:after:inset-0 has-disabled:after:bg-[linear-gradient(to_right_bottom,transparent_calc(50%-1px),var(--color-line-2)_calc(50%-1px),var(--color-line-2)_50%,transparent_50%)]" htmlFor="hs-pro-shfdsr4XL">

                    <input className="hidden" id="hs-pro-shfdsr4XL" name="hs-pro-shfdsr" type="checkbox" />

                    <span className="block">4XL</span>

                  </label>

                  {/* End Checkbox */}

                  {/* Checkbox */}

                  <label className="n0kov group relative flex lp3ls items-center h7z6o rm4xc m859b mak94 x3ljb k0ser cursor-pointer edpyz h8ubl bax7d vo967 wtype has-disabled:pointer-events-none has-disabled:opacity-70 has-disabled:text-line-2 has-disabled:after:absolute has-disabled:after:inset-0 has-disabled:after:bg-[linear-gradient(to_right_bottom,transparent_calc(50%-1px),var(--color-line-2)_calc(50%-1px),var(--color-line-2)_50%,transparent_50%)]" htmlFor="hs-pro-shfdsr36">

                    <input className="hidden" id="hs-pro-shfdsr36" name="hs-pro-shfdsr" type="checkbox" />

                    <span className="block">36</span>

                  </label>

                  {/* End Checkbox */}

                  {/* Checkbox */}

                  <label className="n0kov group relative flex lp3ls items-center h7z6o rm4xc m859b mak94 x3ljb k0ser cursor-pointer edpyz h8ubl bax7d vo967 wtype has-disabled:pointer-events-none has-disabled:opacity-70 has-disabled:text-line-2 has-disabled:after:absolute has-disabled:after:inset-0 has-disabled:after:bg-[linear-gradient(to_right_bottom,transparent_calc(50%-1px),var(--color-line-2)_calc(50%-1px),var(--color-line-2)_50%,transparent_50%)]" htmlFor="hs-pro-shfdsr38">

                    <input className="hidden" id="hs-pro-shfdsr38" name="hs-pro-shfdsr" type="checkbox" />

                    <span className="block">38</span>

                  </label>

                  {/* End Checkbox */}

                  {/* Checkbox */}

                  <label className="n0kov group relative flex lp3ls items-center h7z6o rm4xc m859b mak94 x3ljb k0ser cursor-pointer edpyz h8ubl bax7d vo967 wtype has-disabled:pointer-events-none has-disabled:opacity-70 has-disabled:text-line-2 has-disabled:after:absolute has-disabled:after:inset-0 has-disabled:after:bg-[linear-gradient(to_right_bottom,transparent_calc(50%-1px),var(--color-line-2)_calc(50%-1px),var(--color-line-2)_50%,transparent_50%)]" htmlFor="hs-pro-shfdsr39">

                    <input className="hidden" id="hs-pro-shfdsr39" name="hs-pro-shfdsr" type="checkbox" />

                    <span className="block">39</span>

                  </label>

                  {/* End Checkbox */}

                  {/* Checkbox */}

                  <label className="n0kov group relative flex lp3ls items-center h7z6o rm4xc m859b mak94 x3ljb k0ser cursor-pointer edpyz h8ubl bax7d vo967 wtype has-disabled:pointer-events-none has-disabled:opacity-70 has-disabled:text-line-2 has-disabled:after:absolute has-disabled:after:inset-0 has-disabled:after:bg-[linear-gradient(to_right_bottom,transparent_calc(50%-1px),var(--color-line-2)_calc(50%-1px),var(--color-line-2)_50%,transparent_50%)]" htmlFor="hs-pro-shfdsr40">

                    <input className="hidden" id="hs-pro-shfdsr40" name="hs-pro-shfdsr" type="checkbox" />

                    <span className="block">40</span>

                  </label>

                  {/* End Checkbox */}

                  {/* Checkbox */}

                  <label className="n0kov group relative flex lp3ls items-center h7z6o rm4xc m859b mak94 x3ljb k0ser cursor-pointer edpyz h8ubl bax7d vo967 wtype has-disabled:pointer-events-none has-disabled:opacity-70 has-disabled:text-line-2 has-disabled:after:absolute has-disabled:after:inset-0 has-disabled:after:bg-[linear-gradient(to_right_bottom,transparent_calc(50%-1px),var(--color-line-2)_calc(50%-1px),var(--color-line-2)_50%,transparent_50%)]" htmlFor="hs-pro-shfdsr41">

                    <input className="hidden" id="hs-pro-shfdsr41" name="hs-pro-shfdsr" type="checkbox" />

                    <span className="block">41</span>

                  </label>

                  {/* End Checkbox */}

                  {/* Checkbox */}

                  <label className="n0kov group relative flex lp3ls items-center h7z6o rm4xc m859b mak94 x3ljb k0ser cursor-pointer edpyz h8ubl bax7d vo967 wtype has-disabled:pointer-events-none has-disabled:opacity-70 has-disabled:text-line-2 has-disabled:after:absolute has-disabled:after:inset-0 has-disabled:after:bg-[linear-gradient(to_right_bottom,transparent_calc(50%-1px),var(--color-line-2)_calc(50%-1px),var(--color-line-2)_50%,transparent_50%)]" htmlFor="hs-pro-shfdsr42">

                    <input className="hidden" id="hs-pro-shfdsr42" name="hs-pro-shfdsr" type="checkbox" />

                    <span className="block">42</span>

                  </label>

                  {/* End Checkbox */}

                  {/* Checkbox */}

                  <label className="n0kov group relative flex lp3ls items-center h7z6o rm4xc m859b mak94 x3ljb k0ser cursor-pointer edpyz h8ubl bax7d vo967 wtype has-disabled:pointer-events-none has-disabled:opacity-70 has-disabled:text-line-2 has-disabled:after:absolute has-disabled:after:inset-0 has-disabled:after:bg-[linear-gradient(to_right_bottom,transparent_calc(50%-1px),var(--color-line-2)_calc(50%-1px),var(--color-line-2)_50%,transparent_50%)]" htmlFor="hs-pro-shfdsr43">

                    <input className="hidden" id="hs-pro-shfdsr43" name="hs-pro-shfdsr" type="checkbox" />

                    <span className="block">43</span>

                  </label>

                  {/* End Checkbox */}

                  {/* Checkbox */}

                  <label className="n0kov group relative flex lp3ls items-center h7z6o rm4xc m859b mak94 x3ljb k0ser cursor-pointer edpyz h8ubl bax7d vo967 wtype has-disabled:pointer-events-none has-disabled:opacity-70 has-disabled:text-line-2 has-disabled:after:absolute has-disabled:after:inset-0 has-disabled:after:bg-[linear-gradient(to_right_bottom,transparent_calc(50%-1px),var(--color-line-2)_calc(50%-1px),var(--color-line-2)_50%,transparent_50%)]" htmlFor="hs-pro-shfdsr44">

                    <input className="hidden" id="hs-pro-shfdsr44" name="hs-pro-shfdsr" type="checkbox" />

                    <span className="block">44</span>

                  </label>

                  {/* End Checkbox */}

                  {/* Checkbox */}

                  <label className="n0kov group relative flex lp3ls items-center h7z6o rm4xc m859b mak94 x3ljb k0ser cursor-pointer edpyz h8ubl bax7d vo967 wtype has-disabled:pointer-events-none has-disabled:opacity-70 has-disabled:text-line-2 has-disabled:after:absolute has-disabled:after:inset-0 has-disabled:after:bg-[linear-gradient(to_right_bottom,transparent_calc(50%-1px),var(--color-line-2)_calc(50%-1px),var(--color-line-2)_50%,transparent_50%)]" htmlFor="hs-pro-shfdsr45">

                    <input className="hidden" id="hs-pro-shfdsr45" name="hs-pro-shfdsr" type="checkbox" />

                    <span className="block">45</span>

                  </label>

                  {/* End Checkbox */}

                  {/* Checkbox */}

                  <label className="n0kov group relative flex lp3ls items-center h7z6o rm4xc m859b mak94 x3ljb k0ser cursor-pointer edpyz h8ubl bax7d vo967 wtype has-disabled:pointer-events-none has-disabled:opacity-70 has-disabled:text-line-2 has-disabled:after:absolute has-disabled:after:inset-0 has-disabled:after:bg-[linear-gradient(to_right_bottom,transparent_calc(50%-1px),var(--color-line-2)_calc(50%-1px),var(--color-line-2)_50%,transparent_50%)]" htmlFor="hs-pro-shfdsr46">

                    <input className="hidden" id="hs-pro-shfdsr46" name="hs-pro-shfdsr" type="checkbox" />

                    <span className="block">46</span>

                  </label>

                  {/* End Checkbox */}

                  {/* Checkbox */}

                  <label className="n0kov group relative flex lp3ls items-center h7z6o rm4xc m859b mak94 x3ljb k0ser cursor-pointer edpyz h8ubl bax7d vo967 wtype has-disabled:pointer-events-none has-disabled:opacity-70 has-disabled:text-line-2 has-disabled:after:absolute has-disabled:after:inset-0 has-disabled:after:bg-[linear-gradient(to_right_bottom,transparent_calc(50%-1px),var(--color-line-2)_calc(50%-1px),var(--color-line-2)_50%,transparent_50%)]" htmlFor="hs-pro-shfdsr48">

                    <input className="hidden" id="hs-pro-shfdsr48" name="hs-pro-shfdsr" type="checkbox" />

                    <span className="block">48</span>

                  </label>

                  {/* End Checkbox */}

                  {/* Checkbox */}

                  <label className="n0kov group relative flex lp3ls items-center h7z6o rm4xc m859b mak94 x3ljb k0ser cursor-pointer edpyz h8ubl bax7d vo967 wtype has-disabled:pointer-events-none has-disabled:opacity-70 has-disabled:text-line-2 has-disabled:after:absolute has-disabled:after:inset-0 has-disabled:after:bg-[linear-gradient(to_right_bottom,transparent_calc(50%-1px),var(--color-line-2)_calc(50%-1px),var(--color-line-2)_50%,transparent_50%)]" htmlFor="hs-pro-shfdsr50">

                    <input className="hidden" id="hs-pro-shfdsr50" name="hs-pro-shfdsr" type="checkbox" />

                    <span className="block">50</span>

                  </label>

                  {/* End Checkbox */}

                  {/* Checkbox */}

                  <label className="n0kov group relative flex lp3ls items-center h7z6o rm4xc m859b mak94 x3ljb k0ser cursor-pointer edpyz h8ubl bax7d vo967 wtype has-disabled:pointer-events-none has-disabled:opacity-70 has-disabled:text-line-2 has-disabled:after:absolute has-disabled:after:inset-0 has-disabled:after:bg-[linear-gradient(to_right_bottom,transparent_calc(50%-1px),var(--color-line-2)_calc(50%-1px),var(--color-line-2)_50%,transparent_50%)]" htmlFor="hs-pro-shfdsr52">

                    <input className="hidden" id="hs-pro-shfdsr52" name="hs-pro-shfdsr" type="checkbox" />

                    <span className="block">52</span>

                  </label>

                  {/* End Checkbox */}

                  {/* Checkbox */}

                  <label className="n0kov group relative flex lp3ls items-center h7z6o rm4xc m859b mak94 x3ljb k0ser cursor-pointer edpyz h8ubl bax7d vo967 wtype has-disabled:pointer-events-none has-disabled:opacity-70 has-disabled:text-line-2 has-disabled:after:absolute has-disabled:after:inset-0 has-disabled:after:bg-[linear-gradient(to_right_bottom,transparent_calc(50%-1px),var(--color-line-2)_calc(50%-1px),var(--color-line-2)_50%,transparent_50%)]" htmlFor="hs-pro-shfdsr54">

                    <input className="hidden" id="hs-pro-shfdsr54" name="hs-pro-shfdsr" type="checkbox" />

                    <span className="block">54</span>

                  </label>

                  {/* End Checkbox */}

                  {/* Checkbox */}

                  <label className="n0kov group relative flex lp3ls items-center h7z6o rm4xc m859b mak94 x3ljb k0ser cursor-pointer edpyz h8ubl bax7d vo967 wtype has-disabled:pointer-events-none has-disabled:opacity-70 has-disabled:text-line-2 has-disabled:after:absolute has-disabled:after:inset-0 has-disabled:after:bg-[linear-gradient(to_right_bottom,transparent_calc(50%-1px),var(--color-line-2)_calc(50%-1px),var(--color-line-2)_50%,transparent_50%)]" htmlFor="hs-pro-shfdsr56">

                    <input className="hidden" id="hs-pro-shfdsr56" name="hs-pro-shfdsr" type="checkbox" />

                    <span className="block">56</span>

                  </label>

                  {/* End Checkbox */}

                  {/* Checkbox */}

                  <label className="n0kov group relative flex lp3ls items-center h7z6o rm4xc m859b mak94 x3ljb k0ser cursor-pointer edpyz h8ubl bax7d vo967 wtype has-disabled:pointer-events-none has-disabled:opacity-70 has-disabled:text-line-2 has-disabled:after:absolute has-disabled:after:inset-0 has-disabled:after:bg-[linear-gradient(to_right_bottom,transparent_calc(50%-1px),var(--color-line-2)_calc(50%-1px),var(--color-line-2)_50%,transparent_50%)]" htmlFor="hs-pro-shfdsr58">

                    <input className="hidden" id="hs-pro-shfdsr58" name="hs-pro-shfdsr" type="checkbox" />

                    <span className="block">58</span>

                  </label>

                  {/* End Checkbox */}

                  {/* Checkbox */}

                  <label className="n0kov group relative flex lp3ls items-center h7z6o rm4xc m859b mak94 x3ljb k0ser cursor-pointer edpyz h8ubl bax7d vo967 wtype has-disabled:pointer-events-none has-disabled:opacity-70 has-disabled:text-line-2 has-disabled:after:absolute has-disabled:after:inset-0 has-disabled:after:bg-[linear-gradient(to_right_bottom,transparent_calc(50%-1px),var(--color-line-2)_calc(50%-1px),var(--color-line-2)_50%,transparent_50%)]" htmlFor="hs-pro-shfdsr60">

                    <input className="hidden" id="hs-pro-shfdsr60" name="hs-pro-shfdsr" type="checkbox" />

                    <span className="block">60</span>

                  </label>

                  {/* End Checkbox */}

                </div>

                {/* End Grid */}

              </div>

              {/* End Card */}

              {/* Card */}

              <div className="en2kw s6i1l edpyz cirj5">

                <div className="a3olr">

                  <span className="at2zb yymkp c4t4j">Color</span>

                </div>

                {/* Grid */}

                <div className="space-y-0.5">

                  {/* Radio */}

                  <label className="ltybu group w-full inline-flex items-center cursor-pointer yymkp edpyz bnjlx" htmlFor="hs-pro-shflocss-black">

                    <input className="y6rh0 efj22 kyzhn zmhng ftf66 jw8en qgcqn checked:text-black disabled:opacity-50 disabled:pointer-events-none" id="hs-pro-shflocss-black" type="checkbox" />

                    <span className="s5kuw c4t4j">Black</span>

                    <span className="ms-auto m859b f1ztf">(70)</span>

                  </label>

                  {/* End Radio */}

                  {/* Radio */}

                  <label className="ltybu group w-full inline-flex items-center cursor-pointer yymkp edpyz bnjlx" htmlFor="hs-pro-shfloc-white">

                    <input className="y6rh0 efj22 hl9z1 fsj2t ftf66 jw8en qgcqn focus:checked:border-line-3 checked:text-foreground-inverse checked:border-line-3 checked:bg-none disabled:opacity-50 disabled:pointer-events-none" id="hs-pro-shfloc-white" type="checkbox" />

                    <svg className="y6rh0 x215h -ms-[17px] opacity-0 group-has-checked:opacity-100 gfseo" fill="currentColor" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">

                      <path d="M12.207 4.793a1 1 0 010 1.414l-5 5a1 1 0 01-1.414 0l-2-2a1 1 0 011.414-1.414L6.5 9.086l4.293-4.293a1 1 0 011.414 0z" />

                    </svg>

                    <span className="s5kuw c4t4j">White</span>

                    <span className="ms-auto m859b f1ztf">(127)</span>

                  </label>

                  {/* End Radio */}

                  {/* Radio */}

                  <label className="ltybu group w-full inline-flex items-center cursor-pointer yymkp edpyz bnjlx" htmlFor="hs-pro-shfloc-gray">

                    <input className="y6rh0 efj22 gffh2 fsj2t ftf66 jw8en qgcqn checked:text-line-3 disabled:opacity-50 disabled:pointer-events-none" id="hs-pro-shfloc-gray" type="checkbox" />

                    <span className="s5kuw c4t4j">Gray</span>

                    <span className="ms-auto m859b f1ztf">(63)</span>

                  </label>

                  {/* End Radio */}

                  {/* Radio */}

                  <label className="ltybu group w-full inline-flex items-center cursor-pointer yymkp edpyz bnjlx" htmlFor="hs-pro-shfloc-red">

                    <input className="y6rh0 efj22 e7rcu o2n5n ftf66 jw8en qgcqn checked:text-red-500 disabled:opacity-50 disabled:pointer-events-none" id="hs-pro-shfloc-red" type="checkbox" />

                    <span className="s5kuw c4t4j">Red</span>

                    <span className="ms-auto m859b f1ztf">(32)</span>

                  </label>

                  {/* End Radio */}

                  {/* Radio */}

                  <label className="ltybu group w-full inline-flex items-center cursor-pointer yymkp edpyz bnjlx" htmlFor="hs-pro-shfloc-orange">

                    <input className="y6rh0 efj22 xddc5 xkwxm ftf66 jw8en qgcqn checked:text-orange-500 disabled:opacity-50 disabled:pointer-events-none" id="hs-pro-shfloc-orange" type="checkbox" />

                    <span className="s5kuw c4t4j">Orange</span>

                    <span className="ms-auto m859b f1ztf">(25)</span>

                  </label>

                  {/* End Radio */}

                  {/* Radio */}

                  <label className="ltybu group w-full inline-flex items-center cursor-pointer yymkp edpyz bnjlx" htmlFor="hs-pro-shfloc-yellow">

                    <input className="y6rh0 efj22 pj4z3 twgyv ftf66 jw8en qgcqn checked:text-yellow-500 disabled:opacity-50 disabled:pointer-events-none" id="hs-pro-shfloc-yellow" type="checkbox" />

                    <span className="s5kuw c4t4j">Yellow</span>

                    <span className="ms-auto m859b f1ztf">(15)</span>

                  </label>

                  {/* End Radio */}

                  {/* Radio */}

                  <label className="ltybu group w-full inline-flex items-center cursor-pointer yymkp edpyz bnjlx" htmlFor="hs-pro-shfloc-green">

                    <input className="y6rh0 efj22 ij5jy vwuf9 ftf66 jw8en qgcqn checked:text-green-500 disabled:opacity-50 disabled:pointer-events-none" id="hs-pro-shfloc-green" type="checkbox" />

                    <span className="s5kuw c4t4j">Green</span>

                    <span className="ms-auto m859b f1ztf">(12)</span>

                  </label>

                  {/* End Radio */}

                  {/* Radio */}

                  <label className="ltybu group w-full inline-flex items-center cursor-pointer yymkp edpyz bnjlx" htmlFor="hs-pro-shfloc-blue">

                    <input className="y6rh0 efj22 q9ngj x1bre ftf66 jw8en qgcqn checked:text-blue-500 disabled:opacity-50 disabled:pointer-events-none" id="hs-pro-shfloc-blue" type="checkbox" />

                    <span className="s5kuw c4t4j">Blue</span>

                    <span className="ms-auto m859b f1ztf">(86)</span>

                  </label>

                  {/* End Radio */}

                </div>

                {/* End Grid */}

              </div>

              {/* End Card */}

              {/* Card */}

              <div className="en2kw s6i1l edpyz cirj5">

                <div className="a3olr">

                  <span className="at2zb yymkp c4t4j">Price</span>

                </div>

                <div className="a3olr">

                  {/* List */}

                  <div className="space-y-0.5">

                    {/* Checkbox */}

                    <div className="flex items-center">

                      <label className="ltybu group w-full inline-flex items-center cursor-pointer yymkp edpyz bnjlx" htmlFor="hs-pro-shfloc-0-25">

                        <input className="y6rh0 x215h robkw fsj2t ftf66 cirj5 s7mjk jw8en qgcqn checked:bg-primary-checked checked:border-primary-checked disabled:opacity-50 disabled:pointer-events-none" id="hs-pro-shfloc-0-25" type="checkbox" />

                        <span className="s5kuw c4t4j">$0-$25</span>

                        <span className="ms-auto m859b f1ztf">(53)</span>

                      </label>

                    </div>

                    {/* End Checkbox */}

                    {/* Checkbox */}

                    <div className="flex items-center">

                      <label className="ltybu group w-full inline-flex items-center cursor-pointer yymkp edpyz bnjlx" htmlFor="hs-pro-shfloc-25-50">

                        <input className="y6rh0 x215h robkw fsj2t ftf66 cirj5 s7mjk jw8en qgcqn checked:bg-primary-checked checked:border-primary-checked disabled:opacity-50 disabled:pointer-events-none" id="hs-pro-shfloc-25-50" type="checkbox" />

                        <span className="s5kuw c4t4j">$25-$50</span>

                        <span className="ms-auto m859b f1ztf">(92)</span>

                      </label>

                    </div>

                    {/* End Checkbox */}

                    {/* Checkbox */}

                    <div className="flex items-center">

                      <label className="ltybu group w-full inline-flex items-center cursor-pointer yymkp edpyz bnjlx" htmlFor="hs-pro-shfloc-50-100">

                        <input className="y6rh0 x215h robkw fsj2t ftf66 cirj5 s7mjk jw8en qgcqn checked:bg-primary-checked checked:border-primary-checked disabled:opacity-50 disabled:pointer-events-none" id="hs-pro-shfloc-50-100" type="checkbox" />

                        <span className="s5kuw c4t4j">$50-$100</span>

                        <span className="ms-auto m859b f1ztf">(135)</span>

                      </label>

                    </div>

                    {/* End Checkbox */}

                    {/* Checkbox */}

                    <div className="flex items-center">

                      <label className="ltybu group w-full inline-flex items-center cursor-pointer yymkp edpyz bnjlx" htmlFor="hs-pro-shfloc-100-150">

                        <input className="y6rh0 x215h robkw fsj2t ftf66 cirj5 s7mjk jw8en qgcqn checked:bg-primary-checked checked:border-primary-checked disabled:opacity-50 disabled:pointer-events-none" id="hs-pro-shfloc-100-150" type="checkbox" />

                        <span className="s5kuw c4t4j">$100-$150</span>

                        <span className="ms-auto m859b f1ztf">(27)</span>

                      </label>

                    </div>

                    {/* End Checkbox */}

                    {/* Checkbox */}

                    <div className="flex items-center">

                      <label className="ltybu group w-full inline-flex items-center cursor-pointer yymkp edpyz bnjlx" htmlFor="hs-pro-shfloc-150-plus">

                        <input className="y6rh0 x215h robkw fsj2t ftf66 cirj5 s7mjk jw8en qgcqn checked:bg-primary-checked checked:border-primary-checked disabled:opacity-50 disabled:pointer-events-none" id="hs-pro-shfloc-150-plus" type="checkbox" />

                        <span className="s5kuw c4t4j">$150+</span>

                        <span className="ms-auto m859b f1ztf">(3)</span>

                      </label>

                    </div>

                    {/* End Checkbox */}

                  </div>

                  {/* End List */}

                  {/* Range Slider */}

                  <div className="mfc8e fkl1d">

                    <div className="flex lp3ls w-full x57ta">

                      <div className="flex items-center yymkp c4t4j">

                        <div className="rm4xc jj0by" id="hs-pass-values-to-html-elements-min-target">250</div>

                        -

                        <div className="rm4xc jj0by" id="hs-pass-values-to-html-elements-max-target">750</div>

                      </div>

                    </div>

                    <label className="rfrdb">Example range</label>

                    <div className="--prevent-on-load-init" data-hs-range-slider='{"eu67d": [250, 750],"range": {"min": 0,"max": 1000},"formatter": {"type": "integer","prefix": "$"},"connect": true,"cssClasses": {"target": "relative khtwp nj29a nck10","base": "e9n2b relative s77z6","origin": "absolute bq7k1 m8htk e9n2b origin-[0_0] nj29a","handle": "absolute ue5ra m8htk optiv s6i1l yg6f2 gofqd nj29a cursor-pointer lqv4d -translate-y-2/4","connects": "relative wxk9e e9n2b nj29a overflow-hidden","connect": "absolute bq7k1 m8htk s77z6 e9n2b pm6ks origin-[0_0] ","touchArea": "absolute -top-1 -bottom-1 -start-1 -end-1"}}' id="hs-pass-values-to-html-elements" />

                  </div>

                  {/* End Range Slider */}

                </div>

              </div>

              {/* End Card */}

              {/* Card */}

              <div className="en2kw s6i1l edpyz cirj5">

                <div className="a3olr">

                  <span className="at2zb yymkp c4t4j">Fit</span>

                </div>

                {/* List */}

                <div className="space-y-0.5">

                  {/* Checkbox */}

                  <div className="flex items-center">

                    <label className="ltybu group w-full inline-flex items-center cursor-pointer yymkp edpyz bnjlx" htmlFor="hs-pro-shfloc-classic">

                      <input className="y6rh0 x215h robkw fsj2t ftf66 cirj5 s7mjk jw8en qgcqn checked:bg-primary-checked checked:border-primary-checked disabled:opacity-50 disabled:pointer-events-none" id="hs-pro-shfloc-classic" type="checkbox" />

                      <span className="s5kuw c4t4j">Classic</span>

                      <span className="ms-auto m859b f1ztf">(38)</span>

                    </label>

                  </div>

                  {/* End Checkbox */}

                  {/* Checkbox */}

                  <div className="flex items-center">

                    <label className="ltybu group w-full inline-flex items-center cursor-pointer yymkp edpyz bnjlx" htmlFor="hs-pro-shfloc-modern">

                      <input className="y6rh0 x215h robkw fsj2t ftf66 cirj5 s7mjk jw8en qgcqn checked:bg-primary-checked checked:border-primary-checked disabled:opacity-50 disabled:pointer-events-none" id="hs-pro-shfloc-modern" type="checkbox" />

                      <span className="s5kuw c4t4j">Modern</span>

                      <span className="ms-auto m859b f1ztf">(1)</span>

                    </label>

                  </div>

                  {/* End Checkbox */}

                  {/* Checkbox */}

                  <div className="flex items-center">

                    <label className="ltybu group w-full inline-flex items-center cursor-pointer yymkp edpyz bnjlx" htmlFor="hs-pro-shfloc-regular">

                      <input className="y6rh0 x215h robkw fsj2t ftf66 cirj5 s7mjk jw8en qgcqn checked:bg-primary-checked checked:border-primary-checked disabled:opacity-50 disabled:pointer-events-none" id="hs-pro-shfloc-regular" type="checkbox" />

                      <span className="s5kuw c4t4j">Regular</span>

                      <span className="ms-auto m859b f1ztf">(135)</span>

                    </label>

                  </div>

                  {/* End Checkbox */}

                  {/* Checkbox */}

                  <div className="flex items-center">

                    <label className="ltybu group w-full inline-flex items-center cursor-pointer yymkp edpyz bnjlx" htmlFor="hs-pro-shfloc-relaxed">

                      <input className="y6rh0 x215h robkw fsj2t ftf66 cirj5 s7mjk jw8en qgcqn checked:bg-primary-checked checked:border-primary-checked disabled:opacity-50 disabled:pointer-events-none" id="hs-pro-shfloc-relaxed" type="checkbox" />

                      <span className="s5kuw c4t4j">Relaxed</span>

                      <span className="ms-auto m859b f1ztf">(26)</span>

                    </label>

                  </div>

                  {/* End Checkbox */}

                  {/* Checkbox */}

                  <div className="flex items-center">

                    <label className="ltybu group w-full inline-flex items-center cursor-pointer yymkp edpyz bnjlx" htmlFor="hs-pro-shfloc-skinny">

                      <input className="y6rh0 x215h robkw fsj2t ftf66 cirj5 s7mjk jw8en qgcqn checked:bg-primary-checked checked:border-primary-checked disabled:opacity-50 disabled:pointer-events-none" id="hs-pro-shfloc-skinny" type="checkbox" />

                      <span className="s5kuw c4t4j">Skinny</span>

                      <span className="ms-auto m859b f1ztf">(3)</span>

                    </label>

                  </div>

                  {/* End Checkbox */}

                  {/* Checkbox */}

                  <div className="flex items-center">

                    <label className="ltybu group w-full inline-flex items-center cursor-pointer yymkp edpyz bnjlx" htmlFor="hs-pro-shfloc-slim">

                      <input className="y6rh0 x215h robkw fsj2t ftf66 cirj5 s7mjk jw8en qgcqn checked:bg-primary-checked checked:border-primary-checked disabled:opacity-50 disabled:pointer-events-none" id="hs-pro-shfloc-slim" type="checkbox" />

                      <span className="s5kuw c4t4j">Slim</span>

                      <span className="ms-auto m859b f1ztf">(30)</span>

                    </label>

                  </div>

                  {/* End Checkbox */}

                  {/* Checkbox */}

                  <div className="flex items-center">

                    <label className="ltybu group w-full inline-flex items-center cursor-pointer yymkp edpyz bnjlx" htmlFor="hs-pro-shfloc-straight">

                      <input className="y6rh0 x215h robkw fsj2t ftf66 cirj5 s7mjk jw8en qgcqn checked:bg-primary-checked checked:border-primary-checked disabled:opacity-50 disabled:pointer-events-none" id="hs-pro-shfloc-straight" type="checkbox" />

                      <span className="s5kuw c4t4j">Straight</span>

                      <span className="ms-auto m859b f1ztf">(9)</span>

                    </label>

                  </div>

                  {/* End Checkbox */}

                </div>

                {/* End List */}

              </div>

              {/* End Card */}

              {/* Card */}

              <div className="en2kw s6i1l edpyz cirj5">

                <div className="a3olr">

                  <span className="at2zb yymkp c4t4j">Sleeve Length</span>

                </div>

                {/* List */}

                <div className="space-y-0.5">

                  {/* Checkbox */}

                  <div className="flex items-center">

                    <label className="ltybu group w-full inline-flex items-center cursor-pointer yymkp edpyz bnjlx" htmlFor="hs-pro-shfloc-long-sleeve">

                      <input className="y6rh0 x215h robkw fsj2t ftf66 cirj5 s7mjk jw8en qgcqn checked:bg-primary-checked checked:border-primary-checked disabled:opacity-50 disabled:pointer-events-none" id="hs-pro-shfloc-long-sleeve" type="checkbox" />

                      <span className="s5kuw c4t4j">Long Sleeve</span>

                      <span className="ms-auto m859b f1ztf">(56)</span>

                    </label>

                  </div>

                  {/* End Checkbox */}

                  {/* Checkbox */}

                  <div className="flex items-center">

                    <label className="ltybu group w-full inline-flex items-center cursor-pointer yymkp edpyz bnjlx" htmlFor="hs-pro-shfloc-short-sleeve">

                      <input className="y6rh0 x215h robkw fsj2t ftf66 cirj5 s7mjk jw8en qgcqn checked:bg-primary-checked checked:border-primary-checked disabled:opacity-50 disabled:pointer-events-none" id="hs-pro-shfloc-short-sleeve" type="checkbox" />

                      <span className="s5kuw c4t4j">Short Sleeve</span>

                      <span className="ms-auto m859b f1ztf">(78)</span>

                    </label>

                  </div>

                  {/* End Checkbox */}

                  {/* Checkbox */}

                  <div className="flex items-center">

                    <label className="ltybu group w-full inline-flex items-center cursor-pointer yymkp edpyz bnjlx" htmlFor="hs-pro-shfloc-sleeveless">

                      <input className="y6rh0 x215h robkw fsj2t ftf66 cirj5 s7mjk jw8en qgcqn checked:bg-primary-checked checked:border-primary-checked disabled:opacity-50 disabled:pointer-events-none" id="hs-pro-shfloc-sleeveless" type="checkbox" />

                      <span className="s5kuw c4t4j">Sleeveless</span>

                      <span className="ms-auto m859b f1ztf">(2)</span>

                    </label>

                  </div>

                  {/* End Checkbox */}

                </div>

                {/* End List */}

              </div>

              {/* End Card */}

            </div>

          </div>

          {/* End Body */}

          {/* Footer */}

          <div className="uilco r4caq gm0tj">

            <div className="flex items-center my9gz">

              <button aria-expanded="false" className="abuy9 aimp4 w-full inline-flex lp3ls items-center i220p yymkp at2zb edpyz s6i1l mak94 x3ljb k0ser cirj5 bnjlx disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden d298d" data-hs-overlay="#hs-pro-shflo" type="button">

                <svg className="y6rh0 x215h" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                  <path d="M18 6 6 18" />

                  <path d="m6 6 12 12" />

                </svg>

                Clear filters

              </button>

              <button aria-expanded="false" className="abuy9 aimp4 w-full inline-flex lp3ls items-center my9gz yymkp at2zb edpyz z0w76 mak94 dzdw5 cncwr wqd6j disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden cw5w5" data-hs-overlay="#hs-pro-shflo" type="button">

                Show items

              </button>

            </div>

          </div>

          {/* End Footer */}

        </div>

        {/* End Filter Offcanvas */}

      </>

    );

  };



  export default ProductListing;


