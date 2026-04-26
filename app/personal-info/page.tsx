"use client";

// **PersonalInfo**.tsx

import React, { useEffect } from "react";

import "/public/css/obfuscated.min.css";

import "/public/css/apexcharts.css";

import "/public/css/PersonalInfo.css";



const PersonalInfo: React.FC = () => {

  useEffect(() => {

    // External JS injection

    const scriptHSTheme = document.createElement("script");

    scriptHSTheme.src = "/public/js/hs-unavailable-color-themes.js";

    scriptHSTheme.async = true;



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



    document.body.appendChild(scriptHSTheme);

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

      document.body.removeChild(scriptHSTheme);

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

                      className="w-full flex items-center qc54s abuy9 zqj33 yymkp phnfn edpyz gqesk focus:outline-hidden xc3ky bg-sidebar-nav-active"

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

                      className="w-full flex items-center qc54s abuy9 zqj33 yymkp phnfn edpyz gqesk focus:outline-hidden xc3ky "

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

              <ol className=" flex items-center offh6">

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

                  <span className="truncate">Personal Info</span>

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

              <div>

                <label className="rfrdb">Thumbnail</label>



                {/* Logo Upload Group */}

                <div className="flex flex-wrap items-center oskez">

                  {/* <span className="flex y6rh0 lp3ls items-center rv56y yzss1 htex9 fsj2t n7lpx nj29a">

                  <svg className="y6rh0 ckw1y" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>

                </span> */}

                  <img

                    className="y6rh0 rv56y nj29a"

                    src="/public/images/photo-1659482633369-9fe69af50bfb"

                    alt="Avatar"

                  />



                  <div className="t6ue9">

                    <button

                      type="button"

                      className="abuy9 aimp4 inline-flex lp3ls items-center i220p m859b at2zb edpyz s6i1l mak94 x3ljb k0ser cirj5 dduyg disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden usqtq"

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

                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>

                        <polyline points="17 8 12 3 7 8"></polyline>

                        <line x1="12" x2="12" y1="3" y2="15"></line>

                      </svg>

                      Upload photo

                    </button>

                  </div>

                </div>

                {/* End Logo Upload Group */}

              </div>



              {/* List Item */}

              <div className="p0vwr fkl1d r4caq mjfwa hl34b o1znl aqdwg">

                <div className="flex g86xu items-center haw2c">

                  <div className="t6ue9">

                    <span className="block at2zb yymkp c4t4j">Name</span>

                    <span className="block yymkp f1ztf">James Collins</span>

                  </div>



                  <button

                    type="button"

                    className="hs-collapse-toggle sqexa at2zb yymkp c4t4j carpj a8v2i bz0ic focus:outline-hidden ti70c"

                    id="hs-pro-shapiclnm"

                    aria-expanded="false"

                    aria-controls="hs-pro-shapiclnm-heading"

                    data-hs-collapse="#hs-pro-shapiclnm-heading"

                  >

                    <span className="hs-collapse-open:hidden block">Edit</span>

                    <span className="hs-collapse-open:block hidden">Cancel</span>

                  </button>

                </div>



                <div

                  id="hs-pro-shapiclnm-heading"

                  className="hs-collapse hidden w-full overflow-hidden transition-[height] d5ksw"

                  aria-labelledby="hs-pro-shapiclnm"

                  role="region"

                >

                  {/* Input */}

                  <div className="ljp3z gjk7a">

                    <label className="rfrdb">First name</label>



                    <div className="w-full qon3n space-y-2">

                      <input

                        type="text"

                        className="abuy9 aimp4 block w-full s6i1l x3ljb edpyz rbu8c c4t4j qnoha ajd3x jobdj disabled:opacity-50 disabled:pointer-events-none"

                        placeholder="Name"

                        defaultValue="James Collins"

                      />

                      <button

                        type="button"

                        className="abuy9 aimp4 inline-flex lp3ls items-center my9gz yymkp at2zb edpyz pm6ks mak94 ve4ck bni17 pucrg disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden soa63"

                      >

                        Save changes

                      </button>

                    </div>

                  </div>

                  {/* End Input */}

                </div>

              </div>

              {/* End List Item */}



              {/* List Item */}

              <div className="p0vwr fkl1d r4caq mjfwa hl34b o1znl aqdwg">

                <div className="flex g86xu items-center haw2c">

                  <div className="t6ue9">

                    <span className="block at2zb yymkp c4t4j">Email</span>

                    <span className="block yymkp f1ztf">jamescollins@site.so</span>

                  </div>



                  <button

                    type="button"

                    className="hs-collapse-toggle sqexa at2zb yymkp c4t4j carpj a8v2i bz0ic focus:outline-hidden ti70c"

                    id="hs-pro-shapiclem"

                    aria-expanded="false"

                    aria-controls="hs-pro-shapiclem-heading"

                    data-hs-collapse="#hs-pro-shapiclem-heading"

                  >

                    <span className="hs-collapse-open:hidden block">Edit</span>

                    <span className="hs-collapse-open:block hidden">Cancel</span>

                  </button>

                </div>



                <div

                  id="hs-pro-shapiclem-heading"

                  className="hs-collapse hidden w-full overflow-hidden transition-[height] d5ksw"

                  aria-labelledby="hs-pro-shapiclem"

                  role="region"

                >

                  {/* Input */}

                  <div className="ljp3z gjk7a">

                    <label className="rfrdb">First name</label>



                    <div className="w-full qon3n space-y-2">

                      <input

                        type="email"

                        className="abuy9 aimp4 block w-full s6i1l x3ljb edpyz rbu8c c4t4j qnoha ajd3x jobdj disabled:opacity-50 disabled:pointer-events-none"

                        placeholder="Email"

                        defaultValue="jamescollins@site.so"

                      />

                      <button

                        type="button"

                        className="abuy9 aimp4 inline-flex lp3ls items-center my9gz yymkp at2zb edpyz pm6ks mak94 ve4ck bni17 pucrg disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden soa63"

                      >

                        Save changes

                      </button>

                    </div>

                  </div>

                  {/* End Input */}

                </div>

              </div>

              {/* End List Item */}



              {/* List Item */}

              <div className="p0vwr fkl1d r4caq mjfwa hl34b o1znl aqdwg">

                <div className="flex g86xu items-center haw2c">

                  <div className="t6ue9">

                    <span className="block at2zb yymkp c4t4j">Phone\ number</span>

                    <span className="block yymkp f1ztf">+(01) 222 333 444</span>

                  </div>



                  <button

                    type="button"

                    className="hs-collapse-toggle sqexa at2zb yymkp c4t4j carpj a8v2i bz0ic focus:outline-hidden ti70c"

                    id="hs-pro-shapiclph"

                    aria-expanded="false"

                    aria-controls="hs-pro-shapiclph-heading"

                    data-hs-collapse="#hs-pro-shapiclph-heading"

                  >

                    <span className="hs-collapse-open:hidden block">Edit</span>

                    <span className="hs-collapse-open:block hidden">Cancel</span>

                  </button>

                </div>



                <div

                  id="hs-pro-shapiclph-heading"

                  className="hs-collapse hidden w-full overflow-hidden transition-[height] d5ksw"

                  aria-labelledby="hs-pro-shapiclph"

                  role="region"

                >

                  {/* Input */}

                  <div className="ljp3z gjk7a">

                    <label className="rfrdb">First name</label>



                    <div className="w-full qon3n space-y-2">

                      <input

                        type="text"

                        className="abuy9 aimp4 block w-full s6i1l x3ljb edpyz rbu8c c4t4j qnoha ajd3x jobdj disabled:opacity-50 disabled:pointer-events-none"

                        placeholder="PhoneÂ number"

                        defaultValue="+(01) 222 333 444"

                      />

                      <button

                        type="button"

                        className="abuy9 aimp4 inline-flex lp3ls items-center my9gz yymkp at2zb edpyz pm6ks mak94 ve4ck bni17 pucrg disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden soa63"

                      >

                        Save changes

                      </button>

                    </div>

                  </div>

                  {/* End Input */}

                </div>

              </div>

              {/* End List Item */}



              {/* List Item */}

              <div className="p0vwr fkl1d r4caq mjfwa hl34b o1znl aqdwg">

                <div className="flex g86xu items-center haw2c">

                  <div className="t6ue9">

                    <span className="block at2zb yymkp c4t4j">Password</span>

                    <span className="block yymkp f1ztf">********</span>

                  </div>



                  <button

                    type="button"

                    className="hs-collapse-toggle sqexa at2zb yymkp c4t4j carpj a8v2i bz0ic focus:outline-hidden ti70c"

                    id="hs-pro-shapiclps"

                    aria-expanded="false"

                    aria-controls="hs-pro-shapiclps-heading"

                    data-hs-collapse="#hs-pro-shapiclps-heading"

                  >

                    <span className="hs-collapse-open:hidden block">Edit</span>

                    <span className="hs-collapse-open:block hidden">Cancel</span>

                  </button>

                </div>



                <div

                  id="hs-pro-shapiclps-heading"

                  className="hs-collapse hidden w-full overflow-hidden transition-[height] d5ksw"

                  aria-labelledby="hs-pro-shapiclps"

                  role="region"

                >

                  {/* Input */}

                  <div className="ljp3z gjk7a">

                    <label className="rfrdb">First name</label>



                    <div className="w-full qon3n space-y-2">

                      <input

                        type="password"

                        className="abuy9 aimp4 block w-full s6i1l x3ljb edpyz rbu8c c4t4j qnoha ajd3x jobdj disabled:opacity-50 disabled:pointer-events-none"

                        placeholder="Old password"

                      />

                      <input

                        type="password"

                        className="abuy9 aimp4 block w-full s6i1l x3ljb edpyz rbu8c c4t4j qnoha ajd3x jobdj disabled:opacity-50 disabled:pointer-events-none"

                        placeholder="New password"

                      />

                      <input

                        type="password"

                        className="abuy9 aimp4 block w-full s6i1l x3ljb edpyz rbu8c c4t4j qnoha ajd3x jobdj disabled:opacity-50 disabled:pointer-events-none"

                        placeholder="Confirm new password"

                      />

                      <button

                        type="button"

                        className="abuy9 aimp4 inline-flex lp3ls items-center my9gz yymkp at2zb edpyz pm6ks mak94 ve4ck bni17 pucrg disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden soa63"

                      >

                        Save changes

                      </button>

                    </div>

                  </div>

                  {/* End Input */}

                </div>

              </div>

              {/* End List Item */}



              {/* List Item */}

              <div className="p0vwr fkl1d r4caq mjfwa hl34b o1znl aqdwg">

                <div className="flex g86xu items-center haw2c">

                  <div className="t6ue9">

                    <span className="block at2zb yymkp c4t4j">

                      Two-factor authentication

                    </span>

                    <span className="block yymkp f1ztf">

                      <span className="text-[13px]">

                        Add a layer of security. Require a code in addition to your

                        password.

                      </span>

                    </span>

                  </div>



                  <button

                    type="button"

                    className="offh6 at2zb yymkp c4t4j bz0ic ti70c carpj a8v2i focus:outline-hidden"

                    data-hs-overlay="#hs-pro-shn2fam"

                    aria-expanded="false"

                  >

                    Turn\ on

                  </button>

                </div>

              </div>

              {/* End List Item */}



              {/* List Item */}

              <div className="p0vwr fkl1d r4caq mjfwa hl34b o1znl aqdwg">

                <div className="flex g86xu items-center haw2c">

                  <div className="t6ue9">

                    <span className="block at2zb yymkp c4t4j">

                      Deactivate your account

                    </span>

                    <span className="block yymkp f1ztf">

                      <span className="text-[13px]">

                        This will immediately delete all of your data. This action is

                        not reversible, so please continue with caution.

                      </span>

                    </span>

                  </div>



                  <button

                    type="button"

                    className="offh6 at2zb yymkp gwcbr carpj a8v2i focus:outline-hidden"

                    data-hs-overlay="#hs-pro-chhdl"

                    aria-expanded="false"

                  >

                    Deactivate

                  </button>

                </div>

              </div>

              {/* End List Item */}

            </div>

          </div>

          {/* End Content */}

        </div>

        {/* End Layout */}

      </div>

    </main>

  );

};



export default PersonalInfo;


