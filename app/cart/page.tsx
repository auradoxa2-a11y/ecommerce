"use client";

import React, { useEffect } from "react";

import "/public/css/obfuscated.min.css";

import "/public/css/apexcharts.css";

import "/public/css/Cart.css";



const Cart: React.FC = () => {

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

        <main id="content">

          {/* Shopping Bag */}

          <div className="w-full max-w-[85rem] cti9j gwqpr c4mnv mx-auto">

            {/* Grid */}

            <div className="szi1h woryt tex4h da7vf tyrtw d4w4y jrvsp">

              <div className="zwvio">

                {/* Alert */}

                <div aria-labelledby="hs-pro-shchal-label" className="x57ta en2kw oasjh relative overflow-hidden sypgj nrnm1 psbed js926 mgjky edpyz dark:from-orange-800 dark:via-purple-800 dark:to-indigo-800" id="hs-pro-shchal" role="alert" tabIndex={-1}>

                  <div className="flex items-center h7z6o">

                    <div className="hidden sm:block absolute -bottom-4 -start-6">

                      <span className="kgtae">ðŸŽ</span>

                    </div>

                    <div className="t6ue9">

                      <h4 className="at2zb qvjzb dark:text-foreground-inverse" id="hs-pro-shchal-label">Choose your free gift</h4>

                      <p className="liwkv m859b c4t4j">When you spend $30. Use code SUMMER.</p>

                    </div>

                    <button className="mxukx inline-flex lp3ls items-center jdzig nj29a m859b mak94 ijai8 c4t4j zxocq disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden hk3kc dark:text-purple-300 dark:hover:bg-primary-700 dark:focus:bg-primary-700" data-hs-remove-element="#hs-pro-shchal" type="button">

                      <svg className="y6rh0 xqxx6" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                        <path d="M18 6 6 18" />

                        <path d="m6 6 12 12" />

                      </svg>

                      <span className="rfrdb">Remove</span>

                    </button>

                  </div>

                </div>

                {/* End Alert */}

                {/* Header */}

                <div className="v60qq">

                  <h1 className="at2zb taweu c4t4j">Shopping bag</h1>

                </div>

                {/* End Header */}

                {/* Item */}

                <div className="hs-removing:opacity-0 d5ksw relative flex flex-row q3gap b2fns v60qq e1azp mjfwa y8a3d v77h5 u7zb2" id="hs-pro-shbi1">

                  <div className="relative y6rh0 mvv53 kds15">

                    <img alt="Product Image" className="y6rh0 w-full fyct5 fy2yn ictpa" src="./public/images/photo-1699595749116-33a4a869503c(1)" />

                    <div className="absolute bq7k1 m8htk nnhrf qqy1w wjvr4">

                      <button className="ckw1y flex lp3ls items-center jdzig nj29a m859b s6i1l mak94 ijai8 k0ser disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden" type="button">

                        <svg className="y6rh0 xqxx6" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />

                        </svg>

                        <span className="rfrdb">Add to favorites</span>

                      </button>

                    </div>

                  </div>

                  <div className="t6ue9">

                    {/* Header */}

                    <div className="a3olr sm:flex ocxlb">

                      <div className="t6ue9">

                        <h4 className="c4t4j">Nike Air Force 1</h4>

                        <p className="liwkv yymkp c4t4j">$149</p>

                      </div>

                    </div>

                    {/* End Header */}

                    {/* Grid */}

                    <div className="flex flex-wrap zml5i nt9ka oskez">

                      <div>

                        <h4 className="mpw84 yymkp f1ztf">Color</h4>

                        <button aria-expanded="false" className="k85d4 o8oua d8sjl inline-flex lp3ls items-center i220p m859b edpyz s6i1l mak94 x3ljb k0ser dduyg disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden usqtq" data-hs-overlay="#hs-pro-shchpdm" type="button">

                          White

                        </button>

                      </div>

                      <div>

                        <h4 className="mpw84 yymkp f1ztf">Size</h4>

                        <button aria-expanded="false" className="k85d4 o8oua d8sjl inline-flex lp3ls items-center i220p m859b edpyz s6i1l mak94 x3ljb k0ser dduyg disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden usqtq" data-hs-overlay="#hs-pro-shchpdm" type="button">

                          US 10

                        </button>

                      </div>

                      <div>

                        <h4 className="mpw84 yymkp f1ztf">Quantity</h4>

                        <select className="k85d4 b3k2r u65z8 inline-block s6i1l x3ljb edpyz m859b k0ser cursor-pointer dduyg ajd3x ajd3x jobdj usqtq disabled:opacity-50 disabled:pointer-events-none">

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

                      </div>

                    </div>

                    {/* End Grid */}

                    <div className="ljp3z">

                      <button className="inline-flex items-center i220p yymkp c4t4j carpj a8v2i bz0ic focus:outline-hidden ti70c" data-hs-remove-element="#hs-pro-shbi1" type="button">

                        Remove

                      </button>

                    </div>

                  </div>

                </div>

                {/* End Item */}

                {/* Item */}

                <div className="hs-removing:opacity-0 d5ksw relative flex flex-row q3gap b2fns v60qq e1azp mjfwa y8a3d v77h5 u7zb2" id="hs-pro-shbi2">

                  <div className="relative y6rh0 mvv53 kds15">

                    <img alt="Product Image" className="y6rh0 w-full fyct5 fy2yn ictpa" src="./public/images/photo-1708443683334-1e41c52f33ac" />

                    <div className="absolute bq7k1 m8htk nnhrf qqy1w wjvr4">

                      <button className="ckw1y flex lp3ls items-center jdzig nj29a m859b s6i1l mak94 ijai8 k0ser disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden" type="button">

                        <svg className="y6rh0 xqxx6" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />

                        </svg>

                        <span className="rfrdb">Add to favorites</span>

                      </button>

                    </div>

                  </div>

                  <div className="t6ue9">

                    {/* Header */}

                    <div className="a3olr sm:flex ocxlb">

                      <div className="t6ue9">

                        <h4 className="c4t4j">Camo Blend Jacket</h4>

                        <span className="liwkv block">

                          <span className="yymkp f1ztf"><s>$60</s></span>

                          <span className="yymkp gwcbr">$40</span>

                        </span>

                        <p>

                          <span className="inline-flex items-center jdzig yymkp vd4s8">

                            <svg className="y6rh0 xqxx6" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                              <circle cx="12" cy="12" r="10" />

                              <polyline points="12 6 12 12 16 14" />

                            </svg>

                            Low in stock

                          </span>

                        </p>

                      </div>

                    </div>

                    {/* End Header */}

                    {/* Grid */}

                    <div className="flex flex-wrap zml5i nt9ka oskez">

                      <div>

                        <h4 className="mpw84 yymkp f1ztf">Color</h4>

                        <button aria-expanded="false" className="k85d4 o8oua d8sjl inline-flex lp3ls items-center i220p m859b edpyz s6i1l mak94 x3ljb k0ser dduyg disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden usqtq" data-hs-overlay="#hs-pro-shchpdm" type="button">

                          Camo

                        </button>

                      </div>

                      <div>

                        <h4 className="mpw84 yymkp f1ztf">Size</h4>

                        <button aria-expanded="false" className="k85d4 o8oua d8sjl inline-flex lp3ls items-center i220p m859b edpyz s6i1l mak94 x3ljb k0ser dduyg disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden usqtq" data-hs-overlay="#hs-pro-shchpdm" type="button">

                          M

                        </button>

                      </div>

                      <div>

                        <h4 className="mpw84 yymkp f1ztf">Quantity</h4>

                        <select className="k85d4 b3k2r u65z8 inline-block s6i1l x3ljb edpyz m859b k0ser cursor-pointer dduyg ajd3x ajd3x jobdj usqtq disabled:opacity-50 disabled:pointer-events-none">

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

                      </div>

                    </div>

                    {/* End Grid */}

                    <div className="ljp3z">

                      <button className="inline-flex items-center i220p yymkp c4t4j carpj a8v2i bz0ic focus:outline-hidden ti70c" data-hs-remove-element="#hs-pro-shbi2" type="button">

                        Remove

                      </button>

                    </div>

                  </div>

                </div>

                {/* End Item */}

                {/* Item */}

                <div className="hs-removing:opacity-0 d5ksw relative flex flex-row q3gap b2fns v60qq e1azp mjfwa y8a3d v77h5 u7zb2" id="hs-pro-shbi3">

                  <div className="relative y6rh0 mvv53 kds15">

                    <img alt="Product Image" className="y6rh0 w-full fyct5 fy2yn ictpa" src="./public/images/photo-1603218183500-7e1d62c3c679" />

                    <div className="absolute bq7k1 m8htk nnhrf qqy1w wjvr4">

                      <button className="ckw1y flex lp3ls items-center jdzig nj29a m859b s6i1l mak94 ijai8 k0ser disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden" type="button">

                        <svg className="y6rh0 xqxx6" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />

                        </svg>

                        <span className="rfrdb">Add to favorites</span>

                      </button>

                    </div>

                  </div>

                  <div className="t6ue9">

                    {/* Header */}

                    <div className="a3olr sm:flex ocxlb">

                      <div className="t6ue9">

                        <h4 className="c4t4j">Mahabis Classic</h4>

                        <p className="liwkv yymkp c4t4j">$40</p>

                      </div>

                    </div>

                    {/* End Header */}

                    {/* Grid */}

                    <div className="flex flex-wrap zml5i nt9ka oskez">

                      <div>

                        <h4 className="mpw84 yymkp f1ztf">Color</h4>

                        <button aria-expanded="false" className="k85d4 o8oua d8sjl inline-flex lp3ls items-center i220p m859b edpyz s6i1l mak94 x3ljb k0ser dduyg disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden usqtq" data-hs-overlay="#hs-pro-shchpdm" type="button">

                          White

                        </button>

                      </div>

                      <div>

                        <h4 className="mpw84 yymkp f1ztf">Size</h4>

                        <button aria-expanded="false" className="k85d4 o8oua d8sjl inline-flex lp3ls items-center i220p m859b edpyz s6i1l mak94 x3ljb k0ser dduyg disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden usqtq" data-hs-overlay="#hs-pro-shchpdm" type="button">

                          M

                        </button>

                      </div>

                      <div>

                        <h4 className="mpw84 yymkp f1ztf">Quantity</h4>

                        <select className="k85d4 b3k2r u65z8 inline-block s6i1l x3ljb edpyz m859b k0ser cursor-pointer dduyg ajd3x ajd3x jobdj usqtq disabled:opacity-50 disabled:pointer-events-none">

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

                      </div>

                    </div>

                    {/* End Grid */}

                    <div className="ljp3z">

                      <button className="inline-flex items-center i220p yymkp c4t4j carpj a8v2i bz0ic focus:outline-hidden ti70c" data-hs-remove-element="#hs-pro-shbi3" type="button">

                        Remove

                      </button>

                    </div>

                  </div>

                </div>

                {/* End Item */}

                {/* Icon Section */}

                <div className="w-full max-w-[85rem] cti9j gwqpr c4mnv mx-auto">

                  {/* Grid */}

                  <div className="tex4h da7vf w74tc omqth">

                    {/* Icon Block */}

                    <div className="flex qsqz9">

                      <svg className="y6rh0 optiv uituw c4t4j" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                        <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />

                        <path d="m9 12 2 2 4-4" />

                      </svg>

                      <div className="t6ue9">

                        <p className="at2zb yymkp c4t4j">Secure checkout</p>

                        <p className="yymkp f1ztf">Guaranteed safe checkout</p>

                      </div>

                    </div>

                    {/* End Icon Block */}

                    {/* Icon Block */}

                    <div className="flex qsqz9">

                      <svg className="y6rh0 optiv uituw c4t4j" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                        <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />

                        <path d="M15 18H9" />

                        <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />

                        <circle cx="17" cy="18" r="2" />

                        <circle cx="7" cy="18" r="2" />

                      </svg>

                      <div className="t6ue9">

                        <p className="at2zb yymkp c4t4j">Free shipping</p>

                        <p className="yymkp f1ztf">on orders over $50</p>

                      </div>

                    </div>

                    {/* End Icon Block */}

                    {/* Icon Block */}

                    <div className="flex qsqz9">

                      <svg className="y6rh0 optiv uituw c4t4j" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                        <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />

                        <path d="M3 3v5h5" />

                      </svg>

                      <div className="t6ue9">

                        <p className="at2zb yymkp c4t4j">30 days return</p>

                        <p className="yymkp f1ztf">purchase with confidence</p>

                      </div>

                    </div>

                    {/* End Icon Block */}

                  </div>

                  {/* End Grid */}

                </div>

                {/* End Icon Section */}

              </div>

              {/* End Col */}

              <div className="wxwa6 i2fgn xyz4m r4caq mjfwa fehhg tczu4 sxceu">

                <div className="ru3op d89lw">

                  {/* Header */}

                  <div className="xsmwa flex flex-wrap g86xu items-center my9gz">

                    <h5 className="at2zb c4t4j">Order summary</h5>

                  </div>

                  {/* End Header */}

                  {/* Order Summary Card */}

                  <div className="flex flex-col">

                    <div className="space-y-5">

                      {/* List */}

                      <div className="space-y-2">

                        {/* Item */}

                        <div className="tex4h hfud4 osjzw">

                          <div>

                            <span className="text-[13px] c4t4j">Subtotal</span>

                          </div>

                          <div className="qk13w">

                            <span className="ctc9x text-[13px] c4t4j">$229</span>

                          </div>

                        </div>

                        {/* End Item */}

                        {/* Item */}

                        <div>

                          <div className="tex4h hfud4 osjzw">

                            <div>

                              <span className="text-[13px] c4t4j">Shipping</span>

                            </div>

                            <div className="qk13w">

                              <span className="ctc9x text-[13px] c4t4j">â€”</span>

                            </div>

                          </div>

                        </div>

                        {/* End Item */}

                        {/* Item */}

                        <div className="tex4h hfud4 osjzw">

                          <div>

                            <span className="text-[13px] c4t4j">Estimated Tax</span>

                          </div>

                          <div className="flex r49qf">

                            {/* Tax Button Icon */}

                            <div className="hs-dropdown [--auto-close:inside] [--placement:bottom-right] inline-flex">

                              <button aria-expanded="false" aria-haspopup="menu" aria-label="Dropdown" className="inline-flex items-center jdzig text-[13px] f1ztf carpj a8v2i oxpaq focus:outline-hidden rjy76 disabled:opacity-50 disabled:pointer-events-none" id="hs-pro-shosetcd" type="button">

                                Calculate

                              </button>

                              {/* End Tax Button Icon */}

                              {/* Tax Dropdown */}

                              <div aria-labelledby="hs-pro-shosetcd" aria-orientation="vertical" className="hs-dropdown-menu transition-[opacity,margin] duration-[0.1ms] md:duration-[150ms] hs-dropdown-open:opacity-100 opacity-0 bfnb1 hidden nnhrf khfq6 mak94 apc4n vbvcb ictpa u2pfs before:absolute before:-top-4 before:start-0 before:w-full before:h-5" role="menu" tabIndex={-1}>

                                <div className="ltybu">

                                  {/* Input Group */}

                                  <div>

                                    <label className="rfrdb" htmlFor="hs-pro-shchsetczc">Zip code</label>

                                    <div className="w6a1b flex flex-row items-center robkw mak94 x3ljb edpyz">

                                      <div className="relative w-full">

                                        <input className="k85d4 utq7k aimp4 block w-full robkw ijai8 y9dku ox2o6 c4t4j gzwp4 u13cj n6389 disabled:opacity-50 disabled:pointer-events-none" id="hs-pro-shchsetczc" placeholder="Zip code" type="text" />

                                      </div>

                                      <button className="k85d4 utq7k aimp4 offh6 ox2o6 at2zb s7mjk mak94 ijai8 y9dku u95cd focus:outline-hidden wkvdj disabled:opacity-50 disabled:pointer-events-none dark:text-primary-500 dark:hover:bg-primary-500/20 dark:focus:bg-primary-500/20" type="button">

                                        Calculate

                                      </button>

                                    </div>

                                  </div>

                                  {/* End Input Group */}

                                </div>

                              </div>

                            </div>

                            {/* End Tax Dropdown */}

                          </div>

                        </div>

                        {/* End Item */}

                        {/* Item */}

                        <div className="tex4h hfud4 osjzw">

                          <div>

                            <span className="text-[13px] c4t4j">Promo code</span>

                          </div>

                          <div className="flex r49qf">

                            {/* Promo Code Button Icon */}

                            <div className="hs-dropdown [--auto-close:inside] [--placement:bottom-right] inline-flex">

                              <button aria-expanded="false" aria-haspopup="menu" aria-label="Dropdown" className="inline-flex items-center jdzig text-[13px] f1ztf carpj a8v2i oxpaq focus:outline-hidden rjy76 disabled:opacity-50 disabled:pointer-events-none" id="hs-pro-shospcd" type="button">

                                Enter code

                              </button>

                              {/* End Promo Code Button Icon */}

                              {/* Promo Code Dropdown */}

                              <div aria-labelledby="hs-pro-shospcd" aria-orientation="vertical" className="hs-dropdown-menu transition-[opacity,margin] duration-[0.1ms] md:duration-[150ms] hs-dropdown-open:opacity-100 opacity-0 bfnb1 hidden nnhrf khfq6 mak94 apc4n vbvcb ictpa u2pfs before:absolute before:-top-4 before:start-0 before:w-full before:h-5" role="menu" tabIndex={-1}>

                                <div className="ltybu">

                                  {/* Input Group */}

                                  <div>

                                    <label className="rfrdb" htmlFor="hs-pro-shchsetcpc">Promo code</label>

                                    <div className="w6a1b flex flex-row items-center robkw mak94 x3ljb edpyz">

                                      <div className="relative w-full">

                                        <input className="k85d4 utq7k aimp4 block w-full robkw ijai8 y9dku ox2o6 c4t4j gzwp4 u13cj n6389 disabled:opacity-50 disabled:pointer-events-none" id="hs-pro-shchsetcpc" placeholder="Promo code" type="text" />

                                      </div>

                                      <button className="k85d4 utq7k aimp4 offh6 ox2o6 at2zb s7mjk mak94 ijai8 y9dku u95cd focus:outline-hidden wkvdj disabled:opacity-50 disabled:pointer-events-none dark:text-primary-500 dark:hover:bg-primary-500/20 dark:focus:bg-primary-500/20" type="button">

                                        Apply

                                      </button>

                                    </div>

                                  </div>

                                  {/* End Input Group */}

                                </div>

                              </div>

                            </div>

                            {/* End Promo Code Dropdown */}

                          </div>

                        </div>

                        {/* End Item */}

                        {/* Item */}

                        <div className="tex4h hfud4 osjzw">

                          <div>

                            <span className="text-[13px] f1ztf">Sale</span>

                          </div>

                          <div className="qk13w">

                            <span className="at2zb text-[13px] f1ztf">-$20</span>

                          </div>

                        </div>

                        {/* End Item */}

                        {/* Item */}

                        <div className="tex4h hfud4 osjzw">

                          <div>

                            <span className="at2zb yymkp c4t4j">Total</span>

                          </div>

                          <div className="qk13w">

                            <span className="m859b c4t4j">USD</span>

                            <span className="ctc9x c4t4j">$229</span>

                          </div>

                        </div>

                        {/* End Item */}

                      </div>

                      {/* End List */}

                    </div>

                    <div className="fkl1d">

                      <a className="dvh79 cti9j w-full inline-flex lp3ls items-center my9gz yymkp at2zb edpyz z0w76 mak94 dzdw5 cncwr wqd6j disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden cw5w5" href="/checkout">

                        Checkout

                      </a>

                    </div>

                    <div className="ljp3z">

                      <button className="dvh79 cti9j relative w-full inline-flex lp3ls items-center i220p yymkp at2zb edpyz s6i1l mak94 x3ljb k0ser cirj5 dduyg disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden usqtq" type="button">

                        <svg className="y6rh0 u2lz3" fill="none" height="30" viewBox="0 0 120 30" width="120" xmlns="http://www.w3.org/2000/svg">

                          <path d="M44.8796 6.8648H38.2415C38.0218 6.86466 37.8092 6.94301 37.6421 7.08573C37.475 7.22845 37.3643 7.42616 37.3301 7.64324L34.6454 24.6651C34.633 24.7441 34.6379 24.8248 34.6598 24.9017C34.6816 24.9786 34.7199 25.0498 34.7719 25.1105C34.824 25.1712 34.8885 25.2199 34.9612 25.2533C35.0338 25.2866 35.1128 25.3039 35.1928 25.3037H38.3619C38.5818 25.3038 38.7945 25.2254 38.9616 25.0824C39.1287 24.9395 39.2393 24.7416 39.2733 24.5243L39.9974 19.9333C40.0314 19.7162 40.1418 19.5184 40.3087 19.3755C40.4756 19.2326 40.6881 19.154 40.9078 19.1539H43.0092C47.3819 19.1539 49.9055 17.0379 50.5646 12.8448C50.8616 11.0103 50.5772 9.56895 49.7182 8.55951C48.7747 7.45105 47.1014 6.8648 44.8796 6.8648ZM45.6454 13.0816C45.2824 15.4636 43.4625 15.4636 41.7028 15.4636H40.7011L41.4038 11.0152C41.4244 10.885 41.4907 10.7665 41.5909 10.6809C41.6911 10.5953 41.8185 10.5483 41.9503 10.5483H42.4094C43.6081 10.5483 44.7389 10.5483 45.3232 11.2316C45.6717 11.6393 45.7784 12.245 45.6454 13.0816ZM64.7221 13.005H61.5433C61.4115 13.005 61.2841 13.052 61.1839 13.1376C61.0837 13.2232 61.0174 13.3417 60.9968 13.4718L60.8561 14.3609L60.6338 14.0387C59.9456 13.0399 58.4111 12.706 56.8794 12.706C53.3668 12.706 50.3666 15.3665 49.7822 19.0985C49.4784 20.9602 49.9104 22.7403 50.9664 23.9817C51.9351 25.1232 53.3211 25.5988 54.9702 25.5988C57.8006 25.5988 59.3701 23.7789 59.3701 23.7789L59.2284 24.6622C59.2157 24.7411 59.2204 24.8219 59.242 24.8989C59.2636 24.9759 59.3016 25.0473 59.3534 25.1082C59.4053 25.1691 59.4697 25.218 59.5423 25.2516C59.6149 25.2852 59.6939 25.3026 59.7738 25.3028H62.6372C62.8571 25.3029 63.0698 25.2244 63.2369 25.0815C63.404 24.9385 63.5146 24.7406 63.5486 24.5234L65.2666 13.6436C65.2792 13.5648 65.2746 13.4842 65.2531 13.4074C65.2315 13.3306 65.1936 13.2593 65.1418 13.1986C65.09 13.1379 65.0257 13.0891 64.9532 13.0557C64.8807 13.0222 64.8019 13.0049 64.7221 13.005ZM60.2912 19.1917C59.9845 21.0078 58.5431 22.2269 56.7047 22.2269C55.7817 22.2269 55.044 21.9308 54.5703 21.3698C54.1005 20.8127 53.922 20.0197 54.0714 19.1364C54.3578 17.3359 55.8234 16.077 57.6336 16.077C58.5363 16.077 59.2701 16.3769 59.7535 16.9428C60.2378 17.5145 60.43 18.3123 60.2912 19.1917ZM81.6517 13.005H78.4574C78.3067 13.0052 78.1584 13.0422 78.0253 13.1127C77.8922 13.1833 77.7783 13.2852 77.6935 13.4097L73.2878 19.8993L71.4204 13.663C71.363 13.4728 71.246 13.3061 71.0866 13.1876C70.9271 13.0691 70.7338 13.0051 70.5351 13.005H67.3961C67.308 13.0047 67.2211 13.0255 67.1427 13.0657C67.0643 13.1058 66.9965 13.1641 66.9452 13.2357C66.8938 13.3073 66.8603 13.3901 66.8474 13.4773C66.8345 13.5644 66.8426 13.6534 66.871 13.7368L70.3895 24.0623L67.0817 28.732C67.0229 28.8148 66.988 28.9121 66.9809 29.0134C66.9738 29.1147 66.9946 29.216 67.0413 29.3062C67.0879 29.3965 67.1584 29.4721 67.2451 29.5249C67.3319 29.5777 67.4315 29.6056 67.533 29.6055H70.7234C70.8724 29.6057 71.0192 29.5698 71.1512 29.5008C71.2833 29.4319 71.3966 29.3319 71.4815 29.2095L82.106 13.8737C82.1635 13.7907 82.1973 13.6936 82.2036 13.5928C82.2099 13.492 82.1885 13.3913 82.1417 13.3019C82.0949 13.2124 82.0245 13.1374 81.9381 13.085C81.8518 13.0327 81.7527 13.005 81.6517 13.005Z" fill="#253B80" />

                          <path d="M92.2276 6.8648H85.5886C85.369 6.86489 85.1566 6.94334 84.9897 7.08605C84.8228 7.22875 84.7123 7.42633 84.6781 7.64324L81.9934 24.6651C81.9809 24.7439 81.9856 24.8245 82.0073 24.9014C82.029 24.9782 82.067 25.0494 82.1189 25.1101C82.1707 25.1708 82.2351 25.2196 82.3076 25.253C82.3801 25.2864 82.459 25.3037 82.5389 25.3037H85.9457C86.0994 25.3035 86.248 25.2484 86.3647 25.1485C86.4815 25.0485 86.5587 24.9101 86.5825 24.7582L87.3444 19.9333C87.3784 19.7162 87.4888 19.5184 87.6557 19.3755C87.8227 19.2326 88.0351 19.154 88.2549 19.1539H90.3553C94.7289 19.1539 97.2516 17.0379 97.9116 12.8448C98.2096 11.0103 97.9232 9.56895 97.0642 8.5595C96.1218 7.45105 94.4494 6.8648 92.2276 6.8648ZM92.9934 13.0816C92.6314 15.4636 90.8115 15.4636 89.0508 15.4636H88.0501L88.7538 11.0152C88.7739 10.885 88.84 10.7664 88.9401 10.6808C89.0401 10.5951 89.1675 10.5482 89.2992 10.5483H89.7583C90.9561 10.5483 92.0878 10.5483 92.6722 11.2316C93.0206 11.6393 93.1264 12.245 92.9934 13.0816ZM112.069 13.005H108.892C108.761 13.0046 108.633 13.0515 108.533 13.1372C108.433 13.2229 108.367 13.3416 108.347 13.4718L108.206 14.3609L107.983 14.0387C107.295 13.0399 105.761 12.706 104.229 12.706C100.717 12.706 97.7175 15.3665 97.1331 19.0985C96.8303 20.9602 97.2603 22.7403 98.3163 23.9817C99.287 25.1232 100.671 25.5988 102.32 25.5988C105.15 25.5988 106.72 23.7789 106.72 23.7789L106.578 24.6622C106.566 24.7413 106.57 24.8222 106.592 24.8994C106.614 24.9765 106.652 25.048 106.704 25.1089C106.756 25.1699 106.821 25.2187 106.894 25.2522C106.966 25.2857 107.046 25.3029 107.126 25.3028H109.988C110.208 25.3026 110.42 25.224 110.587 25.0811C110.754 24.9382 110.865 24.7404 110.899 24.5234L112.618 13.6436C112.63 13.5646 112.625 13.4838 112.603 13.4069C112.581 13.33 112.542 13.2588 112.49 13.1981C112.438 13.1375 112.374 13.0888 112.301 13.0554C112.228 13.0221 112.149 13.0049 112.069 13.005ZM107.638 19.1917C107.333 21.0078 105.89 22.2269 104.052 22.2269C103.131 22.2269 102.391 21.9308 101.917 21.3698C101.448 20.8127 101.271 20.0197 101.418 19.1364C101.707 17.3359 103.17 16.077 104.981 16.077C105.883 16.077 106.617 16.3769 107.1 16.9428C107.587 17.5145 107.779 18.3123 107.638 19.1917ZM115.817 7.33167L113.092 24.6651C113.08 24.7439 113.084 24.8245 113.106 24.9014C113.128 24.9782 113.166 25.0494 113.218 25.1101C113.27 25.1708 113.334 25.2196 113.406 25.253C113.479 25.2864 113.558 25.3037 113.638 25.3037H116.377C116.832 25.3037 117.218 24.9737 117.288 24.5243L119.975 7.50347C119.987 7.42457 119.983 7.3439 119.961 7.26702C119.939 7.19014 119.901 7.11886 119.849 7.05808C119.797 6.9973 119.733 6.94847 119.661 6.91494C119.588 6.8814 119.509 6.86397 119.429 6.86383H116.362C116.231 6.86429 116.103 6.91163 116.003 6.99735C115.903 7.08308 115.837 7.20159 115.817 7.33167Z" fill="#179BD7" />

                          <path d="M7.07868 28.6116L7.58631 25.3872L6.45553 25.361H1.05595L4.80839 1.5681C4.81956 1.4954 4.85648 1.42914 4.91243 1.38139C4.96837 1.33364 5.03961 1.30759 5.11316 1.30798H14.2176C17.2401 1.30798 19.326 1.93694 20.415 3.17837C20.9256 3.76074 21.2508 4.36932 21.408 5.03905C21.573 5.74178 21.5759 6.58137 21.4148 7.60538L21.4031 7.68012V8.33626L21.9137 8.62551C22.3034 8.82297 22.6538 9.09009 22.9474 9.41365C23.3842 9.91158 23.6666 10.5444 23.786 11.2947C23.9093 12.0664 23.8685 12.9846 23.6666 14.0241C23.4337 15.2199 23.0571 16.2614 22.5485 17.1136C22.0997 17.8771 21.4964 18.5383 20.7771 19.0549C20.1015 19.5343 19.2988 19.8983 18.3913 20.1313C17.5119 20.3603 16.5093 20.4759 15.4095 20.4759H14.701C14.1943 20.4759 13.7022 20.6583 13.3159 20.9854C12.9301 21.316 12.6742 21.7728 12.5938 22.2744L12.5404 22.5646L11.6435 28.2476L11.6028 28.4563C11.5921 28.5223 11.5736 28.5553 11.5465 28.5777C11.5201 28.5992 11.4873 28.6112 11.4533 28.6116H7.07868Z" fill="#253B80" />

                          <path d="M22.3971 7.75583C22.3699 7.92957 22.3388 8.10719 22.3039 8.28967C21.1032 14.4541 16.9955 16.5837 11.7493 16.5837H9.07816C8.43658 16.5837 7.89594 17.0496 7.79597 17.6824L6.42836 26.3559L6.04108 28.8145C6.02565 28.912 6.03154 29.0117 6.05834 29.1067C6.08515 29.2018 6.13222 29.2899 6.19634 29.365C6.26045 29.44 6.34007 29.5003 6.42972 29.5417C6.51937 29.5831 6.61693 29.6045 6.71566 29.6046H11.4533C12.0143 29.6046 12.4909 29.1969 12.5792 28.6437L12.6258 28.4029L13.5178 22.7423L13.5751 22.4317C13.6624 21.8765 14.14 21.4688 14.701 21.4688H15.4095C19.9996 21.4688 23.5929 19.6052 24.6431 14.2124C25.0818 11.9596 24.8547 10.0785 23.6938 8.75557C23.3259 8.34632 22.8865 8.00754 22.3971 7.75583Z" fill="#179BD7" />

                          <path d="M21.1411 7.25499C20.7577 7.14408 20.3677 7.05753 19.9734 6.99583C19.1943 6.8761 18.4069 6.81865 17.6187 6.82403H10.4827C10.2111 6.82382 9.94839 6.92077 9.74207 7.09737C9.53575 7.27396 9.39941 7.51854 9.3577 7.78689L7.83964 17.4019L7.79597 17.6824C7.84326 17.3763 7.99854 17.0973 8.23372 16.8957C8.4689 16.6942 8.76844 16.5835 9.07816 16.5837H11.7493C16.9955 16.5837 21.1032 14.4541 22.3039 8.28967C22.3388 8.10719 22.3699 7.92957 22.3971 7.75583C22.0802 7.58968 21.75 7.4504 21.4099 7.33943C21.3208 7.30985 21.2311 7.2817 21.1411 7.25499Z" fill="#222D65" />

                          <path d="M9.3577 7.78689C9.39941 7.51854 9.53575 7.27396 9.74207 7.09737C9.94839 6.92077 10.2111 6.82382 10.4827 6.82403H17.6187C18.4641 6.82403 19.2532 6.87936 19.9734 6.99583C20.4608 7.07242 20.9404 7.18795 21.4099 7.33943C21.7642 7.45688 22.0933 7.59567 22.3971 7.75583C22.7542 5.47777 22.395 3.92672 21.1633 2.52223C19.8054 0.976022 17.3546 0.314056 14.2185 0.314056H5.11405C4.47343 0.314056 3.92697 0.779956 3.82797 1.41377L0.0357416 25.4513C0.0180781 25.5629 0.0247985 25.677 0.0554405 25.7857C0.0860826 25.8945 0.139919 25.9953 0.213247 26.0813C0.286574 26.1672 0.377653 26.2363 0.480217 26.2837C0.582782 26.3311 0.694398 26.3557 0.807388 26.3559L6.42836 26.3559L7.83964 17.4019L9.3577 7.78689Z" fill="#253B80" />

                        </svg>

                        <span className="rfrdb">PayPal</span>

                      </button>

                    </div>

                  </div>

                  {/* End Order Summary Card */}

                </div>

              </div>

              {/* End Col */}

            </div>

            {/* End Grid */}

          </div>

          {/* End Shopping Bag */}

          {/* You May Also Like This */}

          <div className="m0lrh u3wpp w-full max-w-[85rem] cti9j gwqpr c4mnv mx-auto">

            {/* Header */}

            <div className="a3olr">

              <h2 className="at2zb taweu c4t4j">You may also like</h2>

            </div>

            {/* End Header */}

            {/* Slider */}

            <div className="relative init" data-hs-carousel='{"loadingClasses": "opacity-0","slidesQty": {"xs": 2,"md": 3,"xl": 4},"hasSnapSpacers": false,"isSnap": true}'>

              <div className="overflow-x-hidden">

                <div className="-mx-1 h9xaz">

                  <div className="hs-carousel w-full flex ml193 gfxdj tsmxq gbfml overflow-x-auto [&::-webkit-scrollbar-track]:mx-1 md:[&::-webkit-scrollbar-track]:mx-2.5 [&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar-thumb]:rounded-none [&::-webkit-scrollbar-track]:bg-scrollbar-track [&::-webkit-scrollbar-thumb]:bg-scrollbar-thumb">

                    <div className="hs-carousel-body flex flex-nowrap w47j1 wccsv">

                      <div className="hs-carousel-slide suzkf lw3pa obsaw active">

                        {/* Card */}

                        <div className="group relative">

                          <div className="relative">

                            <a className="block ictpa focus:outline-hidden" href="/product-detail">

                              <img alt="Product Image" className="ictpa" src="./public/images/photo-1699593022913-7068606059c8" />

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

                            <span className="block yymkp k80uv c4t4j">Nike SB Zoom Blazer Mid Electric</span>

                            <p className="vbvcb yymkp f1ztf">Men's Shoes</p>

                            <p className="liwkv at2zb yymkp c4t4j">$150</p>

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

                              <span className="duiq5 m859b c4t4j">(2)</span>

                            </div>

                            {/* End Review */}

                          </div>

                        </div>

                        {/* End Card */}

                      </div>

                      <div className="hs-carousel-slide suzkf lw3pa obsaw active">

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

                      </div>

                      <div className="hs-carousel-slide suzkf lw3pa obsaw active">

                        {/* Card */}

                        <div className="group relative">

                          <div className="relative">

                            <a className="block ictpa focus:outline-hidden" href="/product-detail">

                              <img alt="Product Image" className="ictpa" src="./public/images/photo-1603218167744-4b6371f208c2" />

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

                            <span className="block yymkp k80uv c4t4j">Mahabis Max Solo</span>

                            <p className="vbvcb yymkp f1ztf">Men's Shoes</p>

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

                              <span className="duiq5 m859b c4t4j">(6)</span>

                            </div>

                            {/* End Review */}

                          </div>

                        </div>

                        {/* End Card */}

                      </div>

                      <div className="hs-carousel-slide suzkf lw3pa obsaw active">

                        {/* Card */}

                        <div className="group relative">

                          <div className="relative">

                            <a className="block ictpa focus:outline-hidden" href="/product-detail">

                              <img alt="Product Image" className="ictpa" src="./public/images/photo-1706550631034-8ef8fc9abfbd" />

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

                            <span className="block yymkp k80uv c4t4j">Nike Air Dunk Low SE</span>

                            <p className="vbvcb yymkp f1ztf">Men's Shoes</p>

                            <p className="liwkv at2zb yymkp c4t4j">$40</p>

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

                      </div>

                      <div className="hs-carousel-slide suzkf lw3pa obsaw">

                        {/* Card */}

                        <div className="group relative">

                          <div className="relative">

                            <a className="block ictpa focus:outline-hidden" href="/product-detail">

                              <img alt="Product Image" className="ictpa" src="./public/images/photo-1506629082955-511b1aa562c8" />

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

                            <span className="block yymkp k80uv c4t4j">Nike Air Jordan 1 Mid SE</span>

                            <p className="vbvcb yymkp f1ztf">Men's Shoes</p>

                            <p className="liwkv yymkp">

                              <span className="yymkp f1ztf"><s>$80</s></span>

                              <span className="yymkp gwcbr">$65</span>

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

                      </div>

                      <div className="hs-carousel-slide suzkf lw3pa obsaw">

                        {/* Card */}

                        <div className="group relative">

                          <div className="relative">

                            <a className="block ictpa focus:outline-hidden" href="/product-detail">

                              <img alt="Product Image" className="ictpa" src="./public/images/photo-1606890542241-b848582fe5cd" />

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

                            <span className="block yymkp k80uv c4t4j">Nike Air Jordan 1 Mid SE</span>

                            <p className="vbvcb yymkp f1ztf">Men's Shoes</p>

                            <p className="liwkv yymkp">

                              <span className="yymkp f1ztf"><s>$160</s></span>

                              <span className="yymkp gwcbr">$140</span>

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

                      </div>

                    </div>

                  </div>

                </div>

              </div>

              {/* Nav */}

              <button className="hs-carousel-prev hs-carousel-disabled:opacity-50 hs-carousel-disabled:cursor-default absolute ue5ra w4rrl nnhrf inline-flex lp3ls items-center oh9ou s6i1l mak94 x3ljb k0ser nj29a cirj5 dduyg -translate-y-1/2 focus:outline-hidden disabled" disabled type="button">

                <span aria-hidden="true" className="rdfzh">

                  <svg className="y6rh0 optiv" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                    <path d="m15 18-6-6 6-6" />

                  </svg>

                </span>

                <span className="rfrdb">Previous</span>

              </button>

              <button className="hs-carousel-next hs-carousel-disabled:opacity-50 hs-carousel-disabled:cursor-default absolute ue5ra u7uug nnhrf inline-flex lp3ls items-center oh9ou s6i1l mak94 x3ljb k0ser nj29a cirj5 dduyg -translate-y-1/2 focus:outline-hidden" type="button">

                <span className="rfrdb">Next</span>

                <span aria-hidden="true" className="rdfzh">

                  <svg className="y6rh0 optiv" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                    <path d="m9 18 6-6-6-6" />

                  </svg>

                </span>

              </button>

              {/* End Nav */}

            </div>

            {/* End Slider */}

          </div>

          {/* End You May Also Like This */}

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

                  <a className="block k85d4 zqj33 edpyz bnjlx focus:outline-hidden d298d" href="/cart#">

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

                            <p className="yymkp f1ztf">Men's<span className="at2zb c4t4j">Nike Shoes</span></p>

                          </div>

                          <p className="m859b f1ztf">300</p>

                        </div>

                      </div>

                    </div>

                  </a>

                  {/* End List Item */}

                  {/* List Item */}

                  <a className="block k85d4 zqj33 edpyz bnjlx focus:outline-hidden d298d" href="/cart#">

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

                            <p className="yymkp f1ztf">Women's<span className="at2zb c4t4j">Nike Shoes</span></p>

                          </div>

                          <p className="m859b f1ztf">253</p>

                        </div>

                      </div>

                    </div>

                  </a>

                  {/* End List Item */}

                  {/* List Item */}

                  <a className="block k85d4 zqj33 edpyz bnjlx focus:outline-hidden d298d" href="/cart#">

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

                            <p className="yymkp f1ztf"><span className="at2zb c4t4j">Nike Shoes</span></p>

                          </div>

                          <p className="m859b f1ztf">61</p>

                        </div>

                      </div>

                    </div>

                  </a>

                  {/* End List Item */}

                  {/* List Item */}

                  <a className="block k85d4 zqj33 edpyz bnjlx focus:outline-hidden d298d" href="/cart#">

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

                            <p className="yymkp f1ztf">Soccer<span className="at2zb c4t4j">Nike Shoes</span></p>

                          </div>

                          <p className="m859b f1ztf">3</p>

                        </div>

                      </div>

                    </div>

                  </a>

                  {/* End List Item */}

                  {/* List Item */}

                  <a className="block k85d4 zqj33 edpyz bnjlx focus:outline-hidden d298d" href="/cart#">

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

                            <p className="yymkp f1ztf">Running<span className="at2zb c4t4j">Nike Shoes</span></p>

                          </div>

                          <p className="m859b f1ztf">84</p>

                        </div>

                      </div>

                    </div>

                  </a>

                  {/* End List Item */}

                  {/* List Item */}

                  <a className="block k85d4 zqj33 edpyz bnjlx focus:outline-hidden d298d" href="/cart#">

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

                            <p className="yymkp f1ztf">Golf<span className="at2zb c4t4j">Nike Shoes</span></p>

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

                            <img alt="Product Image" className="y6rh0 ictpa" src="./public/images/photo-1699595749116-33a4a869503c(2)" />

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

                          <!-- End Card -->

                        </div>

                        <div className="hs-carousel-slide active">

                          {/* Card */}

                          <a className="group block relative nm4j1 ictpa focus:outline-hidden" href="/product-detail">

                            <img alt="Product Image" className="y6rh0 ictpa" src="./public/images/photo-1699593022913-7068606059c8(1)" />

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

                  <img alt="Product Image" className="y6rh0 cr96u aruvj fy2yn edpyz" src="./public/images/photo-1699595749116-33a4a869503c(3)" />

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

                  <img alt="Product Image" className="y6rh0 cr96u aruvj fy2yn edpyz" src="./public/images/photo-1603218183500-7e1d62c3c679(1)" />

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



        {/* Product Detail Modal */}

        <div aria-labelledby="hs-pro-shchpdm-label" className="hs-overlay hidden e9n2b fixed bq7k1 i1rbz jh822 overflow-x-hidden overflow-y-auto [--close-when-click-inside:true] rlfos" id="hs-pro-shchpdm" role="dialog" tabIndex={-1}>

          <div className="hs-overlay-open:mt-7 hs-overlay-open:opacity-100 hs-overlay-open:duration-500 w6z91 opacity-0 gj74m bfnp5 k7v9y yoyse sm:w-full ru4cv sm:mx-auto h-[calc(100%-56px)] min-h-[calc(100%-56px)] flex items-center">

            <div className="relative w-full q1z22 flex flex-col wzndj mak94 xz9o5 ictpa pointer-events-auto p6d5j">

              {/* Close Button */}

              <div className="absolute qsemm f1oya nnhrf">

                <button aria-expanded="false" aria-label="Close" className="uev8b y6rh0 flex lp3ls items-center my9gz nj29a mak94 ijai8 nck10 c4t4j b72le disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden h6ry8" data-hs-overlay="#hs-pro-shchpdm" type="button">

                  <span className="rfrdb">Close</span>

                  <svg className="y6rh0 x215h" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                    <path d="M18 6 6 18" />

                    <path d="m6 6 12 12" />

                  </svg>

                </button>

              </div>

              {/* Body */}

              <div className="tex4h da7vf gq8d9">

                {/* Image Preview */}

                <div className="hidden lg:block relative">

                  <img alt="Product Image" className="y6rh0 absolute inset-0 e9n2b fy2yn tn10u hvajf bss2c u2gae" src="./public/images/photo-1699593022913-7068606059c8(2)" />

                </div>

                {/* End Image Preview */}

                {/* Content */}

                <div className="xxt8a d4o9i cwnp6">

                  <div className="flex flex-col g86xu q3gap zp2t5">

                    <div className="cti9j gwqpr c4mnv flex items-center h7z6o">

                      <div className="lg:hidden y6rh0 cpkmi">

                        <img alt="Product Image" className="y6rh0 e9n2b fy2yn tn10u ictpa" src="./public/images/photo-1699593022913-7068606059c8(2)" />

                      </div>

                      <div className="t6ue9">

                        <p className="yymkp f1ztf">Men's shoes</p>

                        <h4 className="at2zb dxw73 c4t4j" id="hs-pro-shchpdm-label">Nike Alphafly 3 Electric</h4>

                      </div>

                      <div className="qk13w">

                        <p className="f1ztf yymkp"><s>$220</s></p>

                        <p className="at2zb yymkp gwcbr">$190</p>

                      </div>

                    </div>

                    <div className="d0a6n d6bui cti9j gwqpr c4mnv space-y-7 ihunb nshr3 overflow-y-auto [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:rounded-none [&::-webkit-scrollbar-track]:bg-scrollbar-track [&::-webkit-scrollbar-thumb]:bg-scrollbar-thumb">

                      <div>

                        <h5 className="wgwtz at2zb yymkp c4t4j">Colors</h5>

                        {/* Checkbox Grid */}

                        <div className="flex flex-wrap nnsxi">

                          {/* Checkbox */}

                          <label className="uev8b ja43l nj29a flex flex-col lp3ls items-center rm4xc bax7d bo7jm pfp05 tnfy3 wtype cursor-pointer" htmlFor="hs-pro-shprmich1">

                            <input checked className="hidden" id="hs-pro-shprmich1" name="hs-pro-shprmich" type="radio" value="@@title" />

                            <img alt="Product Image" className="y6rh0 uev8b ja43l fy2yn nj29a" src="./public/images/photo-1699593022913-7068606059c8(3)" />

                          </label>

                          {/* End Checkbox */}

                          {/* Checkbox */}

                          <label className="uev8b ja43l nj29a flex flex-col lp3ls items-center rm4xc bax7d bo7jm pfp05 tnfy3 wtype cursor-pointer" htmlFor="hs-pro-shprmich2">

                            <input className="hidden" id="hs-pro-shprmich2" name="hs-pro-shprmich" type="radio" value="@@title" />

                            <img alt="Product Image" className="y6rh0 uev8b ja43l fy2yn nj29a" src="./public/images/photo-1704949834515-e9d11a0ceb9a" />

                          </label>

                          {/* End Checkbox */}

                          {/* Checkbox */}

                          <label className="uev8b ja43l nj29a flex flex-col lp3ls items-center rm4xc bax7d bo7jm pfp05 tnfy3 wtype cursor-pointer" htmlFor="hs-pro-shprmich3">

                            <input className="hidden" id="hs-pro-shprmich3" name="hs-pro-shprmich" type="radio" value="@@title" />

                            <img alt="Product Image" className="y6rh0 uev8b ja43l fy2yn nj29a" src="./public/images/photo-1699198489130-2e02f3726612" />

                          </label>

                          {/* End Checkbox */}

                          {/* Checkbox */}

                          <label className="uev8b ja43l nj29a flex flex-col lp3ls items-center rm4xc bax7d bo7jm pfp05 tnfy3 wtype cursor-pointer" htmlFor="hs-pro-shprmich4">

                            <input className="hidden" id="hs-pro-shprmich4" name="hs-pro-shprmich" type="radio" value="@@title" />

                            <img alt="Product Image" className="y6rh0 uev8b ja43l fy2yn nj29a" src="./public/images/photo-1695686331766-16a2c3c2c382" />

                          </label>

                          {/* End Checkbox */}

                          {/* Checkbox */}

                          <label className="uev8b ja43l nj29a flex flex-col lp3ls items-center rm4xc bax7d bo7jm pfp05 tnfy3 wtype cursor-pointer" htmlFor="hs-pro-shprmich5">

                            <input className="hidden" id="hs-pro-shprmich5" name="hs-pro-shprmich" type="radio" value="@@title" />

                            <img alt="Product Image" className="y6rh0 uev8b ja43l fy2yn nj29a" src="./public/images/photo-1695748966450-3abe5c25b481" />

                          </label>

                          {/* End Checkbox */}

                          {/* Checkbox */}

                          <label className="uev8b ja43l nj29a flex flex-col lp3ls items-center rm4xc bax7d bo7jm pfp05 tnfy3 wtype cursor-pointer" htmlFor="hs-pro-shprmich6">

                            <input className="hidden" id="hs-pro-shprmich6" name="hs-pro-shprmich" type="radio" value="@@title" />

                            <img alt="Product Image" className="y6rh0 uev8b ja43l fy2yn nj29a" src="./public/images/photo-1700853012811-ce0a42d2b6d3(1)" />

                          </label>

                          {/* End Checkbox */}

                        </div>

                        {/* End Checkbox Grid */}

                      </div>

                      <div>

                        <h5 className="wgwtz at2zb yymkp c4t4j">Select size</h5>

                        {/* Grid */}

                        <div className="tex4h nt9ka oskez">

                          {/* Checkbox */}

                          <label className="n0kov group relative flex lp3ls items-center h7z6o rm4xc m859b mak94 x3ljb k0ser cursor-pointer edpyz h8ubl bax7d vo967 wtype has-disabled:pointer-events-none has-disabled:opacity-70 has-disabled:text-line-2 has-disabled:after:absolute has-disabled:after:inset-0 has-disabled:after:bg-[linear-gradient(to_right_bottom,transparent_calc(50%-1px),var(--color-line-2)_calc(50%-1px),var(--color-line-2)_50%,transparent_50%)]" htmlFor="hs-pro-shchms-us-6and5">

                            <input className="hidden" id="hs-pro-shchms-us-6and5" name="hs-pro-shchms" type="radio" />

                            <span className="block">6.5</span>

                          </label>

                          {/* End Checkbox */}

                          {/* Checkbox */}

                          <label className="n0kov group relative flex lp3ls items-center h7z6o rm4xc m859b mak94 x3ljb k0ser cursor-pointer edpyz h8ubl bax7d vo967 wtype has-disabled:pointer-events-none has-disabled:opacity-70 has-disabled:text-line-2 has-disabled:after:absolute has-disabled:after:inset-0 has-disabled:after:bg-[linear-gradient(to_right_bottom,transparent_calc(50%-1px),var(--color-line-2)_calc(50%-1px),var(--color-line-2)_50%,transparent_50%)]" htmlFor="hs-pro-shchms-us-7">

                            <input className="hidden" id="hs-pro-shchms-us-7" name="hs-pro-shchms" type="radio" />

                            <span className="block">7</span>

                          </label>

                          {/* End Checkbox */}

                          {/* Checkbox */}

                          <label className="n0kov group relative flex lp3ls items-center h7z6o rm4xc m859b mak94 x3ljb k0ser cursor-pointer edpyz h8ubl bax7d vo967 wtype has-disabled:pointer-events-none has-disabled:opacity-70 has-disabled:text-line-2 has-disabled:after:absolute has-disabled:after:inset-0 has-disabled:after:bg-[linear-gradient(to_right_bottom,transparent_calc(50%-1px),var(--color-line-2)_calc(50%-1px),var(--color-line-2)_50%,transparent_50%)]" htmlFor="hs-pro-shchms-us-7and5">

                            <input className="hidden" disabled id="hs-pro-shchms-us-7and5" name="hs-pro-shchms" type="radio" />

                            <span className="block">7.5</span>

                          </label>

                          {/* End Checkbox */}

                          {/* Checkbox */}

                          <label className="n0kov group relative flex lp3ls items-center h7z6o rm4xc m859b mak94 x3ljb k0ser cursor-pointer edpyz h8ubl bax7d vo967 wtype has-disabled:pointer-events-none has-disabled:opacity-70 has-disabled:text-line-2 has-disabled:after:absolute has-disabled:after:inset-0 has-disabled:after:bg-[linear-gradient(to_right_bottom,transparent_calc(50%-1px),var(--color-line-2)_calc(50%-1px),var(--color-line-2)_50%,transparent_50%)]" htmlFor="hs-pro-shchms-us-8">

                            <input className="hidden" id="hs-pro-shchms-us-8" name="hs-pro-shchms" type="radio" />

                            <span className="block">8</span>

                          </label>

                          {/* End Checkbox */}

                          {/* Checkbox */}

                          <label className="n0kov group relative flex lp3ls items-center h7z6o rm4xc m859b mak94 x3ljb k0ser cursor-pointer edpyz h8ubl bax7d vo967 wtype has-disabled:pointer-events-none has-disabled:opacity-70 has-disabled:text-line-2 has-disabled:after:absolute has-disabled:after:inset-0 has-disabled:after:bg-[linear-gradient(to_right_bottom,transparent_calc(50%-1px),var(--color-line-2)_calc(50%-1px),var(--color-line-2)_50%,transparent_50%)]" htmlFor="hs-pro-shchms-us-8and5">

                            <input className="hidden" disabled id="hs-pro-shchms-us-8and5" name="hs-pro-shchms" type="radio" />

                            <span className="block">8.5</span>

                          </label>

                          {/* End Checkbox */}

                          {/* Checkbox */}

                          <label className="n0kov group relative flex lp3ls items-center h7z6o rm4xc m859b mak94 x3ljb k0ser cursor-pointer edpyz h8ubl bax7d vo967 wtype has-disabled:pointer-events-none has-disabled:opacity-70 has-disabled:text-line-2 has-disabled:after:absolute has-disabled:after:inset-0 has-disabled:after:bg-[linear-gradient(to_right_bottom,transparent_calc(50%-1px),var(--color-line-2)_calc(50%-1px),var(--color-line-2)_50%,transparent_50%)]" htmlFor="hs-pro-shchms-us-9">

                            <input className="hidden" disabled id="hs-pro-shchms-us-9" name="hs-pro-shchms" type="radio" />

                            <span className="block">9</span>

                          </label>

                          {/* End Checkbox */}

                          {/* Checkbox */}

                          <label className="n0kov group relative flex lp3ls items-center h7z6o rm4xc m859b mak94 x3ljb k0ser cursor-pointer edpyz h8ubl bax7d vo967 wtype has-disabled:pointer-events-none has-disabled:opacity-70 has-disabled:text-line-2 has-disabled:after:absolute has-disabled:after:inset-0 has-disabled:after:bg-[linear-gradient(to_right_bottom,transparent_calc(50%-1px),var(--color-line-2)_calc(50%-1px),var(--color-line-2)_50%,transparent_50%)]" htmlFor="hs-pro-shchms-us-9and5">

                            <input className="hidden" id="hs-pro-shchms-us-9and5" name="hs-pro-shchms" type="radio" />

                            <span className="block">9.5</span>

                          </label>

                          {/* End Checkbox */}

                          {/* Checkbox */}

                          <label className="n0kov group relative flex lp3ls items-center h7z6o rm4xc m859b mak94 x3ljb k0ser cursor-pointer edpyz h8ubl bax7d vo967 wtype has-disabled:pointer-events-none has-disabled:opacity-70 has-disabled:text-line-2 has-disabled:after:absolute has-disabled:after:inset-0 has-disabled:after:bg-[linear-gradient(to_right_bottom,transparent_calc(50%-1px),var(--color-line-2)_calc(50%-1px),var(--color-line-2)_50%,transparent_50%)]" htmlFor="hs-pro-shchms-us-10">

                            <input className="hidden" disabled id="hs-pro-shchms-us-10" name="hs-pro-shchms" type="radio" />

                            <span className="block">10</span>

                          </label>

                          {/* End Checkbox */}

                          {/* Checkbox */}

                          <label className="n0kov group relative flex lp3ls items-center h7z6o rm4xc m859b mak94 x3ljb k0ser cursor-pointer edpyz h8ubl bax7d vo967 wtype has-disabled:pointer-events-none has-disabled:opacity-70 has-disabled:text-line-2 has-disabled:after:absolute has-disabled:after:inset-0 has-disabled:after:bg-[linear-gradient(to_right_bottom,transparent_calc(50%-1px),var(--color-line-2)_calc(50%-1px),var(--color-line-2)_50%,transparent_50%)]" htmlFor="hs-pro-shchms-us-10and5">

                            <input className="hidden" id="hs-pro-shchms-us-10and5" name="hs-pro-shchms" type="radio" />

                            <span className="block">10.5</span>

                          </label>

                          {/* End Checkbox */}

                          {/* Checkbox */}

                          <label className="n0kov group relative flex lp3ls items-center h7z6o rm4xc m859b mak94 x3ljb k0ser cursor-pointer edpyz h8ubl bax7d vo967 wtype has-disabled:pointer-events-none has-disabled:opacity-70 has-disabled:text-line-2 has-disabled:after:absolute has-disabled:after:inset-0 has-disabled:after:bg-[linear-gradient(to_right_bottom,transparent_calc(50%-1px),var(--color-line-2)_calc(50%-1px),var(--color-line-2)_50%,transparent_50%)]" htmlFor="hs-pro-shchms-us-11">

                            <input className="hidden" disabled id="hs-pro-shchms-us-11" name="hs-pro-shchms" type="radio" />

                            <span className="block">11</span>

                          </label>

                          {/* End Checkbox */}

                          {/* Checkbox */}

                          <label className="n0kov group relative flex lp3ls items-center h7z6o rm4xc m859b mak94 x3ljb k0ser cursor-pointer edpyz h8ubl bax7d vo967 wtype has-disabled:pointer-events-none has-disabled:opacity-70 has-disabled:text-line-2 has-disabled:after:absolute has-disabled:after:inset-0 has-disabled:after:bg-[linear-gradient(to_right_bottom,transparent_calc(50%-1px),var(--color-line-2)_calc(50%-1px),var(--color-line-2)_50%,transparent_50%)]" htmlFor="hs-pro-shchms-us-11and5">

                            <input className="hidden" id="hs-pro-shchms-us-11and5" name="hs-pro-shchms" type="radio" />

                            <span className="block">11.5</span>

                          </label>

                          {/* End Checkbox */}

                          {/* Checkbox */}

                          <label className="n0kov group relative flex lp3ls items-center h7z6o rm4xc m859b mak94 x3ljb k0ser cursor-pointer edpyz h8ubl bax7d vo967 wtype has-disabled:pointer-events-none has-disabled:opacity-70 has-disabled:text-line-2 has-disabled:after:absolute has-disabled:after:inset-0 has-disabled:after:bg-[linear-gradient(to_right_bottom,transparent_calc(50%-1px),var(--color-line-2)_calc(50%-1px),var(--color-line-2)_50%,transparent_50%)]" htmlFor="hs-pro-shchms-us-12">

                            <input className="hidden" id="hs-pro-shchms-us-12" name="hs-pro-shchms" type="radio" />

                            <span className="block">12</span>

                          </label>

                          {/* End Checkbox */}

                        </div>

                        {/* End Grid */}

                        <p className="vbvcb inline-flex items-center jdzig yymkp vd4s8">

                          <svg className="y6rh0 xqxx6" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">

                            <circle cx="12" cy="12" r="10" />

                            <polyline points="12 6 12 12 16 14" />

                          </svg>

                          Low in stock

                        </p>

                      </div>

                    </div>

                    <div className="cti9j gwqpr c4mnv">

                      <button aria-expanded="false" className="dvh79 cti9j w-full inline-flex lp3ls items-center my9gz yymkp at2zb edpyz z0w76 mak94 dzdw5 cncwr wqd6j disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden cw5w5" data-hs-overlay="#hs-pro-shchpdm" type="button">

                        Update

                      </button>

                    </div>

                  </div>

                </div>

                {/* End Content */}

              </div>

              {/* End Body */}

            </div>

          </div>

        </div>

        {/* End Product Detail Modal */}

    );
  };
}

};



export default Cart;


