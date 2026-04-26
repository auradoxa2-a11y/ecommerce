"use client";

import React, { useEffect } from "react";

import "/public/css/obfuscated.min.css";

import "/public/css/apexcharts.css";

import "/public/css/ProductDetail.css";



const ProductDetail: React.FC = () => {

  useEffect(() => {

    // External JS injection

    const scripts = [

      "/public/js/hs-unavailable-color-themes.js",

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



    // Additional event listeners for overlays and carousels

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



      (function () {

        const lookModal = document.querySelector('#hs-pro-shvilm');

        if (lookModal) {

          const lookModals = document.querySelectorAll('[data-hs-overlay="#hs-pro-shvilm"]');

          const lookCarousel = lookModal.querySelector('[data-hs-carousel]');

          if (lookCarousel) {

            const lookCarouselInstance = (window as any).HSCarousel.getInstance(lookCarousel, true);

            lookModals.forEach((el) => {

              const lookModalInstance = (window as any).HSOverlay.getInstance(el, true);

              if (lookModalInstance) lookModalInstance.element.on('open', () => lookCarouselInstance.element.recalculateWidth());

            });

          }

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

        <link href="https://preline.co/favicon.ico" rel="shortcut icon" />

        <link href="/public/css/css2" rel="stylesheet" />

        <link href="/public/css/obfuscated.min.css" rel="stylesheet" />

        <script src="/public/js/hs-unavailable-color-themes.js"></script>

        <link href="/public/css/apexcharts.css" rel="stylesheet" />

        <main id="content">

          <div className="w-full max-w-[85rem] cti9j gwqpr c4mnv mx-auto">

            <div className="mtz0w qwzvu w-full o3m6v mx-auto">

              <div className="tex4h da7vf maz7q rn6hf">

                <div className="eu7k6">

                  <div className="-ms-1.5 u7c9n">

                    <ol className="flex items-center offh6">

                      <li className="flex items-center">

                        <a className="wq0f5 qn2or flex items-center jdzig yymkp y9dku c4t4j b72le h6ry8 focus:outline-hidden" href="/product-listing">

                          Men

                        </a>

                        <svg aria-hidden="true" className="y6rh0 bz4xx x215h n7lpx" fill="none" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                          <path d="M6 13L10 3" stroke="currentColor" strokeLinecap="round" />

                        </svg>

                      </li>

                      <li className="flex items-center truncate">

                        <a className="wq0f5 qn2or flex items-center truncate jdzig yymkp truncate y9dku c4t4j b72le h6ry8 focus:outline-hidden" href="/product-listing">

                          <span className="truncate">Slippers</span>

                        </a>

                        <svg aria-hidden="true" className="y6rh0 bz4xx x215h n7lpx" fill="none" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                          <path d="M6 13L10 3" stroke="currentColor" strokeLinecap="round" />

                        </svg>

                      </li>

                      <li className="u5noc flex items-center truncate ctc9x c4t4j yymkp truncate">

                        <span className="truncate">Mahabis Classic</span>

                      </li>

                    </ol>

                  </div>

                  <div className="ru3op d89lw">

                    <div className="relative">

                      <div className="relative init" data-hs-carousel='{"loadingClasses": "opacity-0"}'>

                        <div className="hs-carousel flex flex-col sm:flex-row oskez dd1a8">

                          <div className="flex-none zg7pd h6lcm">

                            <div className="hs-carousel-pagination ctnzo flex flex-row sm:flex-col oskez uvnax c7l6q overflow-x-auto sm:overflow-x-hidden sm:overflow-y-auto sm:[&::-webkit-scrollbar]:hidden [&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar-thumb]:rounded-none [&::-webkit-scrollbar-track]:bg-scrollbar-track [&::-webkit-scrollbar-thumb]:bg-scrollbar-thumb">

                              <div className="hs-carousel-pagination-item relative y6rh0 cpkmi y9dku snxxj overflow-hidden cursor-pointer after:absolute after:inset-0 after:size-full after:rounded-md sm:after:rounded-lg mak94 mjfwa hs-carousel-active:border-line-8 hs-carousel-active:after:bg-inverse/10 active">

                                <img alt="Product Image" className="e9n2b fy2yn y9dku snxxj" src="./public/images/photo-1603218183500-7e1d62c3c679" />

                              </div>

                              <div className="hs-carousel-pagination-item relative y6rh0 cpkmi y9dku snxxj overflow-hidden cursor-pointer after:absolute after:inset-0 after:size-full after:rounded-md sm:after:rounded-lg mak94 mjfwa hs-carousel-active:border-line-8 hs-carousel-active:after:bg-inverse/10">

                                <img alt="Product Image" className="e9n2b fy2yn y9dku snxxj" src="./public/images/photo-1603218196423-da6ee214f4cc" />

                              </div>

                              <div className="hs-carousel-pagination-item relative y6rh0 cpkmi y9dku snxxj overflow-hidden cursor-pointer after:absolute after:inset-0 after:size-full after:rounded-md sm:after:rounded-lg mak94 mjfwa hs-carousel-active:border-line-8 hs-carousel-active:after:bg-inverse/10">

                                <img alt="Product Image" className="e9n2b fy2yn y9dku snxxj" src="./public/images/photo-1598343175492-9e7dc0e63cc6" />

                              </div>

                              <div className="hs-carousel-pagination-item relative y6rh0 cpkmi y9dku snxxj overflow-hidden cursor-pointer after:absolute after:inset-0 after:size-full after:rounded-md sm:after:rounded-lg mak94 mjfwa hs-carousel-active:border-line-8 hs-carousel-active:after:bg-inverse/10">

                                <img alt="Product Image" className="e9n2b fy2yn y9dku snxxj" src="./public/images/photo-1603218190297-df1c6af07965" />

                              </div>

                              <div className="hs-carousel-pagination-item relative y6rh0 cpkmi y9dku snxxj overflow-hidden cursor-pointer after:absolute after:inset-0 after:size-full after:rounded-md sm:after:rounded-lg mak94 mjfwa hs-carousel-active:border-line-8 hs-carousel-active:after:bg-inverse/10">

                                <img alt="Product Image" className="e9n2b fy2yn y9dku snxxj" src="./public/images/photo-1603218162086-fba879e8c17a" />

                              </div>

                              <div className="hs-carousel-pagination-item relative y6rh0 cpkmi y9dku snxxj overflow-hidden cursor-pointer after:absolute after:inset-0 after:size-full after:rounded-md sm:after:rounded-lg mak94 mjfwa hs-carousel-active:border-line-8 hs-carousel-active:after:bg-inverse/10">

                                <img alt="Product Image" className="e9n2b fy2yn y9dku snxxj" src="./public/images/photo-1603218167744-4b6371f208c2" />

                              </div>

                              <div className="hs-carousel-pagination-item relative y6rh0 cpkmi y9dku snxxj overflow-hidden cursor-pointer after:absolute after:inset-0 after:size-full after:rounded-md sm:after:rounded-lg mak94 mjfwa hs-carousel-active:border-line-8 hs-carousel-active:after:bg-inverse/10">

                                <img alt="Product Image" className="e9n2b fy2yn y9dku snxxj" src="./public/images/photo-1598343165919-ba35c5a7743e" />

                              </div>

                              <div className="hs-carousel-pagination-item relative y6rh0 cpkmi y9dku snxxj overflow-hidden cursor-pointer after:absolute after:inset-0 after:size-full after:rounded-md sm:after:rounded-lg mak94 mjfwa hs-carousel-active:border-line-8 hs-carousel-active:after:bg-inverse/10">

                                <img alt="Product Image" className="e9n2b fy2yn y9dku snxxj" src="./public/images/photo-1603218178546-6a870b48be2e" />

                              </div>

                              <div className="hs-carousel-pagination-item relative y6rh0 cpkmi y9dku snxxj overflow-hidden cursor-pointer after:absolute after:inset-0 after:size-full after:rounded-md sm:after:rounded-lg mak94 mjfwa hs-carousel-active:border-line-8 hs-carousel-active:after:bg-inverse/10">

                                <img alt="Product Image" className="e9n2b fy2yn y9dku snxxj" src="./public/images/photo-1606846859455-1af0b84947f3" />

                              </div>

                            </div>

                          </div>

                          <div className="relative t6ue9 overflow-hidden pvbb3 ctnzo ed9df r9xyu nck10 edpyz">

                            <div className="hs-carousel-body absolute psxec i1rbz flex flex-nowrap">

                              <div className="hs-carousel-slide active">

                                <img alt="Product Image" className="e9n2b fy2yn edpyz" src="./public/images/photo-1603218183500-7e1d62c3c679(1)" />

                              </div>

                              <div className="hs-carousel-slide">

                                <img alt="Product Image" className="e9n2b fy2yn edpyz" src="./public/images/photo-1603218196423-da6ee214f4cc(1)" />

                              </div>

                              <div className="hs-carousel-slide">

                                <img alt="Product Image" className="e9n2b fy2yn edpyz" src="./public/images/photo-1598343175492-9e7dc0e63cc6(1)" />

                              </div>

                              <div className="hs-carousel-slide">

                                <img alt="Product Image" className="e9n2b fy2yn edpyz" src="./public/images/photo-1603218190297-df1c6af07965(1)" />

                              </div>

                              <div className="hs-carousel-slide">

                                <img alt="Product Image" className="e9n2b fy2yn edpyz" src="./public/images/photo-1603218162086-fba879e8c17a(1)" />

                              </div>

                              <div className="hs-carousel-slide">

                                <img alt="Product Image" className="e9n2b fy2yn edpyz" src="./public/images/photo-1603218167744-4b6371f208c2(1)" />

                              </div>

                              <div className="hs-carousel-slide">

                                <img alt="Product Image" className="e9n2b fy2yn edpyz" src="./public/images/photo-1598343165919-ba35c5a7743e(1)" />

                              </div>

                              <div className="hs-carousel-slide">

                                <img alt="Product Image" className="e9n2b fy2yn edpyz" src="./public/images/photo-1603218178546-6a870b48be2e(1)" />

                              </div>

                              <div className="hs-carousel-slide">

                                <img alt="Product Image" className="e9n2b fy2yn edpyz" src="./public/images/photo-1606846859455-1af0b84947f3(1)" />

                              </div>

                            </div>

                            <div className="absolute o6jzh m8htk gfxdj lmti6">

                              <div className="flex items-center osjzw">

                                <button className="hs-carousel-prev hs-carousel-disabled:opacity-50 hs-carousel-disabled:cursor-default inline-flex lp3ls items-center oh9ou s6i1l mak94 x3ljb k0ser nj29a cirj5 dduyg focus:outline-hidden disabled" disabled type="button">

                                  <span aria-hidden="true" className="rdfzh">

                                    <svg className="y6rh0 optiv" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                                      <path d="m15 18-6-6 6-6" />

                                    </svg>

                                  </span>

                                  <span className="rfrdb">Previous</span>

                                </button>

                                <button className="hs-carousel-next hs-carousel-disabled:opacity-50 hs-carousel-disabled:cursor-default inline-flex lp3ls items-center oh9ou s6i1l mak94 x3ljb k0ser nj29a cirj5 dduyg focus:outline-hidden" type="button">

                                  <span className="rfrdb">Next</span>

                                  <span aria-hidden="true" className="rdfzh">

                                    <svg className="y6rh0 optiv" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                                      <path d="m9 18 6-6-6-6" />

                                    </svg>

                                  </span>

                                </button>

                              </div>

                            </div>

                          </div>

                        </div>

                      </div>

                      <div className="absolute bq7k1 m8htk qqy1w wjvr4">

                        <a className="k85d4 o8oua flex items-center i220p s6i1l at2zb m859b k0ser nj29a cirj5" href="/product-detail#completeTheLook">

                          <svg className="y6rh0 x215h" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                            <path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z" />

                          </svg>

                          Complete the look

                          <svg className="y6rh0 x215h" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                            <path d="m6 9 6 6 6-6" />

                          </svg>

                        </a>

                      </div>

                    </div>

                  </div>

                </div>

                <div className="zwvio">

                  <div className="sx5qw">

                    <p className="p3x4c yymkp f1ztf">Men's Slippers</p>

                    <h1 className="ctc9x btbr3 c4t4j">Mahabis Classic</h1>

                    <p className="liwkv at2zb dxw73 c4t4j">$40</p>

                    <div className="fkl1d">

                      <a className="inline-flex items-center azl7k a8v2i lpc02 focus:outline-hidden jnkmc" href="/product-detail#reviews">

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

                      </a>

                      <p className="m859b f1ztf">Includes reviewers who received this item for free</p>

                    </div>

                    <div className="fkl1d">

                      <h2 className="at2zb c4t4j">Color</h2>

                      <div className="vbvcb flex flex-wrap oskez">

                        <label className="mxukx y9dku flex flex-col lp3ls items-center rm4xc bax7d bo7jm pfp05 tnfy3 wtype cursor-pointer" htmlFor="hs-pro-shgctn1">

                          <input className="hidden" id="hs-pro-shgctn1" name="hs-pro-shgctn" type="radio" value="@@title" />

                          <span className="mxukx kyzhn y9dku" />

                        </label>

                        <label className="mxukx y9dku flex flex-col lp3ls items-center rm4xc bax7d bo7jm pfp05 tnfy3 wtype cursor-pointer" htmlFor="hs-pro-shgctn2">

                          <input className="hidden" id="hs-pro-shgctn2" name="hs-pro-shgctn" type="radio" value="@@title" />

                          <span className="mxukx hl9z1 mak94 mjfwa y9dku" />

                        </label>

                        <label className="mxukx y9dku flex flex-col lp3ls items-center rm4xc bax7d bo7jm pfp05 tnfy3 wtype cursor-pointer" htmlFor="hs-pro-shgctn4">

                          <input checked className="hidden" id="hs-pro-shgctn4" name="hs-pro-shgctn" type="radio" value="@@title" />

                          <span className="mxukx gffh2 y9dku" />

                        </label>

                      </div>

                      <p className="vbvcb m859b f1ztf">Light Grey</p>

                    </div>

                    <div className="fkl1d">

                      <div className="relative init" data-hs-carousel='{"loadingClasses": "opacity-0","isAutoHeight": "true","isAutoPlay": true}'>

                        <div className="hs-carousel relative overflow-hidden w-full nck10 edpyz">

                          <div className="hs-carousel-body flex flex-nowrap b6k1a overflow-hidden transition-[height,transform] wccsv">

                            <div className="hs-carousel-slide rwnnd rm4xc h-auto active">

                              <p className="flex lp3ls items-center my9gz m859b c4t4j">

                                <svg className="y6rh0 x215h" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                                  <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />

                                  <polyline points="16 7 22 7 22 13" />

                                </svg>

                                Trending item - 71 sold in the last day

                              </p>

                            </div>

                            <div className="hs-carousel-slide rwnnd rm4xc h-auto">

                              <p className="flex lp3ls items-center my9gz m859b c4t4j">

                                <svg className="y6rh0 x215h" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                                  <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />

                                  <circle cx="12" cy="12" r="3" />

                                </svg>

                                Popular - 25 people are looking at this now

                              </p>

                            </div>

                            <div className="hs-carousel-slide rwnnd rm4xc h-auto">

                              <p className="flex lp3ls items-center my9gz m859b c4t4j">

                                <svg className="y6rh0 x215h" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                                  <circle cx="12" cy="12" r="10" />

                                  <path d="M12 16v-4" />

                                  <path d="M12 8h.01" />

                                </svg>

                                Model is 6' 0" tall and is wearing size 10.

                              </p>

                            </div>

                          </div>

                        </div>

                      </div>

                    </div>

                    <div className="lxjcs">

                      <div className="flex flex-wrap g86xu items-center oskez">

                        <h2 className="at2zb c4t4j">Size</h2>

                        <button aria-expanded="false" className="inline-flex items-center i220p m859b f1ztf carpj a8v2i bz0ic focus:outline-hidden ti70c" data-hs-overlay="#hs-pro-shpdsgm" type="button">

                          <svg className="y6rh0 x215h" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                            <path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z" />

                            <path d="m14.5 12.5 2-2" />

                            <path d="m11.5 9.5 2-2" />

                            <path d="m8.5 6.5 2-2" />

                            <path d="m17.5 15.5 2-2" />

                          </svg>

                          Size guide

                        </button>

                      </div>

                      <div className="vbvcb tex4h vgg3r osjzw">

                        <label className="n0kov group relative flex lp3ls items-center h7z6o rm4xc m859b mak94 x3ljb k0ser cursor-pointer edpyz h8ubl bax7d vo967 wtype has-disabled:pointer-events-none has-disabled:opacity-70 has-disabled:text-line-2 has-disabled:after:absolute has-disabled:after:inset-0 has-disabled:after:bg-[linear-gradient(to_right_bottom,transparent_calc(50%-1px),var(--color-line-2)_calc(50%-1px),var(--color-line-2)_50%,transparent_50%)]" htmlFor="hs-pro-shfdsr-us-6and5">

                          <input className="hidden" id="hs-pro-shfdsr-us-6and5" name="hs-pro-shfdsr" type="radio" />

                          <span className="block">6.5</span>

                        </label>

                        <label className="n0kov group relative flex lp3ls items-center h7z6o rm4xc m859b mak94 x3ljb k0ser cursor-pointer edpyz h8ubl bax7d vo967 wtype has-disabled:pointer-events-none has-disabled:opacity-70 has-disabled:text-line-2 has-disabled:after:absolute has-disabled:after:inset-0 has-disabled:after:bg-[linear-gradient(to_right_bottom,transparent_calc(50%-1px),var(--color-line-2)_calc(50%-1px),var(--color-line-2)_50%,transparent_50%)]" htmlFor="hs-pro-shfdsr-us-7">

                          <input className="hidden" id="hs-pro-shfdsr-us-7" name="hs-pro-shfdsr" type="radio" />

                          <span className="block">7</span>

                        </label>

                        <label className="n0kov group relative flex lp3ls items-center h7z6o rm4xc m859b mak94 x3ljb k0ser cursor-pointer edpyz h8ubl bax7d vo967 wtype has-disabled:pointer-events-none has-disabled:opacity-70 has-disabled:text-line-2 has-disabled:after:absolute has-disabled:after:inset-0 has-disabled:after:bg-[linear-gradient(to_right_bottom,transparent_calc(50%-1px),var(--color-line-2)_calc(50%-1px),var(--color-line-2)_50%,transparent_50%)]" htmlFor="hs-pro-shfdsr-us-7and5">

                          <input className="hidden" disabled id="hs-pro-shfdsr-us-7and5" name="hs-pro-shfdsr" type="radio" />

                          <span className="block">7.5</span>

                        </label>

                        <label className="n0kov group relative flex lp3ls items-center h7z6o rm4xc m859b mak94 x3ljb k0ser cursor-pointer edpyz h8ubl bax7d vo967 wtype has-disabled:pointer-events-none has-disabled:opacity-70 has-disabled:text-line-2 has-disabled:after:absolute has-disabled:after:inset-0 has-disabled:after:bg-[linear-gradient(to_right_bottom,transparent_calc(50%-1px),var(--color-line-2)_calc(50%-1px),var(--color-line-2)_50%,transparent_50%)]" htmlFor="hs-pro-shfdsr-us-8">

                          <input className="hidden" id="hs-pro-shfdsr-us-8" name="hs-pro-shfdsr" type="radio" />

                          <span className="block">8</span>

                        </label>

                        <label className="n0kov group relative flex lp3ls items-center h7z6o rm4xc m859b mak94 x3ljb k0ser cursor-pointer edpyz h8ubl bax7d vo967 wtype has-disabled:pointer-events-none has-disabled:opacity-70 has-disabled:text-line-2 has-disabled:after:absolute has-disabled:after:inset-0 has-disabled:after:bg-[linear-gradient(to_right_bottom,transparent_calc(50%-1px),var(--color-line-2)_calc(50%-1px),var(--color-line-2)_50%,transparent_50%)]" htmlFor="hs-pro-shfdsr-us-8and5">

                          <input className="hidden" disabled id="hs-pro-shfdsr-us-8and5" name="hs-pro-shfdsr" type="radio" />

                          <span className="block">8.5</span>

                        </label>

                        <label className="n0kov group relative flex lp3ls items-center h7z6o rm4xc m859b mak94 x3ljb k0ser cursor-pointer edpyz h8ubl bax7d vo967 wtype has-disabled:pointer-events-none has-disabled:opacity-70 has-disabled:text-line-2 has-disabled:after:absolute has-disabled:after:inset-0 has-disabled:after:bg-[linear-gradient(to_right_bottom,transparent_calc(50%-1px),var(--color-line-2)_calc(50%-1px),var(--color-line-2)_50%,transparent_50%)]" htmlFor="hs-pro-shfdsr-us-9">

                          <input className="hidden" disabled id="hs-pro-shfdsr-us-9" name="hs-pro-shfdsr" type="radio" />

                          <span className="block">9</span>

                        </label>

                        <label className="n0kov group relative flex lp3ls items-center h7z6o rm4xc m859b mak94 x3ljb k0ser cursor-pointer edpyz h8ubl bax7d vo967 wtype has-disabled:pointer-events-none has-disabled:opacity-70 has-disabled:text-line-2 has-disabled:after:absolute has-disabled:after:inset-0 has-disabled:after:bg-[linear-gradient(to_right_bottom,transparent_calc(50%-1px),var(--color-line-2)_calc(50%-1px),var(--color-line-2)_50%,transparent_50%)]" htmlFor="hs-pro-shfdsr-us-9and5">

                          <input className="hidden" id="hs-pro-shfdsr-us-9and5" name="hs-pro-shfdsr" type="radio" />

                          <span className="block">9.5</span>

                        </label>

                        <label className="n0kov group relative flex lp3ls items-center h7z6o rm4xc m859b mak94 x3ljb k0ser cursor-pointer edpyz h8ubl bax7d vo967 wtype has-disabled:pointer-events-none has-disabled:opacity-70 has-disabled:text-line-2 has-disabled:after:absolute has-disabled:after:inset-0 has-disabled:after:bg-[linear-gradient(to_right_bottom,transparent_calc(50%-1px),var(--color-line-2)_calc(50%-1px),var(--color-line-2)_50%,transparent_50%)]" htmlFor="hs-pro-shfdsr-us-10">

                          <input className="hidden" disabled id="hs-pro-shfdsr-us-10" name="hs-pro-shfdsr" type="radio" />

                          <span className="block">10</span>

                        </label>

                        <label className="n0kov group relative flex lp3ls items-center h7z6o rm4xc m859b mak94 x3ljb k0ser cursor-pointer edpyz h8ubl bax7d vo967 wtype has-disabled:pointer-events-none has-disabled:opacity-70 has-disabled:text-line-2 has-disabled:after:absolute has-disabled:after:inset-0 has-disabled:after:bg-[linear-gradient(to_right_bottom,transparent_calc(50%-1px),var(--color-line-2)_calc(50%-1px),var(--color-line-2)_50%,transparent_50%)]" htmlFor="hs-pro-shfdsr-us-10and5">

                          <input className="hidden" id="hs-pro-shfdsr-us-10and5" name="hs-pro-shfdsr" type="radio" />

                          <span className="block">10.5</span>

                        </label>

                        <label className="n0kov group relative flex lp3ls items-center h7z6o rm4xc m859b mak94 x3ljb k0ser cursor-pointer edpyz h8ubl bax7d vo967 wtype has-disabled:pointer-events-none has-disabled:opacity-70 has-disabled:text-line-2 has-disabled:after:absolute has-disabled:after:inset-0 has-disabled:after:bg-[linear-gradient(to_right_bottom,transparent_calc(50%-1px),var(--color-line-2)_calc(50%-1px),var(--color-line-2)_50%,transparent_50%)]" htmlFor="hs-pro-shfdsr-us-11">

                          <input className="hidden" disabled id="hs-pro-shfdsr-us-11" name="hs-pro-shfdsr" type="radio" />

                          <span className="block">11</span>

                        </label>

                        <label className="n0kov group relative flex lp3ls items-center h7z6o rm4xc m859b mak94 x3ljb k0ser cursor-pointer edpyz h8ubl bax7d vo967 wtype has-disabled:pointer-events-none has-disabled:opacity-70 has-disabled:text-line-2 has-disabled:after:absolute has-disabled:after:inset-0 has-disabled:after:bg-[linear-gradient(to_right_bottom,transparent_calc(50%-1px),var(--color-line-2)_calc(50%-1px),var(--color-line-2)_50%,transparent_50%)]" htmlFor="hs-pro-shfdsr-us-11and5">

                          <input className="hidden" id="hs-pro-shfdsr-us-11and5" name="hs-pro-shfdsr" type="radio" />

                          <span className="block">11.5</span>

                        </label>

                        <label className="n0kov group relative flex lp3ls items-center h7z6o rm4xc m859b mak94 x3ljb k0ser cursor-pointer edpyz h8ubl bax7d vo967 wtype has-disabled:pointer-events-none has-disabled:opacity-70 has-disabled:text-line-2 has-disabled:after:absolute has-disabled:after:inset-0 has-disabled:after:bg-[linear-gradient(to_right_bottom,transparent_calc(50%-1px),var(--color-line-2)_calc(50%-1px),var(--color-line-2)_50%,transparent_50%)]" htmlFor="hs-pro-shfdsr-us-12">

                          <input className="hidden" id="hs-pro-shfdsr-us-12" name="hs-pro-shfdsr" type="radio" />

                          <span className="block">12</span>

                        </label>

                      </div>

                    </div>

                    <div className="vbvcb">

                      <span className="inline-flex items-center jdzig yymkp vd4s8">

                        <svg className="y6rh0 qpvtc" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                          <circle cx="12" cy="12" r="10" />

                          <polyline points="12 6 12 12 16 14" />

                        </svg>

                        Low in stock

                      </span>

                    </div>

                    <div className="ycllq flex oskez">

                      <select className="dvh79 h2il3 u65z8 inline-block s6i1l x3ljb edpyz yymkp k0ser cursor-pointer dduyg ajd3x ajd3x jobdj usqtq disabled:opacity-50 disabled:pointer-events-none">

                        <option selected>1</option>

                        <option>2</option>

                        <option>3</option>

                        <option>4</option>

                        <option>5</option>

                        <option>6</option>

                        <option>7</option>

                        <option>8</option>

                        <option>9</option>

                        <option>10</option>

                      </select>

                      <button className="dvh79 cti9j w-full inline-flex lp3ls items-center my9gz yymkp at2zb edpyz pm6ks mak94 ve4ck bni17 pucrg disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden soa63" type="button">

                        Add to cart

                      </button>

                      <button className="dvh79 cti9j relative inline-flex lp3ls items-center i220p yymkp at2zb edpyz s6i1l mak94 x3ljb k0ser cirj5 dduyg disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden usqtq" type="button">

                        <span className="rfrdb">Favorite</span>

                        <svg className="y6rh0 x215h" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />

                        </svg>

                      </button>

                    </div>

                    <div className="ycllq rm4xc">

                      <p className="yymkp f1ztf">

                        4 interest-free payments of $10 with

                        <span className="ctc9x c4t4j">Klarna.</span>

                      </p>

                      <p>

                        <a className="yymkp f1ztf carpj a8v2i bz0ic focus:outline-hidden ti70c" href="/product-detail#">

                          Learn more

                        </a>

                      </p>

                    </div>

                    <div className="fkl1d">

                      <h2 className="at2zb c4t4j">Shipping</h2>

                      <p className="liwkv yymkp f1ztf">You'll see our shipping options at checkout.</p>

                    </div>

                    <div className="ycllq space-y-3">

                      <div className="flex items-center h7z6o">

                        <svg className="y6rh0 optiv c4t4j" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                          <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />

                          <path d="m9 12 2 2 4-4" />

                        </svg>

                        <div className="t6ue9">

                          <p className="yymkp c4t4j">Secure checkout</p>

                        </div>

                      </div>

                      <div className="flex items-center h7z6o">

                        <svg className="y6rh0 optiv c4t4j" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                          <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />

                          <path d="M3 3v5h5" />

                        </svg>

                        <div className="t6ue9">

                          <p className="yymkp c4t4j">30 days return</p>

                        </div>

                      </div>

                    </div>

                    <div className="ei6q1">

                      <div className="hs-accordion" id="hs-pro-shpd-item-description">

                        <button aria-controls="hs-pro-shpd-description" aria-expanded="false" className="hs-accordion-toggle xxt8a inline-flex g86xu items-center h7z6o w-full at2zb m4rra c4t4j focus:outline-hidden disabled:opacity-50 disabled:pointer-events-none">

                          Description

                          <svg className="hs-accordion-active:hidden block x215h" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                            <path d="m6 9 6 6 6-6" />

                          </svg>

                          <svg className="hs-accordion-active:block hidden x215h" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                            <path d="m18 15-6-6-6 6" />

                          </svg>

                        </button>

                        <div className="e1azp mjfwa">

                          <div aria-labelledby="hs-pro-shpd-item-description" className="hs-accordion-content hidden w-full overflow-hidden transition-[height] d5ksw" id="hs-pro-shpd-description" role="region">

                            <div className="b2fns">

                              <p className="yymkp f1ztf">

                                Sink into pure, simple comfort the moment you step in the door. mahabis classic has a pared-back design for those who love the beautiful yet understated things in life.

                              </p>

                              <ul className="fkl1d q1fho space-y-1">

                                <li className="relative yymkp f1ztf epj9p after:absolute after:top-2 after:start-0 after:inline-block after:size-1 after:bg-secondary after:rounded-full">

                                  Iconic, understated design.

                                </li>

                                <li className="relative yymkp f1ztf epj9p after:absolute after:top-2 after:start-0 after:inline-block after:size-1 after:bg-secondary after:rounded-full">

                                  Premium felt upper.

                                </li>

                                <li className="relative yymkp f1ztf epj9p after:absolute after:top-2 after:start-0 after:inline-block after:size-1 after:bg-secondary after:rounded-full">

                                  100% wool lining.

                                </li>

                                <li className="relative yymkp f1ztf epj9p after:absolute after:top-2 after:start-0 after:inline-block after:size-1 after:bg-secondary after:rounded-full">

                                  Machine washable at 30Â°, remove insoles and wash on a wool/delicates cycle.

                                </li>

                                <li className="relative yymkp f1ztf epj9p after:absolute after:top-2 after:start-0 after:inline-block after:size-1 after:bg-secondary after:rounded-full">

                                  Neoprene heel gently secures your foot in place.

                                </li>

                                <li className="relative yymkp f1ztf epj9p after:absolute after:top-2 after:start-0 after:inline-block after:size-1 after:bg-secondary after:rounded-full">

                                  Contoured footbed for extra support.

                                </li>

                                <li className="relative yymkp f1ztf epj9p after:absolute after:top-2 after:start-0 after:inline-block after:size-1 after:bg-secondary after:rounded-full">

                                  Eco-friendly packaging

                                </li>

                                <li className="relative yymkp f1ztf epj9p after:absolute after:top-2 after:start-0 after:inline-block after:size-1 after:bg-secondary after:rounded-full">

                                  One tree planted for every pair bought

                                </li>

                              </ul>

                            </div>

                          </div>

                        </div>

                      </div>

                      <div className="hs-accordion" id="hs-pro-shpd-item-size-and-fit">

                        <button aria-controls="hs-pro-shpd-size-and-fit" aria-expanded="false" className="hs-accordion-toggle xxt8a inline-flex g86xu items-center h7z6o w-full at2zb m4rra c4t4j focus:outline-hidden disabled:opacity-50 disabled:pointer-events-none">

                          Size and Fit

                          <svg className="hs-accordion-active:hidden block x215h" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                            <path d="m6 9 6 6 6-6" />

                          </svg>

                          <svg className="hs-accordion-active:block hidden x215h" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                            <path d="m18 15-6-6-6 6" />

                          </svg>

                        </button>

                        <div className="e1azp mjfwa">

                          <div aria-labelledby="hs-pro-shpd-item-size-and-fit" className="hs-accordion-content hidden w-full overflow-hidden transition-[height] d5ksw" id="hs-pro-shpd-size-and-fit" role="region">

                            <div className="b2fns">

                              <ul className="q1fho space-y-1">

                                <li className="relative yymkp f1ztf epj9p after:absolute after:top-2 after:start-0 after:inline-block after:size-1 after:bg-secondary after:rounded-full">

                                  For wider feet, we suggest going up a size

                                </li>

                                <li className="relative yymkp f1ztf epj9p after:absolute after:top-2 after:start-0 after:inline-block after:size-1 after:bg-secondary after:rounded-full">

                                  If you're usually a half size, we recommend going for the larger size.

                                </li>

                              </ul>

                            </div>

                          </div>

                        </div>

                      </div>

                      <div className="hs-accordion" id="hs-pro-shpd-item-shipping-and-returns">

                        <button aria-controls="hs-pro-shpd-shipping-and-returns" aria-expanded="false" className="hs-accordion-toggle xxt8a inline-flex g86xu items-center h7z6o w-full at2zb m4rra c4t4j focus:outline-hidden disabled:opacity-50 disabled:pointer-events-none">

                          Shipping and Returns

                          <svg className="hs-accordion-active:hidden block x215h" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                            <path d="m6 9 6 6 6-6" />

                          </svg>

                          <svg className="hs-accordion-active:block hidden x215h" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                            <path d="m18 15-6-6-6 6" />

                          </svg>

                        </button>

                        <div className="e1azp mjfwa">

                          <div aria-labelledby="hs-pro-shpd-item-shipping-and-returns" className="hs-accordion-content hidden w-full overflow-hidden transition-[height] d5ksw" id="hs-pro-shpd-shipping-and-returns" role="region">

                            <div className="b2fns">

                              <p className="yymkp f1ztf">

                                Free standard shipping on orders over $50 and free 30-day returns.

                                <a className="yymkp f1ztf carpj a8v2i bz0ic focus:outline-hidden ti70c" href="/product-detail#">

                                  Learn more.

                                </a>

                              </p>

                              <p className="ljp3z yymkp f1ztf">

                                Returns must be received within 30 days of shipping confirmation. In order to process your return, items must be unworn and tags must be attached.

                              </p>

                            </div>

                          </div>

                        </div>

                      </div>

                    </div>

                    <div className="ei6q1">

                      <h2 className="a3olr at2zb c4t4j">Goes well with...</h2>

                      <div className="relative init" data-hs-carousel='{"loadingClasses": "opacity-0","slidesQty": {"xs": 2},"hasSnapSpacers": false}'>

                        <div className="overflow-x-hidden">

                          <div className="hs-carousel w-full flex">

                            <div className="hs-carousel-body flex flex-nowrap oskez w47j1 wccsv">

                              <div className="hs-carousel-slide active">

                                <div className="group relative">

                                  <div className="relative">

                                    <a className="block ictpa focus:outline-hidden" href="/product-detail">

                                      <img alt="Product Image" className="ictpa" src="./public/images/photo-1699593022913-7068606059c8" />

                                    </a>

                                    <div className="absolute bq7k1 m8htk nnhrf qqy1w wjvr4">

                                      <button className="ckw1y flex lp3ls items-center jdzig nj29a m859b s6i1l k0ser disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden" type="button">

                                        <svg className="y6rh0 xqxx6" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                                          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />

                                        </svg>

                                        <span className="rfrdb">Add to favorites</span>

                                      </button>

                                    </div>

                                  </div>

                                  <a className="after:z-1 after:absolute after:inset-0" href="/product-detail" />

                                  <div className="z3wmw">

                                    <span className="block yymkp k80uv c4t4j">Nike SB Zoom Blazer Mid Electric</span>

                                    <p className="vbvcb yymkp f1ztf">Men's Sneakers</p>

                                    <p className="liwkv at2zb yymkp c4t4j">$150</p>

                                  </div>

                                </div>

                              </div>

                              <div className="hs-carousel-slide active">

                                <div className="group relative">

                                  <div className="relative">

                                    <a className="block ictpa focus:outline-hidden" href="/product-detail">

                                      <img alt="Product Image" className="ictpa" src="./public/images/photo-1708443683334-1e41c52f33ac" />

                                    </a>

                                    <div className="absolute bq7k1 m8htk nnhrf qqy1w wjvr4">

                                      <button className="ckw1y flex lp3ls items-center jdzig nj29a m859b s6i1l k0ser disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden" type="button">

                                        <svg className="y6rh0 xqxx6" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                                          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />

                                        </svg>

                                        <span className="rfrdb">Add to favorites</span>

                                      </button>

                                    </div>

                                  </div>

                                  <a className="after:z-1 after:absolute after:inset-0" href="/product-detail" />

                                  <div className="z3wmw">

                                    <span className="block yymkp k80uv c4t4j">Slim Lyocell Trousers</span>

                                    <p className="vbvcb yymkp f1ztf">Men's Trousers</p>

                                    <p className="liwkv at2zb yymkp c4t4j">$50</p>

                                  </div>

                                </div>

                              </div>

                              <div className="hs-carousel-slide">

                                <div className="group relative">

                                  <div className="relative">

                                    <a className="block ictpa focus:outline-hidden" href="/product-detail">

                                      <img alt="Product Image" className="ictpa" src="./public/images/photo-1627225793904-a2f900a6e4cf" />

                                    </a>

                                    <div className="absolute bq7k1 m8htk nnhrf qqy1w wjvr4">

                                      <button className="ckw1y flex lp3ls items-center jdzig nj29a m859b s6i1l k0ser disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden" type="button">

                                        <svg className="y6rh0 xqxx6" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                                          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />

                                        </svg>

                                        <span className="rfrdb">Add to favorites</span>

                                      </button>

                                    </div>

                                    <div className="absolute bq7k1 i1rbz qqy1w b3k2r rlfos">

                                      <div className="flex flex-col tuxfz">

                                        <p>

                                          <span className="dg39k u5noc wjvr4 s6i1l at2zb m859b k0ser nj29a cirj5">ðŸ”¥ Trending</span>

                                        </p>

                                      </div>

                                    </div>

                                  </div>

                                  <a className="after:z-1 after:absolute after:inset-0" href="/product-detail" />

                                  <div className="z3wmw">

                                    <span className="block yymkp k80uv c4t4j">Everyday Solid White T-Shirt</span>

                                    <p className="vbvcb yymkp f1ztf">Men's T-Shirts</p>

                                    <p className="liwkv at2zb yymkp c4t4j">$30</p>

                                  </div>

                                </div>

                              </div>

                            </div>

                          </div>

                        </div>

                        <button className="hs-carousel-prev hs-carousel-disabled:opacity-50 hs-carousel-disabled:cursor-default absolute ue5ra w4rrl inline-flex lp3ls items-center oh9ou s6i1l mak94 x3ljb k0ser nj29a cirj5 dduyg -translate-y-1/2 focus:outline-hidden disabled" disabled type="button">

                          <span aria-hidden="true" className="rdfzh">

                            <svg className="y6rh0 optiv" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                              <path d="m15 18-6-6 6-6" />

                            </svg>

                          </span>

                          <span className="rfrdb">Previous</span>

                        </button>

                        <button className="hs-carousel-next hs-carousel-disabled:opacity-50 hs-carousel-disabled:cursor-default absolute ue5ra u7uug inline-flex lp3ls items-center oh9ou s6i1l mak94 x3ljb k0ser nj29a cirj5 dduyg -translate-y-1/2 focus:outline-hidden" type="button">

                          <span className="rfrdb">Next</span>

                          <span aria-hidden="true" className="rdfzh">

                            <svg className="y6rh0 optiv" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                              <path d="m9 18 6-6-6-6" />

                            </svg>

                          </span>

                        </button>

                      </div>

                    </div>

                  </div>

                </div>

              </div>

            </div>

          </div>

          <div className="zvof6" id="reviews">

            <div className="szi1h pdpfl w-full max-w-[85rem] cti9j gwqpr c4mnv mx-auto">

              <div className="wfvkq j331t gjryt e1azp mjfwa">

                <div className="flex flex-col sm:flex-wrap sm:flex-row etcpj sm:items-center oskez">

                  <h2 className="at2zb taweu c4t4j">Reviews</h2>

                  <div className="flex flex-wrap items-center">

                    <span className="ia3as m859b rbu8c f1ztf">4 of 12 reviews</span>

                    <div className="mfc8e veyod ou6wn v2gwb" />

                    <div className="relative qcd8a inline-flex items-center">

                      <span className="ia3as m859b rbu8c c4t4j">Sort By:</span>

                      <div className="relative qcd8a inline-flex items-center">

                        <div className="hs-select relative">

                          <select className="hidden" data-hs-select='{"placeholder": "Sort","toggleTag": "\<button type=\"button\" aria-expanded=\"false\"\>\</button\>","toggleClasses": "hs-select-disabled:pointer-events-none hs-select-disabled:opacity-50 relative dg39k u5noc vjpo1 inline-flex y6rh0 lp3ls items-center i220p mak94 ijai8 yymkp f1ztf edpyz a8v2i lpc02 oxpaq focus:outline-hidden jnkmc rjy76 before:absolute before:inset-0 before:z-1","dropdownClasses": "m8htk vbvcb i0yn8 le4bh yj6gw mbl39 mak94 bdwjq ictpa p6d5j","optionClasses": "flex items-center h7z6o abuy9 aimp4 m859b sm:text-[13px] l8tbu o6yko edpyz focus:outline-hidden rpqlg","optionTemplate": "\<div class=\"flex g86xu items-center w-full \"\>\<span data-title\>\</span\>\<span class=\"hidden hs-selected:block \"\>\<svg class=\"y6rh0 xqxx6 c4t4j \" xmlns=\"http:.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"\>\<polyline points=\"20 6 9 17 4 12\"/\>\</svg\>\</span\>\</div\>","extraMarkup": "\<div class=\"absolute ue5ra u7uug cursor-pointer -translate-y-1/2 \"\>\<svg class=\"y6rh0 xqxx6 c4t4j \" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"\>\<path d=\"m6 9 6 6 6-6\"/\>\</svg\>\</div\>"}' style={{ display: "none" }}>

                            <option value="">Choose</option>

                            <option>Relevant</option>

                            <option>Helpful</option>

                            <option selected>Newest</option>

                            <option>Highest rated</option>

                            <option>Lowest rated</option>

                          </select>

                          <button aria-expanded="false" className="hs-select-disabled:pointer-events-none hs-select-disabled:opacity-50 relative dg39k u5noc vjpo1 inline-flex y6rh0 lp3ls items-center i220p mak94 ijai8 yymkp f1ztf edpyz a8v2i lpc02 oxpaq focus:outline-hidden jnkmc rjy76 before:absolute before:inset-0 before:z-1" type="button">

                            <span className="truncate">Newest</span>

                          </button>

                          <div aria-orientation="vertical" className="absolute top-full hidden m8htk vbvcb i0yn8 le4bh yj6gw mbl39 mak94 bdwjq ictpa p6d5j" data-hs-select-dropdown="" role="listbox" tabIndex={-1}>

                            <div className="cursor-pointer flex items-center h7z6o abuy9 aimp4 m859b sm:text-[13px] l8tbu o6yko edpyz focus:outline-hidden rpqlg" data-id="0" data-title-value="Relevant" data-value="Relevant" tabIndex={0}>

                              <div className="flex g86xu items-center w-full">

                                <span data-title="">Relevant</span>

                                <span className="hidden hs-selected:block">

                                  <svg className="y6rh0 xqxx6 c4t4j" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http:.w3.org/2000/svg">

                                    <polyline points="20 6 9 17 4 12" />

                                  </svg>

                                </span>

                              </div>

                            </div>

                            <div className="cursor-pointer flex items-center h7z6o abuy9 aimp4 m859b sm:text-[13px] l8tbu o6yko edpyz focus:outline-hidden rpqlg" data-id="1" data-title-value="Helpful" data-value="Helpful" tabIndex={1}>

                              <div className="flex g86xu items-center w-full">

                                <span data-title="">Helpful</span>

                                <span className="hidden hs-selected:block">

                                  <svg className="y6rh0 xqxx6 c4t4j" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http:.w3.org/2000/svg">

                                    <polyline points="20 6 9 17 4 12" />

                                  </svg>

                                </span>

                              </div>

                            </div>

                            <div className="cursor-pointer selected flex items-center h7z6o abuy9 aimp4 m859b sm:text-[13px] l8tbu o6yko edpyz focus:outline-hidden rpqlg" data-id="2" data-title-value="Newest" data-value="Newest" tabIndex={2}>

                              <div className="flex g86xu items-center w-full">

                                <span data-title="">Newest</span>

                                <span className="hidden hs-selected:block">

                                  <svg className="y6rh0 xqxx6 c4t4j" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http:.w3.org/2000/svg">

                                    <polyline points="20 6 9 17 4 12" />

                                  </svg>

                                </span>

                              </div>

                            </div>

                            <div className="cursor-pointer flex items-center h7z6o abuy9 aimp4 m859b sm:text-[13px] l8tbu o6yko edpyz focus:outline-hidden rpqlg" data-id="3" data-title-value="Highest rated" data-value="Highest rated" tabIndex={3}>

                              <div className="flex g86xu items-center w-full">

                                <span data-title="">Highest rated</span>

                                <span className="hidden hs-selected:block">

                                  <svg className="y6rh0 xqxx6 c4t4j" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http:.w3.org/2000/svg">

                                    <polyline points="20 6 9 17 4 12" />

                                  </svg>

                                </span>

                              </div>

                            </div>

                            <div className="cursor-pointer flex items-center h7z6o abuy9 aimp4 m859b sm:text-[13px] l8tbu o6yko edpyz focus:outline-hidden rpqlg" data-id="4" data-title-value="Lowest rated" data-value="Lowest rated" tabIndex={4}>

                              <div className="flex g86xu items-center w-full">

                                <span data-title="">Lowest rated</span>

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

                    </div>

                  </div>

                </div>

              </div>

              <div className="tex4h da7vf tyrtw b1tj3 br78f">

                <div className="wxwa6">

                  <div className="ru3op d89lw">

                    <div className="i2fgn xyz4m r4caq apc4n azhag phna0 a70al">

                      <div className="flex items-center q3gap">

                        <p className="ctc9x ghtdh c4t4j">4.7</p>

                        <div className="t6ue9">

                          <div className="flex jdzig">

                            <svg className="y6rh0 xqxx6 s7mjk" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                              <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />

                            </svg>

                            <svg className="y6rh0 xqxx6 s7mjk" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                              <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />

                            </svg>

                            <svg className="y6rh0 xqxx6 s7mjk" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                              <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />

                            </svg>

                            <svg className="y6rh0 xqxx6 s7mjk" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                              <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />

                            </svg>

                            <svg className="y6rh0 xqxx6 s7mjk" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                              <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />

                            </svg>

                          </div>

                          <div className="liwkv flex items-center osjzw">

                            <p className="m859b f1ztf">12 reviews</p>

                            <span className="wq0f5 o8oua inline-flex items-center i220p m859b at2zb asrt2 c4t4j nj29a dark:bg-teal-500/30">

                              Verified by

                              <span className="qcol8">Shop</span>

                            </span>

                          </div>

                        </div>

                      </div>

                      <p className="ljp3z m859b f1ztf">10 out of 12 (92%) reviewers recommend this product</p>

                    </div>

                    <div className="i2fgn xyz4m r4caq apc4n azhag phna0 a70al">

                      <h3 className="a3olr yymkp at2zb c4t4j">Rating snapshot</h3>

                      <div className="space-y-2">

                        <div className="flex items-center haw2c">

                          <span className="jj0by m859b f1ztf">5 stars</span>

                          <div aria-valuemax="100" aria-valuemin="0" aria-valuenow="60" className="flex w-full uyp7t ahypv nj29a overflow-hidden" role="progressbar">

                            <div className="flex flex-col lp3ls overflow-hidden z0w76 m859b cncwr rm4xc nj29a offh6" style={{ width: "80%" }} />

                          </div>

                          <span className="oqyg2 m859b f1ztf">10</span>

                        </div>

                        <div className="flex items-center haw2c">

                          <span className="jj0by m859b f1ztf">4 stars</span>

                          <div aria-valuemax="100" aria-valuemin="0" aria-valuenow="20" className="flex w-full uyp7t ahypv nj29a overflow-hidden" role="progressbar">

                            <div className="flex flex-col lp3ls overflow-hidden z0w76 m859b cncwr rm4xc nj29a offh6" style={{ width: "10%" }} />

                          </div>

                          <span className="oqyg2 m859b f1ztf">1</span>

                        </div>

                        <div className="flex items-center haw2c">

                          <span className="jj0by m859b f1ztf">3 stars</span>

                          <div aria-valuemax="100" aria-valuemin="0" aria-valuenow="10" className="flex w-full uyp7t ahypv nj29a overflow-hidden" role="progressbar">

                            <div className="flex flex-col lp3ls overflow-hidden z0w76 m859b cncwr rm4xc nj29a offh6" style={{ width: "10%" }} />

                          </div>

                          <span className="oqyg2 m859b f1ztf">1</span>

                        </div>

                        <div className="flex items-center haw2c">

                          <span className="jj0by m859b f1ztf">2 stars</span>

                          <div aria-valuemax="100" aria-valuemin="0" aria-valuenow="0" className="flex w-full uyp7t ahypv nj29a overflow-hidden" role="progressbar">

                            <div className="flex flex-col lp3ls overflow-hidden z0w76 m859b cncwr rm4xc nj29a offh6" style={{ width: "0%" }} />

                          </div>

                          <span className="oqyg2 m859b f1ztf">0</span>

                        </div>

                        <div className="flex items-center haw2c">

                          <span className="jj0by m859b f1ztf">1 star</span>

                          <div aria-valuemax="100" aria-valuemin="0" aria-valuenow="0" className="flex w-full uyp7t ahypv nj29a overflow-hidden" role="progressbar">

                            <div className="flex flex-col lp3ls overflow-hidden z0w76 m859b cncwr rm4xc nj29a offh6" style={{ width: "0%" }} />

                          </div>

                          <span className="oqyg2 m859b f1ztf">0</span>

                        </div>

                      </div>

                    </div>

                    <div className="i2fgn xyz4m r4caq apc4n azhag phna0 a70al">

                      <h3 className="a3olr yymkp at2zb c4t4j">Filter by star rating</h3>

                      <div className="tex4h ld6qx osjzw">

                        <label className="n0kov group relative flex lp3ls items-center h7z6o rm4xc m859b mak94 x3ljb k0ser cursor-pointer edpyz h8ubl bax7d vo967 wtype has-disabled:pointer-events-none has-disabled:opacity-70 has-disabled:text-line-2 has-disabled:after:absolute has-disabled:after:inset-0 has-disabled:after:bg-[linear-gradient(to_right_bottom,transparent_calc(50%-1px),var(--color-line-2)_calc(50%-1px),var(--color-line-2)_50%,transparent_50%)]" htmlFor="hs-pro-shpror1star">

                          <input className="hidden" id="hs-pro-shpror1star" name="hs-pro-shpror" type="checkbox" />

                          <span className="block">

                            1

                            <svg className="y6rh0 x215h p3x4c group-has-checked:fill-primary" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />

                            </svg>

                          </span>

                        </label>

                        <label className="n0kov group relative flex lp3ls items-center h7z6o rm4xc m859b mak94 x3ljb k0ser cursor-pointer edpyz h8ubl bax7d vo967 wtype has-disabled:pointer-events-none has-disabled:opacity-70 has-disabled:text-line-2 has-disabled:after:absolute has-disabled:after:inset-0 has-disabled:after:bg-[linear-gradient(to_right_bottom,transparent_calc(50%-1px),var(--color-line-2)_calc(50%-1px),var(--color-line-2)_50%,transparent_50%)]" htmlFor="hs-pro-shpror2star">

                          <input className="hidden" id="hs-pro-shpror2star" name="hs-pro-shpror" type="checkbox" />

                          <span className="block">

                            2

                            <svg className="y6rh0 x215h p3x4c group-has-checked:fill-primary" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />

                            </svg>

                          </span>

                        </label>

                        <label className="n0kov group relative flex lp3ls items-center h7z6o rm4xc m859b mak94 x3ljb k0ser cursor-pointer edpyz h8ubl bax7d vo967 wtype has-disabled:pointer-events-none has-disabled:opacity-70 has-disabled:text-line-2 has-disabled:after:absolute has-disabled:after:inset-0 has-disabled:after:bg-[linear-gradient(to_right_bottom,transparent_calc(50%-1px),var(--color-line-2)_calc(50%-1px),var(--color-line-2)_50%,transparent_50%)]" htmlFor="hs-pro-shpror3star">

                          <input className="hidden" id="hs-pro-shpror3star" name="hs-pro-shpror" type="checkbox" />

                          <span className="block">

                            3

                            <svg className="y6rh0 x215h p3x4c group-has-checked:fill-primary" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />

                            </svg>

                          </span>

                        </label>

                        <label className="n0kov group relative flex lp3ls items-center h7z6o rm4xc m859b mak94 x3ljb k0ser cursor-pointer edpyz h8ubl bax7d vo967 wtype has-disabled:pointer-events-none has-disabled:opacity-70 has-disabled:text-line-2 has-disabled:after:absolute has-disabled:after:inset-0 has-disabled:after:bg-[linear-gradient(to_right_bottom,transparent_calc(50%-1px),var(--color-line-2)_calc(50%-1px),var(--color-line-2)_50%,transparent_50%)]" htmlFor="hs-pro-shpror4star">

                          <input className="hidden" id="hs-pro-shpror4star" name="hs-pro-shpror" type="checkbox" />

                          <span className="block">

                            4

                            <svg className="y6rh0 x215h p3x4c group-has-checked:fill-primary" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />

                            </svg>

                          </span>

                        </label>

                        <label className="n0kov group relative flex lp3ls items-center h7z6o rm4xc m859b mak94 x3ljb k0ser cursor-pointer edpyz h8ubl bax7d vo967 wtype has-disabled:pointer-events-none has-disabled:opacity-70 has-disabled:text-line-2 has-disabled:after:absolute has-disabled:after:inset-0 has-disabled:after:bg-[linear-gradient(to_right_bottom,transparent_calc(50%-1px),var(--color-line-2)_calc(50%-1px),var(--color-line-2)_50%,transparent_50%)]" htmlFor="hs-pro-shpror5star">

                          <input className="hidden" id="hs-pro-shpror5star" name="hs-pro-shpror" type="checkbox" />

                          <span className="block">

                            5

                            <svg className="y6rh0 x215h p3x4c group-has-checked:fill-primary" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />

                            </svg>

                          </span>

                        </label>

                      </div>

                    </div>

                    <div className="i2fgn xyz4m r4caq apc4n azhag phna0 a70al">

                      <h3 className="x57ta yymkp at2zb c4t4j">Customer rating</h3>

                      <div className="space-y-10">

                        <div className="space-y-2">

                          <div className="flex items-center my9gz">

                            <svg className="y6rh0 optiv c4t4j" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                              <path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526" />

                              <circle cx="12" cy="8" r="6" />

                            </svg>

                            <h3 className="yymkp at2zb c4t4j">Quality</h3>

                          </div>

                          <div aria-valuemax="100" aria-valuemin="0" aria-valuenow="25" className="relative w-full khtwp ahypv nj29a" role="progressbar">

                            <div className="absolute ue5ra u2svv j7l7b nj29a z0w76 -translate-y-1/2" style={{ left: "25%" }} />

                          </div>

                          <div className="flex g86xu items-center q3gap">

                            <span className="m859b f1ztf">Runs tight</span>

                            <span className="m859b f1ztf">Runs loose</span>

                          </div>

                        </div>

                        <div className="space-y-2">

                          <div className="flex items-center my9gz">

                            <svg className="y6rh0 optiv c4t4j" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                              <path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z" />

                              <path d="m14.5 12.5 2-2" />

                              <path d="m11.5 9.5 2-2" />

                              <path d="m8.5 6.5 2-2" />

                              <path d="m17.5 15.5 2-2" />

                            </svg>

                            <h3 className="yymkp at2zb c4t4j">Fit</h3>

                          </div>

                          <div aria-valuemax="100" aria-valuemin="0" aria-valuenow="65" className="relative w-full khtwp ahypv nj29a" role="progressbar">

                            <div className="absolute ue5ra u2svv j7l7b nj29a z0w76 -translate-y-1/2" style={{ left: "65%" }} />

                          </div>

                          <div className="flex g86xu items-center q3gap">

                            <span className="m859b f1ztf">Runs small</span>

                            <span className="m859b f1ztf">Runs tight</span>

                          </div>

                        </div>

                        <div className="space-y-2">

                          <div className="flex items-center my9gz">

                            <svg className="y6rh0 optiv c4t4j" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                              <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />

                              <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />

                            </svg>

                            <h3 className="yymkp at2zb c4t4j">Comfort</h3>

                          </div>

                          <div aria-valuemax="100" aria-valuemin="0" aria-valuenow="75" className="relative w-full khtwp ahypv nj29a" role="progressbar">

                            <div className="absolute ue5ra u2svv j7l7b nj29a z0w76 -translate-y-1/2" style={{ left: "75%" }} />

                          </div>

                          <div className="flex g86xu items-center q3gap">

                            <span className="m859b f1ztf">Uncomfortable</span>

                            <span className="m859b f1ztf">Very comfortable</span>

                          </div>

                        </div>

                      </div>

                    </div>

                  </div>

                </div>

                <div className="zwvio wxvhl q4gjf fehhg tczu4 sxceu r4caq mjfwa">

                  <div className="ggktd f3bmb e1azp apc4n y8a3d v77h5 u7zb2">

                    <div className="flex items-center azl7k">

                      <svg className="y6rh0 xqxx6 s7mjk" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />

                      </svg>

                      <svg className="y6rh0 xqxx6 s7mjk" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />

                      </svg>

                      <svg className="y6rh0 xqxx6 s7mjk" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />

                      </svg>

                      <svg className="y6rh0 xqxx6 s7mjk" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />

                      </svg>

                      <svg className="y6rh0 xqxx6 s7mjk" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />

                      </svg>

                      <span className="s5kuw m859b f1ztf">Highly recommended</span>

                    </div>

                    <div className="ljp3z flex flex-wrap g86xu items-center oskez">

                      <h3 className="ctc9x c4t4j">Comfortable relaxed fit</h3>

                      <p className="text-[13px] f1ztf">13 hours ago</p>

                    </div>

                    <div className="ljp3z flex osjzw">

                      <img alt="Review Image" className="y6rh0 cpkmi nck10 edpyz" src="./public/images/photo-1598538423445-dec578db1bf8" />

                      <img alt="Review Image" className="y6rh0 cpkmi nck10 edpyz" src="./public/images/photo-1598538472450-92865d69291b" />

                    </div>

                    <p className="ljp3z yymkp c4t4j">

                      The most stylish and funky slippers l've ever owned! Much admired by friends and family.

                    </p>

                    <div className="ylbo0 flex flex-wrap flex-col sm:flex-row etcpj sm:items-center osjzw">

                      <div className="flex items-center g26qa">

                        <h6 className="ctc9x yymkp c4t4j">runMiles</h6>

                        <span className="m859b f1ztf">â€”</span>

                        <div className="inline-flex items-center jdzig">

                          <svg className="y6rh0 x215h f1ztf" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />

                            <path d="m9 12 2 2 4-4" />

                          </svg>

                          <p className="m859b f1ztf">Verified customer</p>

                        </div>

                      </div>

                      <div className="flex flex-wrap items-center oskez">

                        <span className="text-[13px] f1ztf">Helpful?</span>

                        <button className="flex items-center i220p text-[13px] f1ztf cihbd focus:outline-hidden" type="button">

                          <svg className="y6rh0 xqxx6" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                            <path d="M7 10v12" />

                            <path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" />

                          </svg>

                          (2)

                        </button>

                        <button className="flex items-center i220p text-[13px] f1ztf cihbd focus:outline-hidden" type="button">

                          <svg className="y6rh0 xqxx6" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                            <path d="M17 14V2" />

                            <path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z" />

                          </svg>

                          (0)

                        </button>

                        <button className="text-[13px] f1ztf carpj a8v2i cihbd focus:outline-hidden hj22m" type="button">

                          Report

                        </button>

                      </div>

                    </div>

                  </div>

                  <div className="ggktd f3bmb e1azp apc4n y8a3d v77h5 u7zb2">

                    <div className="flex items-center azl7k">

                      <svg className="y6rh0 xqxx6 s7mjk" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />

                      </svg>

                      <svg className="y6rh0 xqxx6 s7mjk" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />

                      </svg>

                      <svg className="y6rh0 xqxx6 s7mjk" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />

                      </svg>

                      <svg className="y6rh0 xqxx6 s7mjk" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />

                      </svg>

                      <svg className="y6rh0 xqxx6 s7mjk" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />

                      </svg>

                      <span className="s5kuw m859b f1ztf">Highly recommended</span>

                    </div>

                    <div className="ljp3z flex flex-wrap g86xu items-center oskez">

                      <h3 className="ctc9x c4t4j">Top Choice Shoes!</h3>

                      <p className="text-[13px] f1ztf">5 days ago</p>

                    </div>

                    <div className="ljp3z flex osjzw">

                      <img alt="Review Image" className="y6rh0 cpkmi nck10 edpyz" src="./public/images/photo-1598342991184-db235a7e49d8" />

                      <img alt="Review Image" className="y6rh0 cpkmi nck10 edpyz" src="./public/images/photo-1598342991207-cde150d8e9b1" />

                      <img alt="Review Image" className="y6rh0 cpkmi nck10 edpyz" src="./public/images/photo-1598538423445-dec578db1bf8" />

                    </div>

                    <p className="ljp3z yymkp c4t4j">

                      I've done a review but I don't mind gloating about your product. The pair I have now are my 3rd and love the comfort, design and now the new white sole.

                    </p>

                    <div className="ylbo0 flex flex-wrap flex-col sm:flex-row etcpj sm:items-center osjzw">

                      <div className="flex items-center g26qa">

                        <h6 className="ctc9x yymkp c4t4j">Sam</h6>

                        <span className="m859b f1ztf">â€”</span>

                        <div className="inline-flex items-center jdzig">

                          <svg className="y6rh0 x215h f1ztf" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />

                            <path d="m9 12 2 2 4-4" />

                          </svg>

                          <p className="m859b f1ztf">Verified customer</p>

                        </div>

                      </div>

                      <div className="flex flex-wrap items-center oskez">

                        <span className="text-[13px] f1ztf">Helpful?</span>

                        <button className="flex items-center i220p text-[13px] f1ztf cihbd focus:outline-hidden" type="button">

                          <svg className="y6rh0 xqxx6" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                            <path d="M7 10v12" />

                            <path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" />

                          </svg>

                          (1)

                        </button>

                        <button className="flex items-center i220p text-[13px] f1ztf cihbd focus:outline-hidden" type="button">

                          <svg className="y6rh0 xqxx6" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                            <path d="M17 14V2" />

                            <path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z" />

                          </svg>

                          (0)

                        </button>

                        <button className="text-[13px] f1ztf carpj a8v2i cihbd focus:outline-hidden hj22m" type="button">

                          Report

                        </button>

                      </div>

                    </div>

                  </div>

                  <div className="ggktd f3bmb e1azp apc4n y8a3d v77h5 u7zb2">

                    <div className="flex items-center azl7k">

                      <svg className="y6rh0 xqxx6 s7mjk" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />

                      </svg>

                      <svg className="y6rh0 xqxx6 s7mjk" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />

                      </svg>

                      <svg className="y6rh0 xqxx6 s7mjk" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />

                      </svg>

                      <svg className="y6rh0 xqxx6 s7mjk" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />

                      </svg>

                      <svg className="y6rh0 xqxx6 s7mjk" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />

                      </svg>

                    </div>

                    <div className="ljp3z flex flex-wrap g86xu items-center oskez">

                      <h3 className="ctc9x c4t4j">Amazing</h3>

                      <p className="text-[13px] f1ztf">1 week ago</p>

                    </div>

                    <p className="ljp3z yymkp c4t4j">

                      Very good and extremely comfortable. Often the back of the slipper tends to pull apart sooner than you would think for such an expensive product.

                    </p>

                    <div className="ylbo0 flex flex-wrap flex-col sm:flex-row etcpj sm:items-center osjzw">

                      <div className="flex items-center g26qa">

                        <h6 className="ctc9x yymkp c4t4j">CaseyPA</h6>

                      </div>

                      <div className="flex flex-wrap items-center oskez">

                        <span className="text-[13px] f1ztf">Helpful?</span>

                        <button className="flex items-center i220p text-[13px] f1ztf cihbd focus:outline-hidden" type="button">

                          <svg className="y6rh0 xqxx6" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                            <path d="M7 10v12" />

                            <path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" />

                          </svg>

                          (0)

                        </button>

                        <button className="flex items-center i220p text-[13px] f1ztf cihbd focus:outline-hidden" type="button">

                          <svg className="y6rh0 xqxx6" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                            <path d="M17 14V2" />

                            <path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z" />

                          </svg>

                          (0)

                        </button>

                        <button className="text-[13px] f1ztf carpj a8v2i cihbd focus:outline-hidden hj22m" type="button">

                          Report

                        </button>

                      </div>

                    </div>

                  </div>

                  <div className="ggktd f3bmb e1azp apc4n y8a3d v77h5 u7zb2">

                    <div className="flex items-center azl7k">

                      <svg className="y6rh0 xqxx6 s7mjk" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />

                      </svg>

                      <svg className="y6rh0 xqxx6 s7mjk" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />

                      </svg>

                      <svg className="y6rh0 xqxx6 s7mjk" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />

                      </svg>

                      <svg className="y6rh0 xqxx6 s7mjk" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />

                      </svg>

                      <svg className="y6rh0 xqxx6 s7mjk" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">

                        <path d="M2.866 14.85c-.078.444.36.791.746.593l4.39-2.256 4.389 2.256c.386.198.824-.149.746-.592l-.83-4.73 3.522-3.356c.33-.314.16-.888-.282-.95l-4.898-.696L8.465.792a.513.513 0 0 0-.927 0L5.354 5.12l-4.898.696c-.441.062-.612.636-.283.95l3.523 3.356-.83 4.73zm4.905-2.767-3.686 1.894.694-3.957a.56.56 0 0 0-.163-.505L1.71 6.745l4.052-.576a.53.53 0 0 0 .393-.288L8 2.223l1.847 3.658a.53.53 0 0 0 .393.288l4.052.575-2.906 2.77a.56.56 0 0 0-.163.506l.694 3.957-3.686-1.894a.5.5 0 0 0-.461 0z" />

                      </svg>

                    </div>

                    <div className="ljp3z flex flex-wrap g86xu items-center oskez">

                      <h3 className="ctc9x c4t4j">Comfortable</h3>

                      <p className="text-[13px] f1ztf">3 month ago</p>

                    </div>

                    <p className="ljp3z yymkp c4t4j">

                      Comfortable, took a week or two to wear in.

                    </p>

                    <div className="ylbo0 flex flex-wrap flex-col sm:flex-row etcpj sm:items-center osjzw">

                      <div className="flex items-center g26qa">

                        <h6 className="ctc9x yymkp c4t4j">mrX</h6>

                      </div>

                      <div className="flex flex-wrap items-center oskez">

                        <span className="text-[13px] f1ztf">Helpful?</span>

                        <button className="flex items-center i220p text-[13px] f1ztf cihbd focus:outline-hidden" type="button">

                          <svg className="y6rh0 xqxx6" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                            <path d="M7 10v12" />

                            <path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" />

                          </svg>

                          (0)

                        </button>

                        <button className="flex items-center i220p text-[13px] f1ztf cihbd focus:outline-hidden" type="button">

                          <svg className="y6rh0 xqxx6" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                            <path d="M17 14V2" />

                            <path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z" />

                          </svg>

                          (0)

                        </button>

                        <button className="text-[13px] f1ztf carpj a8v2i cihbd focus:outline-hidden hj22m" type="button">

                          Report

                        </button>

                      </div>

                    </div>

                  </div>

                </div>

              </div>

            </div>

          </div>



          {/* Search Modal */}

          <div aria-label="Search" className="hs-overlay hidden e9n2b fixed bq7k1 i1rbz jh822 overflow-x-hidden overflow-y-auto rlfos" id="hs-pro-shnsm" role="dialog" tabIndex={-1}>

            <div className="hs-overlay-open:opacity-100 hs-overlay-open:duration-500 opacity-0 gj74m bfnp5 pei50 xl:w-full ru4cv xl:mx-auto h-[calc(100%-56px)] min-h-[calc(100%-56px)] flex items-center">

              <div className="xxt8a fsja8 w9m38 q1z22 relative w-full flex flex-col wzndj mak94 xz9o5 ictpa pointer-events-auto p6d5j">

                <div className="cti9j acy1r v60qq">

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

                </div>

                <div className="cti9j acy1r max-h-[75dvh] overflow-y-auto overflow-hidden [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:rounded-none [&::-webkit-scrollbar-track]:bg-scrollbar-track [&::-webkit-scrollbar-thumb]:bg-scrollbar-thumb">

                  <span className="dofy3 block yymkp f1ztf">Suggestions</span>

                  <div className="vbvcb -mx-2.5 j8oug space-y-1">

                    <a className="block k85d4 zqj33 edpyz bnjlx focus:outline-hidden d298d" href="/product-detail#">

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

                    <a className="block k85d4 zqj33 edpyz bnjlx focus:outline-hidden d298d" href="/product-detail#">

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

                    <a className="block k85d4 zqj33 edpyz bnjlx focus:outline-hidden d298d" href="/product-detail#">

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

                    <a className="block k85d4 zqj33 edpyz bnjlx focus:outline-hidden d298d" href="/product-detail#">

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

                    <a className="block k85d4 zqj33 edpyz bnjlx focus:outline-hidden d298d" href="/product-detail#">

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

                    <a className="block k85d4 zqj33 edpyz bnjlx focus:outline-hidden d298d" href="/product-detail#">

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

                  </div>

                  <div className="lxjcs">

                    <div className="relative init" data-hs-carousel='{"loadingClasses": "opacity-0","slidesQty": {"xs": 2,"sm": 3},"hasSnapSpacers": false,"isDraggable": true}'>

                      <div className="hs-carousel w-full max-w-full overflow-hidden">

                        <div className="hs-carousel-body flex flex-nowrap oskez jgd2q w47j1 wccsv beg8p fhapm safxd">

                          <div className="hs-carousel-slide active">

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

                          </div>

                          <div className="hs-carousel-slide active">

                            <a className="group block relative nm4j1 ictpa focus:outline-hidden" href="/product-detail">

                              <img alt="Product Image" className="y6rh0 ictpa" src="./public/images/photo-1699593022913-7068606059c8(2)" />

                              <div className="absolute qsemm u7uug rlfos">

                                <span className="dg39k u5noc wjvr4 s6i1l at2zb m859b k0ser nj29a cirj5">ðŸ”¥ Trending</span>

                              </div>

                              <div className="z3wmw">

                                <span className="block at2zb yymkp k80uv c4t4j group-hover:text-primary-hover group-focus:text-primary-focus">Blazer</span>

                                <p className="yymkp f1ztf">Men's Shoes</p>

                                <p className="liwkv at2zb yymkp c4t4j">$110</p>

                              </div>

                            </a>

                          </div>

                          <div className="hs-carousel-slide active">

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

                          </div>

                        </div>

                      </div>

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

                    </div>

                  </div>

                </div>

              </div>

            </div>

          </div>



          {/* Location Modal */}

          <div aria-labelledby="hs-pro-shnlm-label" className="hs-overlay hidden e9n2b fixed bq7k1 i1rbz jh822 overflow-x-hidden overflow-y-auto [--close-when-click-inside:true] rlfos" id="hs-pro-shnlm" role="dialog" tabIndex={-1}>

            <div className="hs-overlay-open:mt-7 hs-overlay-open:opacity-100 hs-overlay-open:duration-500 w6z91 opacity-0 gj74m bfnp5 k7v9y sm:w-full ru4cv sm:mx-auto h-[calc(100%-56px)] min-h-[calc(100%-56px)] flex items-center">

              <div className="w-full q1z22 relative flex flex-col wzndj mak94 xz9o5 ictpa pointer-events-auto p6d5j">

                <div className="absolute ax81k f1oya nnhrf">

                  <button aria-expanded="false" aria-label="Close" className="uev8b y6rh0 flex lp3ls items-center my9gz nj29a mak94 ijai8 nck10 c4t4j b72le disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden h6ry8" data-hs-overlay="#hs-pro-shnlm" type="button">

                    <span className="rfrdb">Close</span>

                    <svg className="y6rh0 x215h" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                      <path d="M18 6 6 18" />

                      <path d="m6 6 12 12" />

                    </svg>

                  </button>

                </div>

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

                  </div>

                </div>

              </div>

            </div>

          </div>



          {/* Regional Settings Modal */}

          <div aria-labelledby="hs-pro-shnrsm-label" className="hs-overlay hidden e9n2b fixed bq7k1 i1rbz jh822 overflow-x-hidden overflow-y-auto [--close-when-click-inside:true] rlfos" id="hs-pro-shnrsm" role="dialog" tabIndex={-1}>

            <div className="hs-overlay-open:mt-7 hs-overlay-open:opacity-100 hs-overlay-open:duration-500 w6z91 opacity-0 gj74m bfnp5 k7v9y sm:w-full ru4cv sm:mx-auto h-[calc(100%-56px)] min-h-[calc(100%-56px)] flex items-center">

              <div className="w-full q1z22 relative overflow-hidden flex flex-col wzndj mak94 xz9o5 ictpa pointer-events-auto p6d5j">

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

                <div className="overflow-y-auto [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:rounded-none [&::-webkit-scrollbar-track]:bg-scrollbar-track [&::-webkit-scrollbar-thumb]:bg-scrollbar-thumb" id="hs-pro-shnlm-body">

                  <div className="uilco s7rj7 space-y-5">

                    <div>

                      <label className="block wgwtz yymkp at2zb c4t4j">Language</label>

                      <div className="relative">

                        <div className="hs-select relative">

                          <select className="hidden" data-hs-select='{"placeholder": "Select country","toggleTag": "\<button type=\"button\" aria-expanded=\"false\"\>\<div data-icon\>\</div\>\</button\>","dropdownClasses": "jh822 w-full mdgzi hripi i0yn8 space-y-0.5 hh3zb w-full overflow-hidden overflow-y-auto mbl39 mak94 bdwjq ictpa p6d5j [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:rounded-none [&::-webkit-scrollbar-track]:bg-scrollbar-track [&::-webkit-scrollbar-thumb]:bg-scrollbar-thumb","toggleClasses": "hs-select-disabled:pointer-events-none hs-select-disabled:opacity-50 relative dvh79 h2il3 nhp2m flex items-center my9gz sqexa w-full cursor-pointer s6i1l mak94 x3ljb k0ser edpyz m4rra yymkp focus:outline-hidden ajd3x v02ii xyucr","optionClasses": "hs-selected:bg-select-item-active abuy9 cti9j w-full yymkp l8tbu cursor-pointer o6yko edpyz focus:outline-hidden rpqlg","optionTemplate": "\<div\>\<div class=\"flex items-center my9gz \"\>\<div data-icon\>\</div\>\<div class=\"c4t4j \" data-title\>\</div\>\<span class=\"hidden hs-selected:block ms-auto \"\>\<svg class=\"y6rh0 xqxx6 c4t4j \" xmlns=\"http:.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"\>\<polyline points=\"20 6 9 17 4 12\"/\>\</svg\>\</span\>\</div\>\</div\>","extraMarkup": "\<div class=\"absolute ue5ra u7uug cursor-pointer -translate-y-1/2 \"\>\<svg class=\"y6rh0 x215h f1ztf \" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"\>\<path d=\"m7 15 5 5 5-5\"/\>\<path d=\"m7 9 5-5 5 5\"/\>\</svg\>\</div\>","dropdownScope": "window","viewport": "#hs-pro-shnlm-body"}' style={{ display: "none" }}>

                            <option value="">Choose</option>

                            <option data-hs-select-option='{"icon": "\<svg class=\"y6rh0 x215h nj29a \" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"\>\<g fill-rule=\"evenodd\"\>\<g stroke-width=\"1pt\"\>\<path fill=\"#bd3d44\" d=\"M0 0h247v10H0zm0 20h247v10H0zm0 20h247v10H0zm0 20h247v10H0zm0 20h247v10H0zm0 20h247v10H0zm0 20h247v10H0z\" transform=\"scale(3.9385)\"/\>\<path fill=\"#fff\" d=\"M0 10h247v10H0zm0 20h247v10H0zm0 20h247v10H0zm0 20h247v10H0zm0 20h247v10H0zm0 20h247v10H0z\" transform=\"scale(3.9385)\"/\>\</g\>\<path fill=\"#192f5d\" d=\"M0 0h98.8v70H0z\" transform=\"scale(3.9385)\"/\>\<path fill=\"#fff\" d=\"M8.2 3l1 2.8H12L9.7 7.5l.9 2.7-2.4-1.7L6 10.2l.9-2.7-2.4-1.7h3zm16.5 0l.9 2.8h2.9l-2.4 1.7 1 2.7-2.4-1.7-2.4 1.7 1-2.7-2.4-1.7h2.9zm16.5 0l.9 2.8H45l-2.4 1.7 1 2.7-2.4-1.7-2.4 1.7 1-2.7-2.4-1.7h2.9zm16.4 0l1 2.8h2.8l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h3zm16.5 0l.9 2.8h2.9l-2.4 1.7 1 2.7L74 8.5l-2.3 1.7.9-2.7-2.4-1.7h2.9zm16.5 0l.9 2.8h2.9L92 7.5l1 2.7-2.4-1.7-2.4 1.7 1-2.7-2.4-1.7h2.9zm-74.1 7l.9 2.8h2.9l-2.4 1.7 1 2.7-2.4-1.7-2.4 1.7 1-2.7-2.4-1.7h2.9zm16.4 0l1 2.8h2.8l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h3zm16.5 0l.9 2.8h2.9l-2.4 1.7 1 2.7-2.4-1.7-2.4 1.7 1-2.7-2.4-1.7h2.9zm16.5 0l.9 2.8h2.9l-2.4 1.7 1 2.7-2.4-1.7-2.4 1.7 1-2.7-2.4-1.7H65zm16.4 0l1 2.8H86l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h3zm-74 7l.8 2.8h3l-2.4 1.7.9 2.7-2.4-1.7L6 24.2l.9-2.7-2.4-1.7h3zm16.4 0l.9 2.8h2.9l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h2.9zm16.5 0l.9 2.8H45l-2.4 1.7 1 2.7-2.4-1.7-2.4 1.7 1-2.7-2.4-1.7h2.9zm16.4 0l1 2.8h2.8l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h3zm16.5 0l.9 2.8h2.9l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h2.9zm16.5 0l.9 2.8h2.9L92 21.5l1 2.7-2.4-1.7-2.4 1.7 1-2.7-2.4-1.7h2.9zm-74.1 7l.9 2.8h2.9l-2.4 1.7 1 2.7-2.4-1.7-2.4 1.7 1-2.7-2.4-1.7h2.9zm16.4 0l1 2.8h2.8l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h3zm16.5 0l.9 2.8h2.9l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h2.9zm16.5 0l.9 2.8h2.9l-2.4 1.7 1 2.7-2.4-1.7-2.4 1.7 1-2.7-2.4-1.7H65zm16.4 0l1 2.8H86l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h3zm-74 7l.8 2.8h3l-2.4 1.7.9 2.7-2.4-1.7L6 38.2l.9-2.7-2.4-1.7h3zm16.4 0l.9 2.8h2.9l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h2.9zm16.5 0l.9 2.8H45l-2.4 1.7 1 2.7-2.4-1.7-2.4 1.7 1-2.7-2.4-1.7h2.9zm16.4 0l1 2.8h2.8l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h3zm16.5 0l.9 2.8h2.9l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h2.9zm16.5 0l.9 2.8h2.9L92 35.5l1 2.7-2.4-1.7-2.4 1.7 1-2.7-2.4-1.7h2.9zm-74.1 7l.9 2.8h2.9l-2.4 1.7 1 2.7-2.4-1.7-2.4 1.7 1-2.7-2.4-1.7h2.9zm16.4 0l1 2.8h2.8l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h3zm16.5 0l.9 2.8h2.9l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h2.9zm16.5 0l.9 2.8h2.9l-2.4 1.7 1 2.7-2.4-1.7-2.4 1.7 1-2.7-2.4-1.7H65zm16.4 0l1 2.8H86l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h3zm-74 7l.8 2.8h3l-2.4 1.7.9 2.7-2.4-1.7L6 52.2l.9-2.7-2.4-1.7h3zm16.4 0l.9 2.8h2.9l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h2.9zm16.5 0l.9 2.8H45l-2.4 1.7 1 2.7-2.4-1.7-2.4 1.7 1-2.7-2.4-1.7h2.9zm16.4 0l1 2.8h2.8l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h3zm16.5 0l.9 2.8h2.9l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h2.9zm16.5 0l.9 2.8h2.9L92 49.5l1 2.7-2.4-1.7-2.4 1.7 1-2.7-2.4-1.7h2.9zm-74.1 7l.9 2.8h2.9l-2.4 1.7 1 2.7-2.4-1.7-2.4 1.7 1-2.7-2.4-1.7h2.9zm16.4 0l1 2.8h2.8l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h3zm16.5 0l.9 2.8h2.9l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h2.9zm16.5 0l.9 2.8h2.9l-2.4 1.7 1 2.7-2.4-1.7-2.4 1.7 1-2.7-2.4-1.7H65zm16.4 0l1 2.8H86l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h3zm-74 7l.8 2.8h3l-2.4 1.7.9 2.7-2.4-1.7L6 66.2l.9-2.7-2.4-1.7h3zm16.4 0l.9 2.8h2.9l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h2.9zm16.5 0l.9 2.8H45l-2.4 1.7 1 2.7-2.4-1.7-2.4 1.7 1-2.7-2.4-1.7h2.9zm16.4 0l1 2.8h2.8l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h3zm16.5 0l.9 2.8h2.9l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h2.9zm16.5 0l.9 2.8h2.9L92 63.5l1 2.7-2.4-1.7-2.4 1.7 1-2.7-2.4-1.7h2.9z\" transform=\"scale(3.9385)\"/\>\</g\>\</svg\>"}' value="English-us">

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

                      </div>

                    </div>

                    <div>

                      <label className="block wgwtz yymkp at2zb c4t4j">Country</label>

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

                            <option data-hs-select-option='{"icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/ci.png\" alt=CÃ´te dIvoire\" /\>"}' value="CI">CÃ´te dIvoire</option>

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

                    <div>

                      <label className="block wgwtz yymkp at2zb c4t4j">Currency</label>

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

                    <p className="text-[13px] f1ztf">

                      By continuing, you accept the

                      <a className="f1ztf a8v2i carpj cihbd focus:outline-hidden hj22m" href="/product-detail#">

                        Terms and Conditions

                      </a>

                      of your chosen country or region.

                    </p>

                  </div>

                </div>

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

              </div>

            </div>

          </div>



          {/* Feedback Modal */}

          <div aria-labelledby="hs-pro-shwrm-label" className="hs-overlay hidden e9n2b fixed bq7k1 i1rbz jh822 overflow-x-hidden overflow-y-auto [--close-when-click-inside:true] rlfos" id="hs-pro-shwrm" role="dialog" tabIndex={-1}>

            <div className="hs-overlay-open:mt-7 hs-overlay-open:opacity-100 hs-overlay-open:duration-500 w6z91 opacity-0 gj74m bfnp5 yvm7p sm:w-full ru4cv sm:mx-auto h-[calc(100%-56px)] min-h-[calc(100%-56px)] flex items-center">

              <div className="w-full q1z22 relative overflow-hidden flex flex-col wzndj mak94 xz9o5 ictpa pointer-events-auto p6d5j">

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

                <div className="overflow-y-auto [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:rounded-none [&::-webkit-scrollbar-track]:bg-scrollbar-track [&::-webkit-scrollbar-thumb]:bg-scrollbar-thumb">

                  <div className="uilco h4905 s7rj7 b64rv space-y-6">

                    <div>

                      <label className="block wgwtz yymkp at2zb c4t4j">What would you like to tell us about?</label>

                      <div className="tex4h nt9ka oskez">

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

                        <label className="ltybu cvj0s m859b flex flex-col lp3ls items-center sm:text-[13px] rm4xc s6i1l k0ser mak94 x3ljb bax7d vo967 wtype cursor-pointer edpyz" htmlFor="hs-pro-shwrvtgri2">

                          <input className="hidden" id="hs-pro-shwrvtgri2" name="hs-pro-shwrvtgri" type="radio" value="@@title" />

                          <svg className="y6rh0 mxukx mx-auto" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                            <path d="M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z" />

                            <path d="M21 16v2a4 4 0 0 1-4 4h-5" />

                          </svg>

                          <span className="block vbvcb">Customer Service</span>

                        </label>

                        <label className="ltybu cvj0s m859b flex flex-col lp3ls items-center sm:text-[13px] rm4xc s6i1l k0ser mak94 x3ljb bax7d vo967 wtype cursor-pointer edpyz" htmlFor="hs-pro-shwrvtgri3">

                          <input className="hidden" id="hs-pro-shwrvtgri3" name="hs-pro-shwrvtgri" type="radio" value="@@title" />

                          <svg className="y6rh0 mxukx mx-auto" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                            <path d="M18 8c0 3.613-3.869 7.429-5.393 8.795a1 1 0 0 1-1.214 0C9.87 15.429 6 11.613 6 8a6 6 0 0 1 12 0" />

                            <circle cx="12" cy="8" r="2" />

                            <path d="M8.714 14h-3.71a1 1 0 0 0-.948.683l-2.004 6A1 1 0 0 0 3 22h18a1 1 0 0 0 .948-1.316l-2-6a1 1 0 0 0-.949-.684h-3.712" />

                          </svg>

                          <span className="block vbvcb">Our Store</span>

                        </label>

                      </div>

                    </div>

                    <div>

                      <label className="block wgwtz yymkp at2zb c4t4j">How easy was it to accomplish that goal?</label>

                      <div className="tex4h ld6qx g26qa ocxlb">

                        <label className="ltybu cvj0s m859b flex flex-col lp3ls items-center sm:text-[13px] rm4xc s6i1l k0ser mak94 x3ljb bax7d vo967 wtype cursor-pointer edpyz" htmlFor="hs-pro-shwrvtgre1">

                          <input className="hidden" id="hs-pro-shwrvtgre1" name="hs-pro-shwrvtgre" type="radio" value="@@title" />

                          <span className="block p3x4c taweu">ðŸ˜ </span>

                          Awful

                        </label>

                        <label className="ltybu cvj0s m859b flex flex-col lp3ls items-center sm:text-[13px] rm4xc s6i1l k0ser mak94 x3ljb bax7d vo967 wtype cursor-pointer edpyz" htmlFor="hs-pro-shwrvtgre2">

                          <input className="hidden" id="hs-pro-shwrvtgre2" name="hs-pro-shwrvtgre" type="radio" value="@@title" />

                          <span className="block p3x4c taweu">ðŸ™</span>

                          Bad

                        </label>

                        <label className="ltybu cvj0s m859b flex flex-col lp3ls items-center sm:text-[13px] rm4xc s6i1l k0ser mak94 x3ljb bax7d vo967 wtype cursor-pointer edpyz" htmlFor="hs-pro-shwrvtgre3">

                          <input className="hidden" id="hs-pro-shwrvtgre3" name="hs-pro-shwrvtgre" type="radio" value="@@title" />

                          <span className="block p3x4c taweu">ðŸ™‚</span>

                          Okay

                        </label>

                        <label className="ltybu cvj0s m859b flex flex-col lp3ls items-center sm:text-[13px] rm4xc s6i1l k0ser mak94 x3ljb bax7d vo967 wtype cursor-pointer edpyz" htmlFor="hs-pro-shwrvtgre4">

                          <input className="hidden" id="hs-pro-shwrvtgre4" name="hs-pro-shwrvtgre" type="radio" value="@@title" />

                          <span className="block p3x4c taweu">ðŸ˜ƒ</span>

                          Good

                        </label>

                        <label className="ltybu cvj0s m859b flex flex-col lp3ls items-center sm:text-[13px] rm4xc s6i1l k0ser mak94 x3ljb bax7d vo967 wtype cursor-pointer edpyz" htmlFor="hs-pro-shwrvtgre5">

                          <input className="hidden" id="hs-pro-shwrvtgre5" name="hs-pro-shwrvtgre" type="radio" value="@@title" />

                          <span className="block p3x4c taweu">ðŸ˜</span>

                          Great

                        </label>

                      </div>

                    </div>

                    <div>

                      <label className="block wgwtz yymkp at2zb c4t4j">How was your experience?</label>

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

                    </div>

                    <div>

                      <label className="block wgwtz yymkp at2zb c4t4j">What brought you to our site today?</label>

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

                    </div>

                    <div>

                      <label className="block wgwtz yymkp at2zb c4t4j" htmlFor="hs-pro-shfmt">Comments</label>

                      <textarea className="dvh79 cti9j block w-full s6i1l x3ljb edpyz rbu8c c4t4j gzwp4 ajd3x jobdj disabled:opacity-50 disabled:pointer-events-none" id="hs-pro-shfmt" rows={3} />

                    </div>

                    <p className="m859b f1ztf">

                      While we appreciate your feedback, we're not equipped to handle support requests here. For product or service help, please use our official

                      <a className="at2zb c4t4j carpj a8v2i bz0ic focus:outline-hidden ti70c" href="https://preline.co/pro/shop/help.html">

                        contact methods.

                      </a>

                    </p>

                  </div>

                </div>

                <div className="uilco s7rj7 flex flex-col osjzw">

                  <button aria-expanded="false" className="dvh79 cti9j w-full inline-flex lp3ls items-center my9gz yymkp at2zb edpyz z0w76 mak94 dzdw5 cncwr wqd6j disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden cw5w5" data-hs-overlay="#hs-pro-shwrm" type="button">

                    Submit feedback

                  </button>

                </div>

              </div>

            </div>

          </div>



          {/* Cart Offcanvas */}

          <div aria-labelledby="hs-pro-shco-label" className="hs-overlay hs-overlay-open:translate-x-0 hidden cjsle fixed bq7k1 m8htk bfnp5 d5ksw l8hgh e9n2b spgdj jh822 flex flex-col wzndj mak94 xz9o5" id="hs-pro-shco" role="dialog" tabIndex={-1}>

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

            <div className="nm4j1 overflow-y-auto overflow-hidden [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:rounded-none [&::-webkit-scrollbar-track]:bg-scrollbar-track [&::-webkit-scrollbar-thumb]:bg-scrollbar-thumb">

              <div aria-labelledby="hs-pro-shfshal-label" className="xxt8a pf6kx relative overflow-hidden sypgj nrnm1 psbed js926 mgjky dark:from-orange-800 dark:via-purple-800 dark:to-indigo-800" role="alert" tabIndex={-1}>

                <h4 className="at2zb k0ser" id="hs-pro-shfshal-label">Free shipping on orders over $50</h4>

                <p className="liwkv m859b f1ztf">

                  <a className="at2zb m859b k0ser carpj a8v2i bz0ic focus:outline-hidden ti70c" href="/login">Log In</a>

                  or

                  <a className="at2zb m859b k0ser carpj a8v2i bz0ic focus:outline-hidden ti70c" href="/create-account">Register</a>

                </p>

              </div>

              <div className="uilco space-y-7">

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

                <div className="hs-removing:opacity-0 d5ksw flex haw2c" id="hs-pro-shcopci2">

                  <div className="relative">

                    <img alt="Product Image" className="y6rh0 cr96u aruvj fy2yn edpyz" src="./public/images/photo-1708443683334-1e41c52f33ac(2)" />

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

                <div className="hs-removing:opacity-0 d5ksw flex haw2c" id="hs-pro-shcopci3">

                  <div className="relative">

                    <img alt="Product Image" className="y6rh0 cr96u aruvj fy2yn edpyz" src="./public/images/photo-1603218183500-7e1d62c3c679(2)" />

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

              </div>

            </div>

            <div className="xxt8a d4o9i pf6kx r4caq gm0tj">

              <div className="p3x4c tex4h hfud4 osjzw">

                <div><p className="ctc9x k0ser">Subtotal</p></div>

                <div className="qk13w"><span className="ctc9x k0ser">$229</span></div>

              </div>

              <p className="a3olr d8kj8 text-[13px] f1ztf">Shipping, taxes and discounts are calculated at checkout.</p>

              <div className="flex items-center my9gz">

                <a className="dvh79 cti9j relative w-full inline-flex lp3ls items-center i220p yymkp at2zb edpyz s6i1l mak94 x3ljb k0ser cirj5 bnjlx disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden d298d" href="/cart">View cart (3)</a>

                <a className="dvh79 cti9j w-full inline-flex lp3ls items-center my9gz yymkp at2zb edpyz z0w76 mak94 dzdw5 cncwr wqd6j disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden cw5w5" href="/checkout">Checkout</a>

              </div>

            </div>

          </div>



          {/* Size Guide Modal */}

          <div aria-labelledby="hs-pro-shpdsgm-label" className="hs-overlay hidden e9n2b fixed bq7k1 i1rbz jh822 overflow-x-hidden overflow-y-auto [--close-when-click-inside:true] rlfos" id="hs-pro-shpdsgm" role="dialog" tabIndex={-1}>

            <div className="hs-overlay-open:mt-7 hs-overlay-open:opacity-100 hs-overlay-open:duration-500 w6z91 opacity-0 gj74m bfnp5 yoyse lg:w-full ru4cv lg:mx-auto h-[calc(100%-56px)] min-h-[calc(100%-56px)] flex items-center">

              <div className="gfxdj w-full q1z22 relative overflow-hidden flex flex-col wzndj mak94 xz9o5 ictpa pointer-events-auto p6d5j">

                <div className="xxt8a pf6kx a37oj flex g86xu items-center e1azp u03j1">

                  <h3 className="at2zb c4t4j" id="hs-pro-shpdsgm-label">Size guide</h3>

                  <button aria-expanded="false" aria-label="Close" className="uev8b y6rh0 flex lp3ls items-center my9gz nj29a mak94 ijai8 nck10 c4t4j b72le disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden h6ry8" data-hs-overlay="#hs-pro-shpdsgm" type="button">

                    <span className="rfrdb">Close</span>

                    <svg className="y6rh0 x215h" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                      <path d="M18 6 6 18" />

                      <path d="m6 6 12 12" />

                    </svg>

                  </button>

                </div>

                <div className="overflow-y-auto [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:rounded-none [&::-webkit-scrollbar-track]:bg-scrollbar-track [&::-webkit-scrollbar-thumb]:bg-scrollbar-thumb">

                  <div className="uilco s7rj7 zl1ss">

                    <div className="tex4h da7vf u7utu z27bc oskez">

                      <div className="relative">

                        <div className="absolute qsemm q1fho m859b pointer-events-auto">

                          <span className="m859b f1ztf">Line</span>

                        </div>

                        <div className="hs-select relative">

                          <select className="hidden" data-hs-select='{"placeholder": "Select option...","toggleTag": "\<button type=\"button\" aria-expanded=\"false\"\>\</button\>","toggleClasses": "hs-select-disabled:pointer-events-none hs-select-disabled:opacity-50 relative xt03d uvnax q1fho nhp2m flex my9gz sqexa w-full cursor-pointer mak94 x3ljb k0ser edpyz m4rra yymkp focus:outline-hidden ajd3x v02ii jobdj","dropdownClasses": "vbvcb hh3zb w-full hripi i0yn8 space-y-0.5 overflow-hidden overflow-y-auto mbl39 mak94 bdwjq ictpa p6d5j [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:rounded-none [&::-webkit-scrollbar-track]:bg-scrollbar-track [&::-webkit-scrollbar-thumb]:bg-scrollbar-thumb","optionClasses": "hs-selected:bg-select-item-active abuy9 cti9j w-full yymkp l8tbu cursor-pointer o6yko edpyz focus:outline-hidden rpqlg","optionTemplate": "\<div class=\"flex g86xu items-center w-full \"\>\<span data-title\>\</span\>\<span class=\"hidden hs-selected:block \"\>\<svg class=\"y6rh0 xqxx6 c4t4j \" xmlns=\"http:.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"\>\<polyline points=\"20 6 9 17 4 12\"/\>\</svg\>\</span\>\</div\>","extraMarkup": "\<div class=\"absolute ue5ra rnajb cursor-pointer -translate-y-1/2 \"\>\<svg class=\"y6rh0 xqxx6 c4t4j \" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"\>\<path d=\"m6 9 6 6 6-6\"/\>\</svg\>\</div\>"}' style={{ display: "none" }}>

                            <option value="">Choose</option>

                            <option selected>Men</option>

                            <option>Women</option>

                            <option>Teenage boys</option>

                            <option>Teenage girls</option>

                            <option>Boys</option>

                            <option>Girls</option>

                            <option>Baby boys</option>

                            <option>Baby girls</option>

                            <option>Newborns</option>

                          </select>

                          <button aria-expanded="false" className="hs-select-disabled:pointer-events-none hs-select-disabled:opacity-50 relative xt03d uvnax q1fho nhp2m flex my9gz sqexa w-full cursor-pointer mak94 x3ljb k0ser edpyz m4rra yymkp focus:outline-hidden ajd3x v02ii jobdj" type="button">

                            <span className="truncate">Men</span>

                          </button>

                          <div aria-orientation="vertical" className="absolute top-full hidden vbvcb hh3zb w-full hripi i0yn8 space-y-0.5 overflow-hidden overflow-y-auto mbl39 mak94 bdwjq ictpa p6d5j [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:rounded-none [&::-webkit-scrollbar-track]:bg-scrollbar-track [&::-webkit-scrollbar-thumb]:bg-scrollbar-thumb" data-hs-select-dropdown="" role="listbox" tabIndex={-1}>

                            <div className="cursor-pointer selected hs-selected:bg-select-item-active abuy9 cti9j w-full yymkp l8tbu o6yko edpyz focus:outline-hidden rpqlg" data-id="0" data-title-value="Men" data-value="Men" tabIndex={0}>

                              <div className="flex g86xu items-center w-full">

                                <span data-title="">Men</span>

                                <span className="hidden hs-selected:block">

                                  <svg className="y6rh0 xqxx6 c4t4j" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http:.w3.org/2000/svg">

                                    <polyline points="20 6 9 17 4 12" />

                                  </svg>

                                </span>

                              </div>

                            </div>

                          </div>

                          <div className="absolute ue5ra rnajb cursor-pointer -translate-y-1/2">

                            <svg className="y6rh0 xqxx6 c4t4j" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                              <path d="m6 9 6 6 6-6" />

                            </svg>

                          </div>

                        </div>

                      </div>

                      <div className="relative">

                        <div className="absolute qsemm q1fho m859b pointer-events-auto">

                          <span className="m859b f1ztf">Garments and accessories</span>

                        </div>

                        <div className="hs-select relative">

                          <select className="hidden" data-hs-select='{"placeholder": "Select option...","toggleTag": "\<button type=\"button\" aria-expanded=\"false\"\>\</button\>","toggleClasses": "hs-select-disabled:pointer-events-none hs-select-disabled:opacity-50 relative xt03d uvnax q1fho nhp2m flex my9gz sqexa w-full cursor-pointer mak94 x3ljb k0ser edpyz m4rra yymkp focus:outline-hidden ajd3x v02ii jobdj","dropdownClasses": "vbvcb hh3zb w-full hripi i0yn8 space-y-0.5 overflow-hidden overflow-y-auto mbl39 mak94 bdwjq ictpa p6d5j [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:rounded-none [&::-webkit-scrollbar-track]:bg-scrollbar-track [&::-webkit-scrollbar-thumb]:bg-scrollbar-thumb","optionClasses": "hs-selected:bg-select-item-active abuy9 cti9j w-full yymkp l8tbu cursor-pointer o6yko edpyz focus:outline-hidden rpqlg","optionTemplate": "\<div class=\"flex g86xu items-center w-full \"\>\<span data-title\>\</span\>\<span class=\"hidden hs-selected:block \"\>\<svg class=\"y6rh0 xqxx6 c4t4j \" xmlns=\"http:.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"\>\<polyline points=\"20 6 9 17 4 12\"/\>\</svg\>\</span\>\</div\>","extraMarkup": "\<div class=\"absolute ue5ra rnajb cursor-pointer -translate-y-1/2 \"\>\<svg class=\"y6rh0 xqxx6 c4t4j \" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"\>\<path d=\"m6 9 6 6 6-6\"/\>\</svg\>\</div\>"}' style={{ display: "none" }}>

                            <option value="">Choose</option>

                            <option selected>T-shirts</option>

                            <option>Coats</option>

                            <option>Jackets</option>

                            <option>Cardigans and sweaters</option>

                            <option>Trousers</option>

                            <option>Shirts</option>

                            <option>Jeans</option>

                            <option>Sweatshirts</option>

                            <option>Underwear and pyjamas</option>

                            <option>Blazers</option>

                            <option>Swimwear</option>

                            <option>Shoes</option>

                            <option>Hats and gloves</option>

                            <option>Belts and braces</option>

                          </select>

                          <button aria-expanded="false" className="hs-select-disabled:pointer-events-none hs-select-disabled:opacity-50 relative xt03d uvnax q1fho nhp2m flex my9gz sqexa w-full cursor-pointer mak94 x3ljb k0ser edpyz m4rra yymkp focus:outline-hidden ajd3x v02ii jobdj" type="button">

                            <span className="truncate">T-shirts</span>

                          </button>

                          <div aria-orientation="vertical" className="absolute top-full hidden vbvcb hh3zb w-full hripi i0yn8 space-y-0.5 overflow-hidden overflow-y-auto mbl39 mak94 bdwjq ictpa p6d5j [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:rounded-none [&::-webkit-scrollbar-track]:bg-scrollbar-track [&::-webkit-scrollbar-thumb]:bg-scrollbar-thumb" data-hs-select-dropdown="" role="listbox" tabIndex={-1}>

                            <div className="cursor-pointer selected hs-selected:bg-select-item-active abuy9 cti9j w-full yymkp l8tbu o6yko edpyz focus:outline-hidden rpqlg" data-id="0" data-title-value="T-shirts" data-value="T-shirts" tabIndex={0}>

                              <div className="flex g86xu items-center w-full">

                                <span data-title="">T-shirts</span>

                                <span className="hidden hs-selected:block">

                                  <svg className="y6rh0 xqxx6 c4t4j" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http:.w3.org/2000/svg">

                                    <polyline points="20 6 9 17 4 12" />

                                  </svg>

                                </span>

                              </div>

                            </div>

                          </div>

                          <div className="absolute ue5ra rnajb cursor-pointer -translate-y-1/2">

                            <svg className="y6rh0 xqxx6 c4t4j" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                              <path d="m6 9 6 6 6-6" />

                            </svg>

                          </div>

                        </div>

                      </div>

                      <div className="relative">

                        <div className="absolute qsemm q1fho m859b pointer-events-auto">

                          <span className="m859b f1ztf">Region</span>

                        </div>

                        <div className="hs-select relative">

                          <select className="hidden" data-hs-select='{"placeholder": "Select option...","toggleTag": "\<button type=\"button\" aria-expanded=\"false\"\>\</button\>","toggleClasses": "hs-select-disabled:pointer-events-none hs-select-disabled:opacity-50 relative xt03d uvnax q1fho nhp2m flex my9gz sqexa w-full cursor-pointer mak94 x3ljb k0ser edpyz m4rra yymkp focus:outline-hidden ajd3x v02ii jobdj","dropdownClasses": "vbvcb hh3zb w-full hripi i0yn8 space-y-0.5 overflow-hidden overflow-y-auto mbl39 mak94 bdwjq ictpa p6d5j [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:rounded-none [&::-webkit-scrollbar-track]:bg-scrollbar-track [&::-webkit-scrollbar-thumb]:bg-scrollbar-thumb","optionClasses": "hs-selected:bg-select-item-active abuy9 cti9j w-full yymkp l8tbu cursor-pointer o6yko edpyz focus:outline-hidden rpqlg","optionTemplate": "\<div class=\"flex g86xu items-center w-full \"\>\<span data-title\>\</span\>\<span class=\"hidden hs-selected:block \"\>\<svg class=\"y6rh0 xqxx6 c4t4j \" xmlns=\"http:.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"\>\<polyline points=\"20 6 9 17 4 12\"/\>\</svg\>\</span\>\</div\>","extraMarkup": "\<div class=\"absolute ue5ra rnajb cursor-pointer -translate-y-1/2 \"\>\<svg class=\"y6rh0 xqxx6 c4t4j \" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"\>\<path d=\"m6 9 6 6 6-6\"/\>\</svg\>\</div\>"}' style={{ display: "none" }}>

                            <option value="">Choose</option>

                            <option selected>US</option>

                            <option>UK</option>

                            <option>EU</option>

                            <option>DE</option>

                            <option>FR</option>

                            <option>IT</option>

                          </select>

                          <button aria-expanded="false" className="hs-select-disabled:pointer-events-none hs-select-disabled:opacity-50 relative xt03d uvnax q1fho nhp2m flex my9gz sqexa w-full cursor-pointer mak94 x3ljb k0ser edpyz m4rra yymkp focus:outline-hidden ajd3x v02ii jobdj" type="button">

                            <span className="truncate">US</span>

                          </button>

                          <div aria-orientation="vertical" className="absolute top-full hidden vbvcb hh3zb w-full hripi i0yn8 space-y-0.5 overflow-hidden overflow-y-auto mbl39 mak94 bdwjq ictpa p6d5j [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:rounded-none [&::-webkit-scrollbar-track]:bg-scrollbar-track [&::-webkit-scrollbar-thumb]:bg-scrollbar-thumb" data-hs-select-dropdown="" role="listbox" tabIndex={-1}>

                            <div className="cursor-pointer selected hs-selected:bg-select-item-active abuy9 cti9j w-full yymkp l8tbu o6yko edpyz focus:outline-hidden rpqlg" data-id="0" data-title-value="US" data-value="US" tabIndex={0}>

                              <div className="flex g86xu items-center w-full">

                                <span data-title="">US</span>

                                <span className="hidden hs-selected:block">

                                  <svg className="y6rh0 xqxx6 c4t4j" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http:.w3.org/2000/svg">

                                    <polyline points="20 6 9 17 4 12" />

                                  </svg>

                                </span>

                              </div>

                            </div>

                          </div>

                          <div className="absolute ue5ra rnajb cursor-pointer -translate-y-1/2">

                            <svg className="y6rh0 xqxx6 c4t4j" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                              <path d="m6 9 6 6 6-6" />

                            </svg>

                          </div>

                        </div>

                      </div>

                    </div>

                    <div className="fkl1d a3olr flex r49qf q3gap">

                      <label className="group inline-flex items-center i220p cursor-pointer yymkp c4t4j" htmlFor="hs-pro-shsgm-in">

                        <input checked className="y6rh0 x215h robkw fsj2t nj29a cirj5 s7mjk jw8en qgcqn checked:bg-primary-checked checked:border-primary-checked disabled:opacity-50 disabled:pointer-events-none" id="hs-pro-shsgm-in" name="hs-pro-shsgm" type="radio" />

                        in

                      </label>

                      <label className="group inline-flex items-center i220p cursor-pointer yymkp c4t4j" htmlFor="hs-pro-shsgm-cm">

                        <input className="y6rh0 x215h robkw fsj2t nj29a cirj5 s7mjk jw8en qgcqn checked:bg-primary-checked checked:border-primary-checked disabled:opacity-50 disabled:pointer-events-none" id="hs-pro-shsgm-cm" name="hs-pro-shsgm" type="radio" />

                        cm

                      </label>

                    </div>

                    <div className="space-y-6">

                      <div className="mak94 x3ljb edpyz overflow-x-auto [&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar-thumb]:rounded-none [&::-webkit-scrollbar-track]:bg-scrollbar-track [&::-webkit-scrollbar-thumb]:bg-scrollbar-thumb">

                        <div className="min-w-full inline-block wh1lz">

                          <table className="min-w-full divide-y divide-table-line">

                            <thead>

                              <tr>

                                <th className="d6h7t qqfxp" scope="col">

                                  <div className="cti9j dvh79 m4rra flex items-center jdzig m859b at2zb c4t4j">Size</div>

                                </th>

                                <th className="d6h7t qqfxp" scope="col">

                                  <div className="cti9j dvh79 m4rra flex items-center jdzig m859b at2zb c4t4j">XXS</div>

                                </th>

                                <th className="d6h7t qqfxp" scope="col">

                                  <div className="cti9j dvh79 m4rra flex items-center jdzig m859b at2zb c4t4j">XS</div>

                                </th>

                                <th className="d6h7t qqfxp" scope="col">

                                  <div className="cti9j dvh79 m4rra flex items-center jdzig m859b at2zb c4t4j">S</div>

                                </th>

                                <th className="d6h7t qqfxp" scope="col">

                                  <div className="cti9j dvh79 m4rra flex items-center jdzig m859b at2zb c4t4j">M</div>

                                </th>

                                <th className="d6h7t qqfxp" scope="col">

                                  <div className="cti9j dvh79 m4rra flex items-center jdzig m859b at2zb c4t4j">L</div>

                                </th>

                                <th className="d6h7t qqfxp" scope="col">

                                  <div className="cti9j dvh79 m4rra flex items-center jdzig m859b at2zb c4t4j">XL</div>

                                </th>

                              </tr>

                            </thead>

                            <tbody className="divide-y divide-table-line">

                              <tr>

                                <td className="gmilb offh6 cti9j dvh79 d6h7t qqfxp"><span className="m859b at2zb c4t4j">Chest</span></td>

                                <td className="gmilb offh6 cti9j dvh79 d6h7t qqfxp"><span className="m859b mnod2">28.1 - 31.5</span></td>

                                <td className="gmilb offh6 cti9j dvh79 d6h7t qqfxp"><span className="m859b mnod2">31.5 - 35</span></td>

                                <td className="gmilb offh6 cti9j dvh79 d6h7t qqfxp"><span className="m859b mnod2">35 - 37.5</span></td>

                                <td className="gmilb offh6 cti9j dvh79 d6h7t qqfxp"><span className="m859b mnod2">37.5 - 41</span></td>

                                <td className="gmilb offh6 cti9j dvh79 d6h7t qqfxp"><span className="m859b mnod2">41 - 44</span></td>

                                <td className="gmilb offh6 cti9j dvh79 d6h7t qqfxp"><span className="m859b mnod2">44 - 48.5</span></td>

                              </tr>

                              <tr>

                                <td className="gmilb offh6 cti9j dvh79 d6h7t qqfxp"><span className="m859b at2zb c4t4j">Waist</span></td>

                                <td className="gmilb offh6 cti9j dvh79 d6h7t qqfxp"><span className="m859b mnod2">22.5 - 25.5</span></td>

                                <td className="gmilb offh6 cti9j dvh79 d6h7t qqfxp"><span className="m859b mnod2">25.5 - 29</span></td>

                                <td className="gmilb offh6 cti9j dvh79 d6h7t qqfxp"><span className="m859b mnod2">29 - 32</span></td>

                                <td className="gmilb offh6 cti9j dvh79 d6h7t qqfxp"><span className="m859b mnod2">32 - 35</span></td>

                                <td className="gmilb offh6 cti9j dvh79 d6h7t qqfxp"><span className="m859b mnod2">35 - 38</span></td>

                                <td className="gmilb offh6 cti9j dvh79 d6h7t qqfxp"><span className="m859b mnod2">38 - 43</span></td>

                              </tr>

                              <tr>

                                <td className="gmilb offh6 cti9j dvh79 d6h7t qqfxp"><span className="m859b at2zb c4t4j">Hip</span></td>

                                <td className="gmilb offh6 cti9j dvh79 d6h7t qqfxp"><span className="m859b mnod2">28.5 - 31.5</span></td>

                                <td className="gmilb offh6 cti9j dvh79 d6h7t qqfxp"><span className="m859b mnod2">31.5 - 35</span></td>

                                <td className="gmilb offh6 cti9j dvh79 d6h7t qqfxp"><span className="m859b mnod2">35 - 37.5</span></td>

                                <td className="gmilb offh6 cti9j dvh79 d6h7t qqfxp"><span className="m859b mnod2">37.5 - 41</span></td>

                                <td className="gmilb offh6 cti9j dvh79 d6h7t qqfxp"><span className="m859b mnod2">41 - 44</span></td>

                                <td className="gmilb offh6 cti9j dvh79 d6h7t qqfxp"><span className="m859b mnod2">44 - 47</span></td>

                              </tr>

                              <tr>

                                <td className="gmilb offh6 cti9j dvh79 d6h7t qqfxp"><span className="m859b at2zb c4t4j">Height</span></td>

                                <td className="gmilb offh6 cti9j dvh79 d6h7t qqfxp"><span className="m859b mnod2">\< 5'7"</span></td>

                                <td className="gmilb offh6 cti9j dvh79 d6h7t qqfxp"><span className="m859b mnod2">5'7" - 6'0"</span></td>

                                <td className="gmilb offh6 cti9j dvh79 d6h7t qqfxp"><span className="m859b mnod2">5'7" - 6'0"</span></td>

                                <td className="gmilb offh6 cti9j dvh79 d6h7t qqfxp"><span className="m859b mnod2">5'7" - 6'0"</span></td>

                                <td className="gmilb offh6 cti9j dvh79 d6h7t qqfxp"><span className="m859b mnod2">5'7" - 6'0"</span></td>

                                <td className="gmilb offh6 cti9j dvh79 d6h7t qqfxp"><span className="m859b mnod2">5'7" - 6'0"</span></td>

                              </tr>

                            </tbody>

                          </table>

                        </div>

                      </div>

                      <div>

                        <h3 className="yymkp at2zb c4t4j">Fit tips</h3>

                        <p className="ljp3z yymkp f1ztf">

                          Tops Sizes (6â€™ â€“ 6â€™5â€/183-196cm): 1.75â€/4.5cm longer in length than regular tops. Sleeve length is adjusted proportionately depending on silhouette. sizes are only available for select styles.

                        </p>

                        <p className="ljp3z yymkp f1ztf">

                          If youâ€™re on the borderline between two sizes, order the smaller size for a tighter fit or the larger size for a looser fit. If your measurements for chest and waist correspond to two different suggested sizes, order the size indicated by your chest measurement.

                        </p>

                      </div>

                      <div>

                        <h3 className="yymkp at2zb c4t4j">How to measure</h3>

                        <ul className="ljp3z wjqcz space-y-1">

                          <li className="relative yymkp f1ztf epj9p after:absolute after:top-2 after:start-0 after:inline-block after:size-1 after:bg-secondary after:rounded-full">

                            <span className="at2zb c4t4j">Chest:</span> Measure under the arms at the fullest point of the bust

                          </li>

                          <li className="relative yymkp f1ztf epj9p after:absolute after:top-2 after:start-0 after:inline-block after:size-1 after:bg-secondary after:rounded-full">

                            <span className="at2zb c4t4j">Waist:</span> Measure around your natural waist, the narrowest point

                          </li>

                          <li className="relative yymkp f1ztf epj9p after:absolute after:top-2 after:start-0 after:inline-block after:size-1 after:bg-secondary after:rounded-full">

                            <span className="at2zb c4t4j">Hips:</span> Measure around the fullest part of your hips while standing

                          </li>

                          <li className="relative yymkp f1ztf epj9p after:absolute after:top-2 after:start-0 after:inline-block after:size-1 after:bg-secondary after:rounded-full">

                            <span className="at2zb c4t4j">Inseam:</span> Measure from the top of your inner thigh to the bottom of your ankle bone while standing

                          </li>

                        </ul>

                      </div>

                      <div>

                        <h3 className="a3olr yymkp at2zb c4t4j">International size equivalents</h3>

                        <div className="mak94 x3ljb edpyz overflow-x-auto [&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar-thumb]:rounded-none [&::-webkit-scrollbar-track]:bg-scrollbar-track [&::-webkit-scrollbar-thumb]:bg-scrollbar-thumb">

                          <div className="min-w-full inline-block wh1lz">

                            <table className="min-w-full divide-y divide-table-line">

                              <thead>

                                <tr>

                                  <th className="d6h7t qqfxp" scope="col"><div className="cti9j dvh79 m4rra flex items-center jdzig m859b at2zb c4t4j">US</div></th>

                                  <th className="d6h7t qqfxp" scope="col"><div className="cti9j dvh79 m4rra flex items-center jdzig m859b at2zb c4t4j">UK</div></th>

                                  <th className="d6h7t qqfxp" scope="col"><div className="cti9j dvh79 m4rra flex items-center jdzig m859b at2zb c4t4j">EU</div></th>

                                  <th className="d6h7t qqfxp" scope="col"><div className="cti9j dvh79 m4rra flex items-center jdzig m859b at2zb c4t4j">DE</div></th>

                                  <th className="d6h7t qqfxp" scope="col"><div className="cti9j dvh79 m4rra flex items-center jdzig m859b at2zb c4t4j">FR</div></th>

                                  <th className="d6h7t qqfxp" scope="col"><div className="cti9j dvh79 m4rra flex items-center jdzig m859b at2zb c4t4j">IT</div></th>

                                </tr>

                              </thead>

                              <tbody className="divide-y divide-table-line">

                                <tr><td className="gmilb offh6 cti9j dvh79 d6h7t qqfxp"><span className="m859b mnod2">XS</span></td><td className="gmilb offh6 cti9j dvh79 d6h7t qqfxp"><span className="m859b mnod2">XS</span></td><td className="gmilb offh6 cti9j dvh79 d6h7t qqfxp"><span className="m859b mnod2">XS</span></td><td className="gmilb offh6 cti9j dvh79 d6h7t qqfxp"><span className="m859b mnod2">XS</span></td><td className="gmilb offh6 cti9j dvh79 d6h7t qqfxp"><span className="m859b mnod2">XS</span></td><td className="gmilb offh6 cti9j dvh79 d6h7t qqfxp"><span className="m859b mnod2">XS</span></td></tr>

                                <tr><td className="gmilb offh6 cti9j dvh79 d6h7t qqfxp"><span className="m859b mnod2">S</span></td><td className="gmilb offh6 cti9j dvh79 d6h7t qqfxp"><span className="m859b mnod2">S</span></td><td className="gmilb offh6 cti9j dvh79 d6h7t qqfxp"><span className="m859b mnod2">S</span></td><td className="gmilb offh6 cti9j dvh79 d6h7t qqfxp"><span className="m859b mnod2">S</span></td><td className="gmilb offh6 cti9j dvh79 d6h7t qqfxp"><span className="m859b mnod2">S</span></td><td className="gmilb offh6 cti9j dvh79 d6h7t qqfxp"><span className="m859b mnod2">S</span></td></tr>

                                <tr><td className="gmilb offh6 cti9j dvh79 d6h7t qqfxp"><span className="m859b mnod2">M</span></td><td className="gmilb offh6 cti9j dvh79 d6h7t qqfxp"><span className="m859b mnod2">M</span></td><td className="gmilb offh6 cti9j dvh79 d6h7t qqfxp"><span className="m859b mnod2">M</span></td><td className="gmilb offh6 cti9j dvh79 d6h7t qqfxp"><span className="m859b mnod2">M</span></td><td className="gmilb offh6 cti9j dvh79 d6h7t qqfxp"><span className="m859b mnod2">M</span></td><td className="gmilb offh6 cti9j dvh79 d6h7t qqfxp"><span className="m859b mnod2">M</span></td></tr>

                                <tr><td className="gmilb offh6 cti9j dvh79 d6h7t qqfxp"><span className="m859b mnod2">L</span></td><td className="gmilb offh6 cti9j dvh79 d6h7t qqfxp"><span className="m859b mnod2">L</span></td><td className="gmilb offh6 cti9j dvh79 d6h7t qqfxp"><span className="m859b mnod2">L</span></td><td className="gmilb offh6 cti9j dvh79 d6h7t qqfxp"><span className="m859b mnod2">L</span></td><td className="gmilb offh6 cti9j dvh79 d6h7t qqfxp"><span className="m859b mnod2">L</span></td><td className="gmilb offh6 cti9j dvh79 d6h7t qqfxp"><span className="m859b mnod2">L</span></td></tr>

                                <tr><td className="gmilb offh6 cti9j dvh79 d6h7t qqfxp"><span className="m859b mnod2">XL</span></td><td className="gmilb offh6 cti9j dvh79 d6h7t qqfxp"><span className="m859b mnod2">XL</span></td><td className="gmilb offh6 cti9j dvh79 d6h7t qqfxp"><span className="m859b mnod2">XL</span></td><td className="gmilb offh6 cti9j dvh79 d6h7t qqfxp"><span className="m859b mnod2">XL</span></td><td className="gmilb offh6 cti9j dvh79 d6h7t qqfxp"><span className="m859b mnod2">XL</span></td><td className="gmilb offh6 cti9j dvh79 d6h7t qqfxp"><span className="m859b mnod2">XL</span></td></tr>

                              </tbody>

                            </table>

                          </div>

                        </div>

                      </div>

                    </div>

                  </div>

                </div>

              </div>

            </div>

          </div>



          {/* View Entire Look Modal */}

          <div aria-labelledby="hs-pro-shvilm-label" className="hs-overlay hidden e9n2b fixed bq7k1 i1rbz jh822 overflow-x-hidden overflow-y-auto [--close-when-click-inside:true] rlfos" id="hs-pro-shvilm" role="dialog" tabIndex={-1}>

            <div className="hs-overlay-open:mt-7 hs-overlay-open:opacity-100 hs-overlay-open:duration-500 w6z91 opacity-0 gj74m bfnp5 k7v9y yoyse sm:w-full ru4cv sm:mx-auto h-[calc(100%-56px)] min-h-[calc(100%-56px)] flex items-center">

              <div className="relative w-full q1z22 flex flex-col wzndj mak94 xz9o5 ictpa pointer-events-auto p6d5j">

                <div className="absolute -top-2.5 -end-2.5 nnhrf">

                  <button aria-expanded="false" aria-label="Close" className="uev8b y6rh0 flex lp3ls items-center my9gz nj29a mak94 ijai8 nck10 c4t4j b72le disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden h6ry8" data-hs-overlay="#hs-pro-shvilm" type="button">

                    <span className="rfrdb">Close</span>

                    <svg className="y6rh0 x215h" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                      <path d="M18 6 6 18" />

                      <path d="m6 6 12 12" />

                    </svg>

                  </button>

                </div>

                <div className="zl1ss tex4h da7vf gq8d9">

                  <div className="relative">

                    <div className="relative nm4j1 init" data-hs-carousel='{"loadingClasses": "opacity-0","updateDelay": 400}'>

                      <div className="hs-carousel relative overflow-hidden w-full p3ioj l5j7t nm4j1">

                        <div className="hs-carousel-body absolute bq7k1 o6jzh i1rbz flex flex-nowrap">

                          <div className="hs-carousel-slide active">

                            <div className="ihunb pt8am relative">

                              <img alt="Product Image" className="y6rh0 absolute inset-0 e9n2b fy2yn tn10u hvajf bss2c u2gae" src="./public/images/photo-1708443683198-a2b77a54c36e" />

                            </div>

                          </div>

                          <div className="hs-carousel-slide">

                            <div className="ihunb pt8am relative">

                              <img alt="Product Image" className="y6rh0 absolute inset-0 e9n2b fy2yn tn10u hvajf bss2c u2gae" src="./public/images/photo-1708443683334-1e41c52f33ac(1)" />

                            </div>

                          </div>

                          <div className="hs-carousel-slide">

                            <div className="ihunb pt8am relative">

                              <img alt="Product Image" className="y6rh0 absolute inset-0 e9n2b fy2yn tn10u hvajf bss2c u2gae" src="./public/images/photo-1708443683202-a5be0ced5b8b" />

                            </div>

                          </div>

                        </div>

                      </div>

                      <div className="ltybu absolute o6jzh mhm76">

                        <div className="w6a1b inline-flex lp3ls items-center osjzw s6i1l nj29a">

                          <button className="hs-carousel-prev hs-carousel-disabled:opacity-50 disabled:pointer-events-none inline-flex lp3ls items-center mxukx h3ns9 nj29a b72le focus:outline-hidden h6ry8 disabled" disabled type="button">

                            <span aria-hidden="true" className="rdfzh">

                              <svg className="y6rh0 x215h" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                                <path d="m15 18-6-6 6-6" />

                              </svg>

                            </span>

                            <span className="rfrdb">Previous</span>

                          </button>

                          <span className="hs-carousel-info m859b c4t4j">

                            Look

                            <span className="hs-carousel-info-current inline-block bhpew rm4xc">1</span>

                            out of

                            <span className="hs-carousel-info-total inline-block bhpew rm4xc">3</span>

                          </span>

                          <button className="hs-carousel-next hs-carousel-disabled:opacity-50 disabled:pointer-events-none inline-flex lp3ls items-center mxukx h3ns9 nj29a b72le focus:outline-hidden h6ry8" type="button">

                            <span className="rfrdb">Next</span>

                            <span aria-hidden="true" className="rdfzh">

                              <svg className="y6rh0 x215h" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                                <path d="m9 18 6-6-6-6" />

                              </svg>

                            </span>

                          </button>

                        </div>

                      </div>

                    </div>

                  </div>

                  <div className="xxt8a">

                    <div className="xsmwa cti9j gwqpr c4mnv">

                      <h3 className="at2zb c4t4j" id="hs-pro-shvilm-label">Shop this look</h3>

                    </div>

                    <div className="d6bui cti9j gwqpr c4mnv space-y-7 max-h-[calc(35dvh)] lg:max-h-[calc(55dvh)] overflow-y-auto [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:rounded-none [&::-webkit-scrollbar-track]:bg-scrollbar-track [&::-webkit-scrollbar-thumb]:bg-scrollbar-thumb">

                      <div className="space-y-5">

                        <div className="u7c9n x57ta e1azp mjfwa y8a3d v77h5 u7zb2">

                          <div className="flex haw2c">

                            <div className="relative">

                              <img alt="Product Image" className="y6rh0 cr96u aruvj fy2yn edpyz" src="./public/images/photo-1720534490358-bc2ad29d51d5" />

                            </div>

                            <div className="t6ue9 flex flex-col">

                              <h4 className="yymkp c4t4j">Soft Visor Cap</h4>

                              <span className="j9itz yymkp c4t4j">$29</span>

                              <div className="fkl1d">

                                <button className="inline-flex items-center i220p text-[13px] c4t4j carpj a8v2i bz0ic focus:outline-hidden ti70c" type="button">Shop</button>

                              </div>

                            </div>

                          </div>

                        </div>

                        <div className="u7c9n x57ta e1azp mjfwa y8a3d v77h5 u7zb2">

                          <div className="flex haw2c">

                            <div className="relative">

                              <img alt="Product Image" className="y6rh0 cr96u aruvj fy2yn edpyz" src="./public/images/photo-1627225925683-1da7021732ea(1)" />

                            </div>

                            <div className="t6ue9 flex flex-col">

                              <h4 className="yymkp c4t4j">Everyday Solid Black T-Shirt</h4>

                              <span className="j9itz">

                                <span className="yymkp f1ztf"><s>$60</s></span>

                                <span className="yymkp pnjtm">$40</span>

                              </span>

                              <div className="fkl1d">

                                <button className="inline-flex items-center i220p text-[13px] c4t4j carpj a8v2i bz0ic focus:outline-hidden ti70c" type="button">Shop</button>

                              </div>

                            </div>

                          </div>

                        </div>

                        <div className="u7c9n x57ta e1azp mjfwa y8a3d v77h5 u7zb2">

                          <div className="flex haw2c">

                            <div className="relative">

                              <img alt="Product Image" className="y6rh0 cr96u aruvj fy2yn edpyz" src="./public/images/photo-1624378442362-d3247e8126ec" />

                            </div>

                            <div className="t6ue9 flex flex-col">

                              <h4 className="yymkp c4t4j">Regular-fit Pleated Trousers</h4>

                              <span className="j9itz yymkp c4t4j">$99</span>

                              <div className="fkl1d">

                                <button className="inline-flex items-center i220p text-[13px] c4t4j carpj a8v2i bz0ic focus:outline-hidden ti70c" type="button">Shop</button>

                              </div>

                            </div>

                          </div>

                        </div>

                        <div className="u7c9n x57ta e1azp mjfwa y8a3d v77h5 u7zb2">

                          <div className="flex haw2c">

                            <div className="relative">

                              <img alt="Product Image" className="y6rh0 cr96u aruvj fy2yn edpyz" src="./public/images/photo-1621315271772-28b1f3a5df87" />

                            </div>

                            <div className="t6ue9 flex flex-col">

                              <h4 className="yymkp c4t4j">Made in USA 990v6</h4>

                              <span className="j9itz yymkp c4t4j">$199</span>

                              <div className="fkl1d">

                                <button className="inline-flex items-center i220p text-[13px] c4t4j carpj a8v2i bz0ic focus:outline-hidden ti70c" type="button">Shop</button>

                              </div>

                            </div>

                          </div>

                        </div>

                      </div>

                    </div>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </main>

    );

  };



  export default ProductDetail;


