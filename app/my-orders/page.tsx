"use client";

// **MyOrders**.tsx

import React, { useEffect } from "react";

import "/public/css/obfuscated.min.css";

import "/public/css/apexcharts.css";

import "/public/css/MyOrders.css";



const MyOrders: React.FC = () => {

  useEffect(() => {

    // External JS injection

    const scriptHSUnavailable = document.createElement("script");

    scriptHSUnavailable.src = "/public/js/hs-unavailable-color-themes.js";

    scriptHSUnavailable.async = true;



    const scriptFloatingUI = document.createElement("script");

    scriptFloatingUI.src = "/public/js/floating-ui.core.umd.min.js";

    scriptFloatingUI.async = true;



    const scriptFloatingUIDOM = document.createElement("script");

    scriptFloatingUIDOM.src = "/public/js/floating-ui.dom.umd.min.js";

    scriptFloatingUIDOM.async = true;



    const scriptIndex = document.createElement("script");

    scriptIndex.src = "/public/js/index.js";

    scriptIndex.async = true;



    const scriptClipboard = document.createElement("script");

    scriptClipboard.src = "/public/js/clipboard.min.js";

    scriptClipboard.async = true;



    const scriptClipboardHelper = document.createElement("script");

    scriptClipboardHelper.src = "/public/js/hs-copy-clipboard-helper.js";

    scriptClipboardHelper.async = true;



    const scriptApp = document.createElement("script");

    scriptApp.src = "/public/js/app.js";

    scriptApp.async = true;



    // Inline JS injection

    const inlineScript1 = document.createElement("script");

    inlineScript1.textContent = `

      function generateVariables(theme = "dashboard", brand = "blue") {

        const styleId = "#hs-brand-variables";

        let style = null;



        if (!document.querySelector(styleId)) {

          const head = document.querySelector("head");

          style = document.createElement("style");

          style.id = "hs-brand-variables";



          head.append(style);

        } else {

          style = document.querySelector(styleId);

        }



        style.textContent = `

          :root[data-theme="theme-\${theme}"],

          [data-theme="theme-\${theme}"] {

            --primary-50:       var(--color-\${brand}-50);

            --primary-100:      var(--color-\${brand}-100);

            --primary-200:      var(--color-\${brand}-200);

            --primary-300:      var(--color-\${brand}-300);

            --primary-400:      var(--color-\${brand}-400);

            --primary-500:      var(--color-\${brand}-500);

            --primary-600:      var(--color-\${brand}-600);

            --primary-700:      var(--color-\${brand}-700);

            --primary-800:      var(--color-\${brand}-800);

            --primary-900:      var(--color-\${brand}-900);

            --primary-950:      var(--color-\${brand}-950);

          }

        `;

      }



      (function () {

        const unavailableColorThemes = window.HS_UNAVAILABLE_COLOR_THEMES;

        const pathname = window.location.pathname;

        let reducedThemes = [];

        let defaultTheme = "default";

        let defaultBrand = "blue";

        let defaultFont = "sans";



        const themesDefaults = {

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



        for (const [key_i, value_i] of Object.entries(unavailableColorThemes)) {

          const { theme, excludes } = value_i;



          if (pathname.includes(key_i)) {

            defaultTheme = theme;



            if (Array.isArray(excludes)) {

              reducedThemes = excludes;

              break;

            } else {

              const result = [];



              if (excludes['*']) result.push(...excludes['*']);



              for (const [key_j, value_j] of Object.entries(excludes)) {

                if (key_j !== '*' && pathname.includes(key_j)) result.push(...value_j);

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



            html.setAttribute('data-theme', `theme-\${currentTheme}`);

            html.setAttribute('data-brand', currentBrand);



            generateVariables(currentTheme, currentBrand)

          })();



          (function () {

            const currentFont = font ?? defaultFont;



            html.setAttribute('data-font', currentFont);

          })();

        }

      })();

    `;



    const inlineScript2 = document.createElement("script");

    inlineScript2.textContent = `

      (function () {

        const html = document.querySelector('html');

        const isLightOrAuto = localStorage.getItem('hs_theme') === 'light' || (localStorage.getItem('hs_theme') === 'auto' && !window.matchMedia('(prefers-color-scheme: dark)').matches);

        const isDarkOrAuto = localStorage.getItem('hs_theme') === 'dark' || (localStorage.getItem('hs_theme') === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches);



        if (isLightOrAuto && html.classList.contains('dark')) html.classList.remove('dark');

        else if (isDarkOrAuto && html.classList.contains('light')) html.classList.remove('light');

        else if (isDarkOrAuto && !html.classList.contains('dark')) html.classList.add('dark');

        else if (isLightOrAuto && !html.classList.contains('light')) html.classList.add('light');

      })();

    `;



    const inlineScript3 = document.createElement("script");

    inlineScript3.textContent = `

      window.defaultVariables = {"baseUrl":"https:\/\/preline.co\/pro"};

    `;



    const inlineScript4 = document.createElement("script");

    inlineScript4.src = "https://www.googletagmanager.com/gtag/js?id=G-B73TDMXKF5";

    inlineScript4.async = true;



    const inlineScript5 = document.createElement("script");

    inlineScript5.textContent = `

      window.dataLayer = window.dataLayer || [];

      function gtag() {

        dataLayer.push(arguments);

      }

      gtag('js', new Date());

      gtag('config', 'G-B73TDMXKF5');

    `;



    const inlineScript6 = document.createElement("script");

    inlineScript6.textContent = `

      (function () {

        const unavailableColorThemes = window.HS_UNAVAILABLE_COLOR_THEMES;



        const pathname = window.location.pathname;

        let reducedThemes = [];

        let defaultTheme = "default";

        const themesDefaults = {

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

        let defaultBrand = "blue";

        let defaultFont = "sans";



        let currentTheme = defaultTheme;

        let currentBrand = defaultBrand;

        let currentFont = defaultFont;



        for (const [key_i, value_i] of Object.entries(unavailableColorThemes)) {

          const { theme, excludes } = value_i;



          if (pathname.includes(key_i)) {

            defaultTheme = theme;



            if (Array.isArray(excludes)) {

              reducedThemes = excludes;

              break;

            } else {

              const result = [];



              if (excludes['*']) result.push(...excludes['*']);



              for (const [key_j, value_j] of Object.entries(excludes)) {

                if (key_j !== '*' && pathname.includes(key_j)) result.push(...value_j);

              }



              reducedThemes = result;

              break;

            }

          }

        }



        document.addEventListener('DOMContentLoaded', () => {

          (function () {

            const globalColorThemeSwitchers = document.querySelectorAll('[data-hs-global-color-theme] input[type="radio"]');



            if (!globalColorThemeSwitchers.length) return;



            const colorTheme = localStorage.getItem('hs-clipboard-theme');

            if (!colorTheme) localStorage.setItem("hs-clipboard-theme", defaultTheme);

            let predefinedColorTheme = null;



            globalColorThemeSwitchers.forEach((el) => {

              if (el.value === colorTheme && !reducedThemes.includes(el.value)) predefinedColorTheme = el;



              if (reducedThemes.includes(el.value)) {

                el.disabled = true;

                el.closest('.group').classList.add('my57n', 'rlfos');

              }



              el.addEventListener('change', (evt) => {

                const html = document.querySelector('html');

                const value = evt.target.value;



                localStorage.setItem('hs-clipboard-theme', value);

                html.setAttribute('data-theme', `theme-\${value}`);



                window.dispatchEvent(new CustomEvent('on-hs-color-theme-change', {

                  detail: {

                    target: html,

                    value: value,

                  },

                }));



                currentTheme = value;

                currentBrand = themesDefaults[currentTheme];



                generateVariables(currentTheme, currentBrand);





                const themes = Array.from(document.querySelectorAll(`[data-hs-global-color-theme] input[value="\${currentTheme}"]`));

                const brands = Array.from(document.querySelectorAll(`[data-hs-global-brand] input[value="\${currentBrand}"]`));



                themes.filter((theme) => theme !== el).forEach((theme) => {

                  theme.checked = true;

                });



                brands.forEach((brand) => {

                  brand.checked = true;

                });



                brands[0].dispatchEvent(new Event("change", { bubbles: true }));

              });

            });



            if (!predefinedColorTheme) {

              predefinedColorTheme = Array.from(globalColorThemeSwitchers).find((el) => el.value === defaultTheme);

              predefinedColorTheme.checked = true;

            } else {

              predefinedColorTheme.checked = true;

            }



            currentTheme = predefinedColorTheme.value;

          })();



          (function () {

            const globalBrandSwitchers = document.querySelectorAll('[data-hs-global-brand] input[type="radio"]');



            if (!globalBrandSwitchers.length) return;



            let globalBrand = localStorage.getItem("hs-clipboard-brand") ?? themesDefaults[currentTheme];

            localStorage.setItem("hs-clipboard-brand", globalBrand);

            let predefinedBrand = null;



            globalBrandSwitchers.forEach((el) => {

              if (el.value === globalBrand) predefinedBrand = el;



              el.addEventListener('change', (evt) => {

                const html = document.querySelector('html');

                const value = evt.target.value;



                localStorage.setItem('hs-clipboard-brand', value);

                html.setAttribute('data-brand', value);



                window.dispatchEvent(new CustomEvent('on-hs-brand-change', {

                  detail: {

                    target: html,

                    value: value,

                  },

                }));



                currentBrand = value;



                generateVariables(currentTheme, currentBrand);

              });

            });



            if (!predefinedBrand) {

              predefinedBrand = Array.from(globalBrandSwitchers).find((el) => {

                console.log(el.value, globalBrand);



                return el.value === globalBrand;

              });

              predefinedBrand.checked = true;

            } else {

              predefinedBrand.checked = true;

            }



            currentBrand = predefinedBrand.value;



            generateVariables(currentTheme, currentBrand);

          })();



          (function () {

            const globalFontSwitchers = document.querySelectorAll('[data-hs-global-font] input[type="radio"]');



            if (!globalFontSwitchers.length) return;



            let globalFont = localStorage.getItem("hs-clipboard-font") ?? defaultFont;

            localStorage.setItem("hs-clipboard-font", globalFont);

            let predefinedFont = null;



            globalFontSwitchers.forEach((el) => {

              if (el.value === globalFont) predefinedFont = el;



              el.addEventListener('change', (evt) => {

                const html = document.querySelector('html');

                const value = evt.target.value;



                localStorage.setItem('hs-clipboard-font', value);

                html.setAttribute('data-font', value);



                window.dispatchEvent(new CustomEvent('on-hs-font-change', {

                  detail: {

                    target: html,

                    value: value,

                  },

                }));



                currentFont = value;

              });

            });



            if (!predefinedFont) {

              predefinedFont = Array.from(globalFontSwitchers).find((el) => {

                console.log(el.value, globalFont);

                return el.value === globalFont;

              });

              predefinedFont.checked = true;

            } else {

              predefinedFont.checked = true;

            }



            currentFont = predefinedFont.value;

          })();

        });

      })();

    `;



    const inlineScript7 = document.createElement("script");

    inlineScript7.textContent = `

      window.addEventListener('load', () => {

        (function () {

          const { element } = HSOverlay.getInstance('#hs-pro-shnsm', true);



          element.on('open', () => {

            const carousel = HSCarousel.getInstance(`#hs-pro-shnsm [data-hs-carousel]`, true);



            if (carousel) carousel.element.recalculateWidth();

          });

        })();

      });

    `;



    document.body.appendChild(scriptHSUnavailable);

    document.body.appendChild(scriptFloatingUI);

    document.body.appendChild(scriptFloatingUIDOM);

    document.body.appendChild(scriptIndex);

    document.body.appendChild(scriptClipboard);

    document.body.appendChild(scriptClipboardHelper);

    document.body.appendChild(scriptApp);

    document.body.appendChild(inlineScript1);

    document.body.appendChild(inlineScript2);

    document.body.appendChild(inlineScript3);

    document.body.appendChild(inlineScript4);

    document.body.appendChild(inlineScript5);

    document.body.appendChild(inlineScript6);

    document.body.appendChild(inlineScript7);



    return () => {

      document.body.removeChild(scriptHSUnavailable);

      document.body.removeChild(scriptFloatingUI);

      document.body.removeChild(scriptFloatingUIDOM);

      document.body.removeChild(scriptIndex);

      document.body.removeChild(scriptClipboard);

      document.body.removeChild(scriptClipboardHelper);

      document.body.removeChild(scriptApp);

      document.body.removeChild(inlineScript1);

      document.body.removeChild(inlineScript2);

      document.body.removeChild(inlineScript3);

      document.body.removeChild(inlineScript4);

      document.body.removeChild(inlineScript5);

      document.body.removeChild(inlineScript6);

      document.body.removeChild(inlineScript7);

    };

  }, []);



  return (

    <main id="content">

      <div className="w-full max-w-[85rem] cti9j gwqpr c4mnv mx-auto">

        {/* Layout */}

        <div className="lg:flex">

          <div className="xt03d fehhg ci5uz">

            {/* Sidebar */}

            <div

              id="hs-pro-shas"

              className="hs-overlay [--auto-close:lg]

            hs-overlay-open:translate-x-0

            -translate-x-full bfnp5 d5ksw l8hgh

            bfnb1 fd6fo equ05 nm4j1 rfp52

            hidden

            fixed psxec i1rbz ec26l

            f61vo qv67n bn99v

            lg:block z55v5 adauq pgx37"

              role="dialog"

              tabIndex={-1}

              aria-label="Sidebar"

            >

              <div className="zorzx d8fir blu9m cg7gk ru3op d89lw">

                {/* Header */}

                <div className="oepgp x57ta flex g86xu items-center h7z6o">

                  <div className="t6ue9">

                    <span className="block at2zb phnfn">Account</span>

                  </div>



                  {/* Sidebar Trigger */}

                  <button

                    type="button"

                    className="lg:hidden ckw1y inline-flex lp3ls items-center my9gz nj29a mak94 ijai8 nck10 h3ns9 b72le focus:outline-hidden h6ry8 disabled:opacity-50 disabled:pointer-events-none"

                    aria-haspopup="dialog"

                    aria-expanded="false"

                    aria-controls="hs-pro-shas"

                    aria-label="Toggle navigation"

                    data-hs-overlay="#hs-pro-shas"

                  >

                    <span className="rfrdb">Close</span>

                    <svg

                      className="y6rh0 x215h"

                      xmlns="http://www.w3.org/2000/svg"

                      width="24"

                      height="24"

                      viewBox="0 0 24 24"

                      fill="none"

                      stroke="currentColor"

                      strokeWidth="2"

                      strokeLinecap="round"

                      strokeLinejoin="round"

                    >

                      <path d="M18 6 6 18"></path>

                      <path d="m6 6 12 12"></path>

                    </svg>

                  </button>

                  {/* End Sidebar Trigger */}

                </div>

                {/* End Header */}



                {/* List */}

                <ul className="flex flex-col space-y-1">

                  <li>

                    <a

                      className="w-full flex items-center qc54s abuy9 zqj33 yymkp phnfn edpyz gqesk focus:outline-hidden xc3ky "

                      href="/personal-info"

                    >

                      <svg

                        className="y6rh0 x215h"

                        xmlns="http://www.w3.org/2000/svg"

                        width="24"

                        height="24"

                        viewBox="0 0 24 24"

                        fill="none"

                        stroke="currentColor"

                        strokeWidth="2"

                        strokeLinecap="round"

                        strokeLinejoin="round"

                      >

                        <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>

                        <circle cx="12" cy="7" r="4"></circle>

                      </svg>

                      Personal Info

                    </a>

                  </li>



                  <li>

                    <a

                      className="w-full flex items-center qc54s abuy9 zqj33 yymkp phnfn edpyz gqesk focus:outline-hidden xc3ky bg-sidebar-nav-active"

                      href="/my-orders"

                    >

                      <svg

                        className="y6rh0 x215h"

                        xmlns="http://www.w3.org/2000/svg"

                        width="24"

                        height="24"

                        viewBox="0 0 24 24"

                        fill="none"

                        stroke="currentColor"

                        strokeWidth="2"

                        strokeLinecap="round"

                        strokeLinejoin="round"

                      >

                        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path>

                        <path d="M3 6h18"></path>

                        <path d="M16 10a4 4 0 0 1-8 0"></path>

                      </svg>

                      My Orders

                    </a>

                  </li>



                  <li>

                    <a

                      className="w-full flex items-center qc54s abuy9 zqj33 yymkp phnfn edpyz gqesk focus:outline-hidden xc3ky "

                      href="/order-details"

                    >

                      <svg

                        className="y6rh0 x215h"

                        xmlns="http://www.w3.org/2000/svg"

                        width="24"

                        height="24"

                        viewBox="0 0 24 24"

                        fill="none"

                        stroke="currentColor"

                        strokeWidth="2"

                        strokeLinecap="round"

                        strokeLinejoin="round"

                      >

                        <path d="M3 7V5a2 2 0 0 1 2-2h2"></path>

                        <path d="M17 3h2a2 2 0 0 1 2 2v2"></path>

                        <path d="M21 17v2a2 2 0 0 1-2 2h-2"></path>

                        <path d="M7 21H5a2 2 0 0 1-2-2v-2"></path>

                        <path d="M8 7v10"></path>

                        <path d="M12 7v10"></path>

                        <path d="M17 7v10"></path>

                      </svg>

                      Order Details

                    </a>

                  </li>



                  <li>

                    <a

                      className="w-full flex items-center qc54s abuy9 zqj33 yymkp phnfn edpyz gqesk focus:outline-hidden xc3ky "

                      href="/addresses"

                    >

                      <svg

                        className="y6rh0 x215h"

                        xmlns="http://www.w3.org/2000/svg"

                        width="24"

                        height="24"

                        viewBox="0 0 24 24"

                        fill="none"

                        stroke="currentColor"

                        strokeWidth="2"

                        strokeLinecap="round"

                        strokeLinejoin="round"

                      >

                        <path d="M15 22a1 1 0 0 1-1-1v-4a1 1 0 0 1 .445-.832l3-2a1 1 0 0 1 1.11 0l3 2A1 1 0 0 1 22 17v4a1 1 0 0 1-1 1z"></path>

                        <path d="M18 10a8 8 0 0 0-16 0c0 4.993 5.539 10.193 7.399 11.799a1 1 0 0 0 .601.2"></path>

                        <path d="M18 22v-3"></path>

                        <circle cx="10" cy="10" r="3"></circle>

                      </svg>

                      Addresses

                    </a>

                  </li>



                  <li>

                    <a

                      className="w-full flex items-center qc54s abuy9 zqj33 yymkp phnfn edpyz gqesk focus:outline-hidden xc3ky "

                      href="https://preline.co/pro/shop/payment.html"

                    >

                      <svg

                        className="y6rh0 x215h"

                        xmlns="http://www.w3.org/2000/svg"

                        width="24"

                        height="24"

                        viewBox="0 0 24 24"

                        fill="none"

                        stroke="currentColor"

                        strokeWidth="2"

                        strokeLinecap="round"

                        strokeLinejoin="round"

                      >

                        <rect width="20" height="14" x="2" y="5" rx="2"></rect>

                        <line x1="2" x2="22" y1="10" y2="10"></line>

                      </svg>

                      Payment

                    </a>

                  </li>



                  <li>

                    <a

                      className="w-full flex items-center qc54s abuy9 zqj33 yymkp phnfn edpyz gqesk focus:outline-hidden xc3ky "

                      href="https://preline.co/pro/shop/email-newsletter.html"

                    >

                      <svg

                        className="y6rh0 x215h"

                        xmlns="http://www.w3.org/2000/svg"

                        width="24"

                        height="24"

                        viewBox="0 0 24 24"

                        fill="none"

                        stroke="currentColor"

                        strokeWidth="2"

                        strokeLinecap="round"

                        strokeLinejoin="round"

                      >

                        <rect width="20" height="16" x="2" y="4" rx="2"></rect>

                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>

                      </svg>

                      Email Newsletter

                    </a>

                  </li>

                </ul>

                {/* End List */}



                <div className="wbub8 sb1ny stpxn lxb83"></div>



                {/* List */}

                <ul className="flex flex-col space-y-1">

                  <li>

                    <a

                      className="w-full flex items-center qc54s abuy9 zqj33 yymkp phnfn edpyz gqesk focus:outline-hidden xc3ky "

                      href="https://preline.co/pro/shop/gift-cards.html"

                    >

                      <svg

                        className="y6rh0 x215h"

                        xmlns="http://www.w3.org/2000/svg"

                        width="24"

                        height="24"

                        viewBox="0 0 24 24"

                        fill="none"

                        stroke="currentColor"

                        strokeWidth="2"

                        strokeLinecap="round"

                        strokeLinejoin="round"

                      >

                        <rect x="3" y="8" width="18" height="4" rx="1"></rect>

                        <path d="M12 8v13"></path>

                        <path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"></path>

                        <path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"></path>

                      </svg>

                      Gift Cards

                    </a>

                  </li>



                  <li>

                    <a

                      className="w-full flex items-center qc54s abuy9 zqj33 yymkp phnfn edpyz gqesk focus:outline-hidden xc3ky "

                      href="https://preline.co/pro/shop/returns-and-refunds.html"

                    >

                      <svg

                        className="y6rh0 x215h"

                        xmlns="http://www.w3.org/2000/svg"

                        width="24"

                        height="24"

                        viewBox="0 0 24 24"

                        fill="none"

                        stroke="currentColor"

                        strokeWidth="2"

                        strokeLinecap="round"

                        strokeLinejoin="round"

                      >

                        <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path>

                        <path d="M3 3v5h5"></path>

                      </svg>

                      Returns & Refunds

                    </a>

                  </li>

                </ul>

                {/* End List */}



                <div className="wbub8 sb1ny stpxn lxb83"></div>



                <p>

                  <button

                    type="button"

                    className="w-full flex items-center qc54s abuy9 zqj33 yymkp phnfn edpyz gqesk lfyd7 focus:muted-focus xc3ky lfp6n"

                  >

                    <svg

                      className="y6rh0 x215h"

                      xmlns="http://www.w3.org/2000/svg"

                      width="24"

                      height="24"

                      viewBox="0 0 24 24"

                      fill="none"

                      stroke="currentColor"

                      strokeWidth="2"

                      strokeLinecap="round"

                      strokeLinejoin="round"

                    >

                      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>

                      <polyline points="16 17 21 12 16 7"></polyline>

                      <line x1="21" x2="9" y1="12" y2="12"></line>

                    </svg>

                    Logout

                  </button>

                </p>

              </div>

            </div>

            {/* End Sidebar */}

          </div>



          {/* Content */}

          <div className="t6ue9 pwc5m">

            <div className="x57ta zwevt -ms-2.5 lg:hidden flex flex-wrap g86xu items-center haw2c">

              {/* Breadcrumb */}

              <ol className="lg:hidden flex items-center offh6">

                <li className="flex items-center">

                  <a

                    className="wq0f5 qn2or flex items-center jdzig yymkp y9dku c4t4j b72le h6ry8 focus:outline-hidden"

                    href="/home"

                  >

                    Home

                  </a>

                  <svg

                    className="y6rh0 bz4xx x215h  n7lpx"

                    width="16"

                    height="16"

                    viewBox="0 0 16 16"

                    fill="none"

                    xmlns="http://www.w3.org/2000/svg"

                    aria-hidden="true"

                  >

                    <path d="M6 13L10 3" stroke="currentColor" strokeLinecap="round"></path>

                  </svg>

                </li>

                <li className="flex items-center truncate">

                  <a

                    className="wq0f5 qn2or flex items-center truncate jdzig yymkp truncate y9dku c4t4j b72le h6ry8 focus:outline-hidden"

                    href="https://preline.co/pro/shop/account.html"

                  >

                    <span className="truncate">Account</span>

                  </a>

                  <svg

                    className="y6rh0 bz4xx x215h  n7lpx"

                    width="16"

                    height="16"

                    viewBox="0 0 16 16"

                    fill="none"

                    xmlns="http://www.w3.org/2000/svg"

                    aria-hidden="true"

                  >

                    <path d="M6 13L10 3" stroke="currentColor" strokeLinecap="round"></path>

                  </svg>

                </li>

                <li className="u5noc flex items-center truncate ctc9x c4t4j yymkp truncate">

                  <span className="truncate">My Orders</span>

                </li>

              </ol>

              {/* End Breadcrumb */}



              {/* Sidebar Trigger */}

              <button

                type="button"

                className="uev8b inline-flex lp3ls items-center my9gz yymkp at2zb edpyz s6i1l mak94 x3ljb k0ser cirj5 dduyg disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden usqtq"

                aria-haspopup="dialog"

                aria-expanded="false"

                aria-controls="hs-pro-shas"

                aria-label="Toggle navigation"

                data-hs-overlay="#hs-pro-shas"

              >

                <span className="rfrdb">Toggle navigation</span>

                <svg

                  className="y6rh0 x215h"

                  xmlns="http://www.w3.org/2000/svg"

                  width="24"

                  height="24"

                  viewBox="0 0 24 24"

                  fill="none"

                  stroke="currentColor"

                  strokeWidth="2"

                  strokeLinecap="round"

                  strokeLinejoin="round"

                >

                  <rect width="18" height="18" x="3" y="3" rx="2"></rect>

                  <path d="M15 3v18"></path>

                  <path d="m8 9 3 3-3 3"></path>

                </svg>

              </button>

              {/* End Sidebar Trigger */}

            </div>



            <div className="q6g76 v465t">

              {/* Title Bar */}

              <div className="flex flex-col sm:flex-wrap sm:flex-row etcpj sm:items-center g26qa">

                <div className="t6ue9">

                  <h1 className="at2zb taweu c4t4j">Order history</h1>

                </div>



                {/* Select */}

                <div className="relative inline-flex items-center">

                  <span className="ia3as yymkp">

                    <span className="at2zb yymkp c4t4j">2 orders</span>

                    <span className="f1ztf">placed in:</span>

                  </span>



                  <div className="relative">

                    <div className="hs-select relative">

                      <select

                        id="hs-pro-select-sort"

                        data-hs-select='{

                      "placeholder": "Sort",

                      "toggleTag": "<button type=\"button\" aria-expanded=\"false\"></button>",

                      "toggleClasses": "hs-select-disabled:pointer-events-none hs-select-disabled:opacity-50 relative dg39k b3k2r hybfa inline-flex y6rh0 lp3ls items-center i220p mak94 ijai8 yymkp c4t4j edpyz bnjlx focus:outline-hidden d298d before:absolute before:inset-0 before:z-1",

                      "dropdownClasses": "m8htk vbvcb i0yn8 space-y-0.5 hh3zb cr96u mbl39 mak94 bdwjq ictpa p6d5j",

                      "optionClasses": "hs-selected:bg-select-item-active flex h7z6o k85d4 o8oua text-[13px] l8tbu o6yko edpyz focus:outline-hidden rpqlg",

                      "optionTemplate": "<div class=\"flex g86xu items-center w-full \"><span data-title></span><span class=\"hidden hs-selected:block \"><svg class=\"y6rh0 xqxx6 c4t4j \" xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" viewBox=\"0 0 16 16\"><path d=\"M12.736 3.97a.733.733 0 0 1 1.047 0c.286.289.29.756.01 1.05L7.88 12.01a.733.733 0 0 1-1.065.02L3.217 8.384a.757.757 0 0 1 0-1.06.733.733 0 0 1 1.047 0l3.052 3.093 5.4-6.425a.247.247 0 0 1 .02-.022Z\"/></svg></span></div>",

                      "extraMarkup": "<div class=\"absolute ue5ra u7uug cursor-pointer -translate-y-1/2 \"><svg class=\"y6rh0 xqxx6 c4t4j \" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" strokeLinecap=\"round\" strokeLinejoin=\"round\"><path d=\"m6 9 6 6 6-6\"/></svg></div>"

                    }'

                        className="hidden"

                        style={{ display: "none" }}

                      >

                        <option value="">Choose</option>

                        <option defaultValue="2024">2024</option>

                        <option>2023</option>

                        <option>2022</option>

                      </select>

                      <button

                        type="button"

                        aria-expanded="false"

                        className="hs-select-disabled:pointer-events-none hs-select-disabled:opacity-50 relative dg39k b3k2r hybfa inline-flex y6rh0 lp3ls items-center i220p mak94 ijai8 yymkp c4t4j edpyz bnjlx focus:outline-hidden d298d before:absolute before:inset-0 before:z-1"

                      >

                        <span className="truncate">2024</span>

                      </button>

                      <div

                        data-hs-select-dropdown=""

                        className="absolute top-full hidden m8htk vbvcb i0yn8 space-y-0.5 hh3zb cr96u mbl39 mak94 bdwjq ictpa p6d5j"

                        role="listbox"

                        tabIndex={-1}

                        aria-orientation="vertical"

                      >

                        <div

                          data-value="2024"

                          data-title-value="2024"

                          tabIndex={0}

                          className="cursor-pointer selected hs-selected:bg-select-item-active flex h7z6o k85d4 o8oua text-[13px] l8tbu o6yko edpyz focus:outline-hidden rpqlg"

                          data-id="0"

                        >

                          <div className="flex g86xu items-center w-full ">

                            <span data-title="">2024</span>

                            <span className="hidden hs-selected:block ">

                              <svg

                                className="y6rh0 xqxx6 c4t4j "

                                xmlns="http://www.w3.org/2000/svg"

                                width="16"

                                height="16"

                                fill="currentColor"

                                viewBox="0 0 16 16"

                              >

                                <path d="M12.736 3.97a.733.733 0 0 1 1.047 0c.286.289.29.756.01 1.05L7.88 12.01a.733.733 0 0 1-1.065.02L3.217 8.384a.757.757 0 0 1 0-1.06.733.733 0 0 1 1.047 0l3.052 3.093 5.4-6.425a.247.247 0 0 1 .02-.022Z"></path>

                              </svg>

                            </span>

                          </div>

                        </div>

                        <div

                          data-value="2023"

                          data-title-value="2023"

                          tabIndex={1}

                          className="cursor-pointer hs-selected:bg-select-item-active flex h7z6o k85d4 o8oua text-[13px] l8tbu o6yko edpyz focus:outline-hidden rpqlg"

                          data-id="1"

                        >

                          <div className="flex g86xu items-center w-full ">

                            <span data-title="">2023</span>

                            <span className="hidden hs-selected:block ">

                              <svg

                                className="y6rh0 xqxx6 c4t4j "

                                xmlns="http://www.w3.org/2000/svg"

                                width="16"

                                height="16"

                                fill="currentColor"

                                viewBox="0 0 16 16"

                              >

                                <path d="M12.736 3.97a.733.733 0 0 1 1.047 0c.286.289.29.756.01 1.05L7.88 12.01a.733.733 0 0 1-1.065.02L3.217 8.384a.757.757 0 0 1 0-1.06.733.733 0 0 1 1.047 0l3.052 3.093 5.4-6.425a.247.247 0 0 1 .02-.022Z"></path>

                              </svg>

                            </span>

                          </div>

                        </div>

                        <div

                          data-value="2022"

                          data-title-value="2022"

                          tabIndex={2}

                          className="cursor-pointer hs-selected:bg-select-item-active flex h7z6o k85d4 o8oua text-[13px] l8tbu o6yko edpyz focus:outline-hidden rpqlg"

                          data-id="2"

                        >

                          <div className="flex g86xu items-center w-full ">

                            <span data-title="">2022</span>

                            <span className="hidden hs-selected:block ">

                              <svg

                                className="y6rh0 xqxx6 c4t4j "

                                xmlns="http://www.w3.org/2000/svg"

                                width="16"

                                height="16"

                                fill="currentColor"

                                viewBox="0 0 16 16"

                              >

                                <path d="M12.736 3.97a.733.733 0 0 1 1.047 0c.286.289.29.756.01 1.05L7.88 12.01a.733.733 0 0 1-1.065.02L3.217 8.384a.757.757 0 0 1 0-1.06.733.733 0 0 1 1.047 0l3.052 3.093 5.4-6.425a.247.247 0 0 1 .02-.022Z"></path>

                              </svg>

                            </span>

                          </div>

                        </div>

                      </div>

                      <div className="absolute ue5ra u7uug cursor-pointer -translate-y-1/2 ">

                        <svg

                          className="y6rh0 xqxx6 c4t4j "

                          xmlns="http://www.w3.org/2000/svg"

                          width="24"

                          height="24"

                          viewBox="0 0 24 24"

                          fill="none"

                          stroke="currentColor"

                          strokeWidth="2"

                          strokeLinecap="round"

                          strokeLinejoin="round"

                        >

                          <path d="m6 9 6 6 6-6"></path>

                        </svg>

                      </div>

                    </div>

                  </div>

                </div>

                {/* End Select */}

              </div>

              {/* End Title Bar */}



              <div className="fkl1d e1azp mjfwa">

                <div className="-mx-2">

                  {/* Nav Tab */}

                  <nav className="flex g26qa" aria-label="Tabs" role="tablist" aria-orientation="horizontal">

                    <button

                      type="button"

                      className="hs-tab-active:after:bg-secondary hs-tab-active:text-foreground o8oua k85d4 wgwtz relative inline-flex lp3ls items-center my9gz bnjlx f1ztf cihbd yymkp edpyz disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden d298d after:absolute after:-bottom-2 after:inset-x-2 after:z-10 after:h-0.5 after:pointer-events-none disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden active"

                      id="hs-pro-tabs-shao-item-orders"

                      aria-selected="true"

                      data-hs-tab="#hs-pro-tabs-shao-orders"

                      aria-controls="hs-pro-tabs-shao-orders"

                      role="tab"

                    >

                      Orders

                    </button>

                    <button

                      type="button"

                      className="hs-tab-active:after:bg-secondary hs-tab-active:text-foreground o8oua k85d4 wgwtz relative inline-flex lp3ls items-center my9gz bnjlx f1ztf cihbd yymkp edpyz disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden d298d after:absolute after:-bottom-2 after:inset-x-2 after:z-10 after:h-0.5 after:pointer-events-none disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden "

                      id="hs-pro-tabs-shao-item-open-orders"

                      aria-selected="false"

                      data-hs-tab="#hs-pro-tabs-shao-open-orders"

                      aria-controls="hs-pro-tabs-shao-open-orders"

                      role="tab"

                    >

                      Open orders

                    </button>

                    <button

                      type="button"

                      className="hs-tab-active:after:bg-secondary hs-tab-active:text-foreground o8oua k85d4 wgwtz relative inline-flex lp3ls items-center my9gz bnjlx f1ztf cihbd yymkp edpyz disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden d298d after:absolute after:-bottom-2 after:inset-x-2 after:z-10 after:h-0.5 after:pointer-events-none disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden "

                      id="hs-pro-tabs-shao-item-cancelled-orders"

                      aria-selected="false"

                      data-hs-tab="#hs-pro-tabs-shao-cancelled-orders"

                      aria-controls="hs-pro-tabs-shao-cancelled-orders"

                      role="tab"

                    >

                      Cancelled orders

                    </button>

                  </nav>

                  {/* End Nav Tab */}

                </div>

              </div>



              {/* Tab Content */}

              <div id="hs-pro-tabs-shao-orders" role="tabpanel" aria-labelledby="hs-pro-tabs-shao-item-orders">

                <div className="p4mlo">

                  <div className="space-y-5 sm:space-y-10">

                    {/* Card */}

                    <div className="g17jp space-y-2 nck10 mak94 e392e o95uj">

                      {/* Header */}

                      <div className="dvh79 cti9j gwqpr">

                        {/* Grid */}

                        <div className="tex4h hfud4 c3uoj osjzw jgd2q">

                          <div>

                            <h4 className="p3x4c m859b f1ztf">Status</h4>

                            <p className="flex items-center at2zb text-[13px] c4t4j">

                              <span className="v3q4v y6rh0 n6fqq inline-block ij5jy nj29a"></span>

                              Order in progress

                            </p>

                          </div>

                          {/* End Col */}



                          <div>

                            <h4 className="p3x4c m859b f1ztf">Order\ number</h4>

                            <p className="at2zb text-[13px] c4t4j">72813820</p>

                          </div>

                          {/* End Col */}



                          <div>

                            <h4 className="p3x4c m859b f1ztf">Order date</h4>

                            <p className="at2zb text-[13px] c4t4j">04/08/2024</p>

                          </div>

                          {/* End Col */}



                          <div>

                            <h4 className="p3x4c m859b f1ztf">Total</h4>

                            <p className="at2zb text-[13px] c4t4j">$229</p>

                          </div>

                          {/* End Col */}

                        </div>

                        {/* End Grid */}

                      </div>

                      {/* End Header */}



                      {/* Inner Card */}

                      <div className="en2kw u7a55 s6i1l ictpa cirj5">

                        <div className="b2fns v60qq e1azp mjfwa y8a3d v77h5 u7zb2">

                          {/* Grid */}

                          <div className="flex flex-wrap items-center oskez">

                            {/* List */}

                            <div className="t6ue9 space-y-1">

                              {/* Icon Block */}

                              <div className="flex items-center h7z6o">

                                <svg

                                  className="y6rh0 x215h mnod2"

                                  xmlns="http://www.w3.org/2000/svg"

                                  width="24"

                                  height="24"

                                  viewBox="0 0 24 24"

                                  fill="none"

                                  stroke="currentColor"

                                  strokeWidth="2"

                                  strokeLinecap="round"

                                  strokeLinejoin="round"

                                >

                                  <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"></path>

                                  <path d="M15 18H9"></path>

                                  <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"></path>

                                  <circle cx="17" cy="18" r="2"></circle>

                                  <circle cx="7" cy="18" r="2"></circle>

                                </svg>



                                <div className="t6ue9">

                                  <span className="yymkp mnod2">

                                    Estimated delivery:{" "}

                                    <span className="ctc9x c4t4j">Wednesday, Aug 7 2024</span>

                                  </span>

                                </div>

                              </div>

                              {/* End Icon Block */}



                              {/* Icon Block */}

                              <div className="flex items-center h7z6o">

                                <svg

                                  className="y6rh0 x215h mnod2"

                                  xmlns="http://www.w3.org/2000/svg"

                                  width="24"

                                  height="24"

                                  viewBox="0 0 24 24"

                                  fill="none"

                                  stroke="currentColor"

                                  strokeWidth="2"

                                  strokeLinecap="round"

                                  strokeLinejoin="round"

                                >

                                  <path d="M15 22a1 1 0 0 1-1-1v-4a1 1 0 0 1 .445-.832l3-2a1 1 0 0 1 1.11 0l3 2A1 1 0 0 1 22 17v4a1 1 0 0 1-1 1z"></path>

                                  <path d="M18 10a8 8 0 0 0-16 0c0 4.993 5.539 10.193 7.399 11.799a1 1 0 0 0 .601.2"></path>

                                  <path d="M18 22v-3"></path>

                                  <circle cx="10" cy="10" r="3"></circle>

                                </svg>



                                <div className="t6ue9">

                                  <span className="yymkp mnod2">

                                    280 Suzanne Throughway, New York, Breannabury, OR 45801, US

                                  </span>

                                </div>

                              </div>

                              {/* End Icon Block */}

                            </div>

                            {/* End List */}



                            <div>

                              <a

                                className="k85d4 zqj33 inline-flex lp3ls items-center my9gz text-[13px] edpyz pm6ks mak94 ve4ck bni17 pucrg disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden soa63"

                                href="/order-details"

                              >

                                Order details

                              </a>

                            </div>

                            {/* End Col */}

                          </div>

                          {/* End Grid */}

                        </div>



                        {/* Order Status */}

                        <div className="b2fns v60qq e1azp mjfwa y8a3d v77h5 u7zb2">

                          {/* Order Status */}

                          <div className="md:hidden wgwtz">

                            <h5 className="wgwtz at2zb c4t4j">Order status</h5>



                            <div className="flex flex-wrap g86xu items-center osjzw">

                              <p className="text-[13px] flex items-center i220p">

                                <span className="relative flex">

                                  <span className="ykapz absolute inline-flex e9n2b nj29a si0ce e4zvp dark:bg-primary-600"></span>

                                  <span className="relative inline-flex nj29a n6fqq pikqk"></span>

                                  <span className="rfrdb">Current</span>

                                </span>

                                <span className="at2zb s7mjk">Preparing order</span>

                              </p>



                              <p className="text-[13px] flex items-center i220p c4t4j">

                                <span className="at2zb">Shipped</span>

                                <span>

                                  <svg

                                    className="y6rh0 x215h"

                                    xmlns="http://www.w3.org/2000/svg"

                                    width="24"

                                    height="24"

                                    viewBox="0 0 24 24"

                                    fill="none"

                                    stroke="currentColor"

                                    strokeWidth="2"

                                    strokeLinecap="round"

                                    strokeLinejoin="round"

                                  >

                                    <circle cx="12" cy="12" r="10"></circle>

                                    <path d="M8 12h8"></path>

                                    <path d="m12 16 4-4-4-4"></path>

                                  </svg>

                                  <span className="rfrdb">Next</span>

                                </span>

                              </p>

                            </div>

                          </div>

                          {/* End Order Status */}



                          {/* Grid */}

                          <div className="tex4h vgg3r jdzig dw3xm">

                            <div>

                              <p className="hidden md:flex items-center i220p wgwtz yymkp c4t4j">

                                <svg

                                  className="y6rh0 x215h"

                                  xmlns="http://www.w3.org/2000/svg"

                                  width="24"

                                  height="24"

                                  viewBox="0 0 24 24"

                                  fill="none"

                                  stroke="currentColor"

                                  strokeWidth="2"

                                  strokeLinecap="round"

                                  strokeLinejoin="round"

                                >

                                  <path d="M20 6 9 17l-5-5"></path>

                                </svg>

                                Order placed

                              </p>



                              {/* Progress */}

                              <div

                                className="flex w-full j7l7b ahypv ftf66 overflow-hidden"

                                role="progressbar"

                                aria-valuenow={100}

                                aria-valuemin={0}

                                aria-valuemax={100}

                              >

                                <div

                                  className="flex flex-col lp3ls ftf66 overflow-hidden pm6ks m859b cncwr rm4xc offh6 a38gk uglyd"

                                  style={{ width: "100%" }}

                                ></div>

                              </div>

                              {/* End Progress */}

                            </div>

                            {/* End Col */}



                            <div>

                              <p className="hidden md:flex items-center i220p wgwtz yymkp s7mjk">

                                <span className="relative flex">

                                  <span className="ykapz absolute inline-flex e9n2b nj29a si0ce e4zvp dark:bg-primary-600"></span>

                                  <span className="relative inline-flex nj29a n6fqq pikqk"></span>

                                  <span className="rfrdb">Current</span>

                                </span>

                                Preparing order

                              </p>



                              {/* Progress */}

                              <div

                                className="flex w-full j7l7b ahypv ftf66 overflow-hidden"

                                role="progressbar"

                                aria-valuenow={0}

                                aria-valuemin={100}

                                aria-valuemax={100}

                              >

                                <div

                                  className="flex flex-col lp3ls ftf66 overflow-hidden z0w76 m859b cncwr rm4xc offh6 a38gk uglyd"

                                  style={{ width: "100%" }}

                                ></div>

                              </div>

                              {/* End Progress */}

                            </div>

                            {/* End Col */}



                            <div>

                              <p className="hidden md:block my57n wgwtz yymkp c4t4j">Shipped</p>



                              {/* Progress */}

                              <div

                                className="flex w-full j7l7b ahypv ftf66 overflow-hidden"

                                role="progressbar"

                                aria-valuenow={0}

                                aria-valuemin={0}

                                aria-valuemax={100}

                              >

                                <div

                                  className="flex flex-col lp3ls ftf66 overflow-hidden pm6ks m859b cncwr rm4xc offh6 a38gk uglyd"

                                  style={{ width: "0%" }}

                                ></div>

                              </div>

                              {/* End Progress */}

                            </div>

                            {/* End Col */}



                            <div>

                              <p className="hidden md:block my57n wgwtz yymkp c4t4j">Delivered</p>



                              {/* Progress */}

                              <div

                                className="flex w-full j7l7b ahypv ftf66 overflow-hidden"

                                role="progressbar"

                                aria-valuenow={0}

                                aria-valuemin={0}

                                aria-valuemax={100}

                              >

                                <div

                                  className="flex flex-col lp3ls ftf66 overflow-hidden pm6ks m859b cncwr rm4xc offh6 a38gk uglyd"

                                  style={{ width: "0%" }}

                                ></div>

                              </div>

                              {/* End Progress */}

                            </div>

                            {/* End Col */}

                          </div>

                          {/* End Grid */}

                        </div>

                        {/* End Order Status */}



                        {/* Item */}

                        <div className=" relative flex flex-row q3gap b2fns v60qq e1azp mjfwa y8a3d v77h5 u7zb2">

                          <div className="relative y6rh0 mvv53 kds15">

                            <img

                              className="y6rh0 w-full fyct5 fy2yn ictpa"

                              src="/public/images/photo-1699593022913-7068606059c8"

                              alt="Product Image"

                            />

                          </div>



                          <div className="t6ue9">

                            {/* Header */}

                            <div className="a3olr sm:flex ocxlb">

                              <div className="t6ue9">

                                <h4 className="c4t4j">Nike SB Zoom Blazer Mid Electric</h4>



                                <p className="liwkv yymkp c4t4j">$150</p>

                              </div>

                            </div>

                            {/* End Header */}



                            {/* Grid */}

                            <div className="flex flex-wrap zml5i nt9ka oskez">

                              <div>

                                <h4 className="mpw84 yymkp f1ztf">Color</h4>

                                <p className="yymkp c4t4j">White</p>

                              </div>



                              <div>

                                <h4 className="mpw84 yymkp f1ztf">Size</h4>

                                <p className="yymkp c4t4j">US 10</p>

                              </div>



                              <div>

                                <h4 className="mpw84 yymkp f1ztf">Quantity</h4>

                                <p className="yymkp c4t4j">1</p>

                              </div>

                            </div>

                            {/* End Grid */}



                            {/* Button Group */}

                            <div className="fkl1d flex flex-wrap items-center osjzw">

                              <button

                                type="button"

                                className="k85d4 zqj33 relative inline-flex lp3ls items-center i220p m859b sm:text-[13px] edpyz s6i1l mak94 x3ljb k0ser cirj5 dduyg disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden usqtq"

                              >

                                Buy it again

                              </button>



                              <a

                                className="k85d4 zqj33 relative inline-flex lp3ls items-center i220p m859b sm:text-[13px] edpyz s6i1l mak94 x3ljb k0ser cirj5 dduyg disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden usqtq"

                                href="https://preline.co/pro/shop/write-a-product-review.html"

                              >

                                Write a product review

                              </a>

                            </div>

                            {/* End Button Group */}

                          </div>

                        </div>

                        {/* End Item */}



                        {/* Item */}

                        <div className=" relative flex flex-row q3gap b2fns v60qq e1azp mjfwa y8a3d v77h5 u7zb2">

                          <div className="relative y6rh0 mvv53 kds15">

                            <img

                              className="y6rh0 w-full fyct5 fy2yn ictpa"

                              src="/public/images/photo-1506629082955-511b1aa562c8"

                              alt="Product Image"

                            />

                          </div>



                          <div className="t6ue9">

                            {/* Header */}

                            <div className="a3olr sm:flex ocxlb">

                              <div className="t6ue9">

                                <h4 className="c4t4j">Windrunner</h4>



                                <span className="liwkv block">

                                  <span className="yymkp f1ztf">

                                    <s>$60</s>

                                  </span>

                                  <span className="yymkp gwcbr">$40</span>

                                </span>

                              </div>

                            </div>

                            {/* End Header */}



                            {/* Grid */}

                            <div className="flex flex-wrap zml5i nt9ka oskez">

                              <div>

                                <h4 className="mpw84 yymkp f1ztf">Color</h4>

                                <p className="yymkp c4t4j">Gray</p>

                              </div>



                              <div>

                                <h4 className="mpw84 yymkp f1ztf">Size</h4>

                                <p className="yymkp c4t4j">M</p>

                              </div>



                              <div>

                                <h4 className="mpw84 yymkp f1ztf">Quantity</h4>

                                <p className="yymkp c4t4j">1</p>

                              </div>

                            </div>

                            {/* End Grid */}



                            {/* Button Group */}

                            <div className="fkl1d flex flex-wrap items-center osjzw">

                              <button

                                type="button"

                                className="k85d4 zqj33 relative inline-flex lp3ls items-center i220p m859b sm:text-[13px] edpyz s6i1l mak94 x3ljb k0ser cirj5 dduyg disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden usqtq"

                              >

                                Buy it again

                              </button>



                              <a

                                className="k85d4 zqj33 relative inline-flex lp3ls items-center i220p m859b sm:text-[13px] edpyz s6i1l mak94 x3ljb k0ser cirj5 dduyg disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden usqtq"

                                href="https://preline.co/pro/shop/write-a-product-review.html"

                              >

                                Write a product review

                              </a>

                            </div>

                            {/* End Button Group */}

                          </div>

                        </div>

                        {/* End Item */}



                        {/* Item */}

                        <div className=" relative flex flex-row q3gap b2fns v60qq e1azp mjfwa y8a3d v77h5 u7zb2">

                          <div className="relative y6rh0 mvv53 kds15">

                            <img

                              className="y6rh0 w-full fyct5 fy2yn ictpa"

                              src="/public/images/photo-1603344797033-f0f4f587ab60"

                              alt="Product Image"

                            />

                          </div>



                          <div className="t6ue9">

                            {/* Header */}

                            <div className="a3olr sm:flex ocxlb">

                              <div className="t6ue9">

                                <h4 className="c4t4j">White Jeans</h4>



                                <p className="liwkv yymkp c4t4j">$39</p>

                              </div>

                            </div>

                            {/* End Header */}



                            {/* Grid */}

                            <div className="flex flex-wrap zml5i nt9ka oskez">

                              <div>

                                <h4 className="mpw84 yymkp f1ztf">Color</h4>

                                <p className="yymkp c4t4j">White</p>

                              </div>



                              <div>

                                <h4 className="mpw84 yymkp f1ztf">Size</h4>

                                <p className="yymkp c4t4j">M</p>

                              </div>



                              <div>

                                <h4 className="mpw84 yymkp f1ztf">Quantity</h4>

                                <p className="yymkp c4t4j">1</p>

                              </div>

                            </div>

                            {/* End Grid */}



                            {/* Button Group */}

                            <div className="fkl1d flex flex-wrap items-center osjzw">

                              <button

                                type="button"

                                className="k85d4 zqj33 relative inline-flex lp3ls items-center i220p m859b sm:text-[13px] edpyz s6i1l mak94 x3ljb k0ser cirj5 dduyg disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden usqtq"

                              >

                                Buy it again

                              </button>



                              <a

                                className="k85d4 zqj33 relative inline-flex lp3ls items-center i220p m859b sm:text-[13px] edpyz s6i1l mak94 x3ljb k0ser cirj5 dduyg disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden usqtq"

                                href="https://preline.co/pro/shop/write-a-product-review.html"

                              >

                                Write a product review

                              </a>

                            </div>

                            {/* End Button Group */}

                          </div>

                        </div>

                        {/* End Item */}

                      </div>

                      {/* End Inner Card */}

                    </div>

                    {/* End Card */}



                    {/* Card */}

                    <div className="g17jp space-y-2 nck10 mak94 e392e o95uj">

                      {/* Header */}

                      <div className="dvh79 cti9j gwqpr">

                        {/* Grid */}

                        <div className="tex4h hfud4 c3uoj osjzw jgd2q">

                          <div>

                            <h4 className="p3x4c m859b f1ztf">Status</h4>

                            <p className="flex items-center at2zb text-[13px] c4t4j">

                              <svg

                                className="y6rh0 x215h v3q4v"

                                xmlns="http://www.w3.org/2000/svg"

                                width="24"

                                height="24"

                                viewBox="0 0 24 24"

                                fill="none"

                                stroke="currentColor"

                                strokeWidth="2"

                                strokeLinecap="round"

                                strokeLinejoin="round"

                              >

                                <path d="M20 6 9 17l-5-5"></path>

                              </svg>

                              Order delivered

                            </p>

                          </div>

                          {/* End Col */}



                          <div>

                            <h4 className="p3x4c m859b f1ztf">Order\ number</h4>

                            <p className="at2zb text-[13px] c4t4j">90114853</p>

                          </div>

                          {/* End Col */}



                          <div>

                            <h4 className="p3x4c m859b f1ztf">Order date</h4>

                            <p className="at2zb text-[13px] c4t4j">04/08/2024</p>

                          </div>

                          {/* End Col */}



                          <div>

                            <h4 className="p3x4c m859b f1ztf">Total</h4>

                            <p className="at2zb text-[13px] c4t4j">$69.00</p>

                          </div>

                          {/* End Col */}

                        </div>

                        {/* End Grid */}

                      </div>

                      {/* End Header */}



                      {/* Inner Card */}

                      <div className="en2kw u7a55 s6i1l ictpa cirj5">

                        <div className="b2fns v60qq e1azp mjfwa y8a3d v77h5 u7zb2">

                          {/* Grid */}

                          <div className="flex flex-wrap items-center oskez">

                            {/* List */}

                            <div className="t6ue9 space-y-1">

                              {/* Icon Block */}

                              <div className="flex items-center h7z6o">

                                <svg

                                  className="y6rh0 x215h mnod2"

                                  xmlns="http://www.w3.org/2000/svg"

                                  width="24"

                                  height="24"

                                  viewBox="0 0 24 24"

                                  fill="none"

                                  stroke="currentColor"

                                  strokeWidth="2"

                                  strokeLinecap="round"

                                  strokeLinejoin="round"

                                >

                                  <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"></path>

                                  <path d="M15 18H9"></path>

                                  <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"></path>

                                  <circle cx="17" cy="18" r="2"></circle>

                                  <circle cx="7" cy="18" r="2"></circle>

                                </svg>



                                <div className="t6ue9">

                                  <span className="yymkp mnod2">

                                    Delivered:{" "}

                                    <span className="ctc9x c4t4j">Friday, May 31 2024</span>

                                  </span>

                                </div>

                              </div>

                              {/* End Icon Block */}



                              {/* Icon Block */}

                              <div className="flex items-center h7z6o">

                                <svg

                                  className="y6rh0 x215h mnod2"

                                  xmlns="http://www.w3.org/2000/svg"

                                  width="24"

                                  height="24"

                                  viewBox="0 0 24 24"

                                  fill="none"

                                  stroke="currentColor"

                                  strokeWidth="2"

                                  strokeLinecap="round"

                                  strokeLinejoin="round"

                                >

                                  <path d="M15 22a1 1 0 0 1-1-1v-4a1 1 0 0 1 .445-.832l3-2a1 1 0 0 1 1.11 0l3 2A1 1 0 0 1 22 17v4a1 1 0 0 1-1 1z"></path>

                                  <path d="M18 10a8 8 0 0 0-16 0c0 4.993 5.539 10.193 7.399 11.799a1 1 0 0 0 .601.2"></path>

                                  <path d="M18 22v-3"></path>

                                  <circle cx="10" cy="10" r="3"></circle>

                                </svg>



                                <div className="t6ue9">

                                  <span className="yymkp mnod2">

                                    280 Suzanne Throughway, New York, Breannabury, OR 45801, US

                                  </span>

                                </div>

                              </div>

                              {/* End Icon Block */}

                            </div>

                            {/* End List */}



                            <div>

                              <a

                                className="k85d4 zqj33 inline-flex lp3ls items-center my9gz text-[13px] edpyz pm6ks mak94 ve4ck bni17 pucrg disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden soa63"

                                href="/order-details"

                              >

                                Order details

                              </a>

                            </div>

                            {/* End Col */}

                          </div>

                          {/* End Grid */}

                        </div>



                        {/* Item */}

                        <div className=" relative flex flex-row q3gap b2fns v60qq e1azp mjfwa y8a3d v77h5 u7zb2">

                          <div className="relative y6rh0 mvv53 kds15">

                            <img

                              className="y6rh0 w-full fyct5 fy2yn ictpa"

                              src="/public/images/photo-1708443683276-8a3eb30faef2"

                              alt="Product Image"

                            />

                          </div>



                          <div className="t6ue9">

                            {/* Header */}

                            <div className="a3olr sm:flex ocxlb">

                              <div className="t6ue9">

                                <h4 className="c4t4j">Embroidered Hoodie</h4>



                                <p className="liwkv yymkp c4t4j">$69</p>

                              </div>

                            </div>

                            {/* End Header */}



                            {/* Grid */}

                            <div className="flex flex-wrap zml5i nt9ka oskez">

                              <div>

                                <h4 className="mpw84 yymkp f1ztf">Color</h4>

                                <p className="yymkp c4t4j">Brown/Red</p>

                              </div>



                              <div>

                                <h4 className="mpw84 yymkp f1ztf">Size</h4>

                                <p className="yymkp c4t4j">US 7</p>

                              </div>



                              <div>

                                <h4 className="mpw84 yymkp f1ztf">Quantity</h4>

                                <p className="yymkp c4t4j">1</p>

                              </div>

                            </div>

                            {/* End Grid */}



                            {/* Button Group */}

                            <div className="fkl1d flex flex-wrap items-center osjzw">

                              <button

                                type="button"

                                className="k85d4 zqj33 relative inline-flex lp3ls items-center i220p m859b sm:text-[13px] edpyz s6i1l mak94 x3ljb k0ser cirj5 dduyg disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden usqtq"

                              >

                                Buy it again

                              </button>



                              <a

                                className="k85d4 zqj33 relative inline-flex lp3ls items-center i220p m859b sm:text-[13px] edpyz s6i1l mak94 x3ljb k0ser cirj5 dduyg disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden usqtq"

                                href="https://preline.co/pro/shop/write-a-product-review.html"

                              >

                                Write a product review

                              </a>

                            </div>

                            {/* End Button Group */}

                          </div>

                        </div>

                        {/* End Item */}

                      </div>

                      {/* Edd Inner Card */}

                    </div>

                    {/* End Card */}

                  </div>

                </div>

              </div>

              {/* End Tab Content */}



              {/* Tab Content */}

              <div

                id="hs-pro-tabs-shao-open-orders"

                className="hidden"

                role="tabpanel"

                aria-labelledby="hs-pro-tabs-shao-item-open-orders"

              >

                <div className="p4mlo">

                  <p className="ljp3z yymkp f1ztf">Looking for an order? You don't have an open order.</p>

                </div>

              </div>

              {/* End Tab Content */}



              {/* Tab Content */}

              <div

                id="hs-pro-tabs-shao-cancelled-orders"

                className="hidden"

                role="tabpanel"

                aria-labelledby="hs-pro-tabs-shao-item-cancelled-orders"

              >

                <div className="p4mlo">

                  <p className="ljp3z yymkp f1ztf">Looking for an order? You don't have a cancelled order.</p>

                </div>

              </div>

              {/* End Tab Content */}

            </div>

          </div>

          {/* End Content */}

        </div>

        {/* End Layout */}

      </div>

    </main>

  );

};



export default MyOrders;


