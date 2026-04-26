"use client";

// **OrderCheckup**.tsx

import React, { useEffect } from "react";

import "/public/css/obfuscated.min.css";

import "/public/css/apexcharts.css";

import "/public/css/OrderCheckup.css";



const OrderCheckup: React.FC = () => {

  useEffect(() => {

    // External JS injection

    const scriptHSTheme = document.createElement("script");

    scriptHSTheme.src = "/public/js/hs-unavailable-color-themes.js";

    scriptHSTheme.async = true;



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



    document.body.appendChild(scriptHSTheme);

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



    return () => {

      document.body.removeChild(scriptHSTheme);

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

    };

  }, []);



  return (

    <main id="content" className="mcp9t brxzg">

      <div className="szi1h pdpfl w-full max-w-[85rem] cti9j gwqpr c4mnv mx-auto">

        <div className="w-full tj08a mx-auto">

          {/* Heading */}

          <div className="wfvkq rm4xc">

            <h1 className="at2zb c4t4j">My Orders</h1>

          </div>

          {/* End Heading */}



          <div className="e1azp mjfwa">

            <div className="-mx-2">

              {/* Nav Tab */}

              <nav

                className="flex g26qa w-full"

                aria-label="Tabs"

                role="tablist"

                aria-orientation="horizontal"

              >

                <button

                  type="button"

                  className="hs-tab-active:after:bg-secondary hs-tab-active:text-foreground o8oua k85d4 wgwtz relative w-full inline-flex lp3ls items-center my9gz bnjlx f1ztf cihbd yymkp edpyz disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden d298d after:absolute after:-bottom-2 after:inset-x-2 after:z-10 after:h-0.5 after:pointer-events-none"

                  id="hs-pro-tabs-shao-item-returning-customer"

                  aria-selected="false"

                  data-hs-tab="#hs-pro-tabs-shao-returning-customer"

                  aria-controls="hs-pro-tabs-shao-returning-customer"

                  role="tab"

                >

                  Returning customer

                </button>

                <button

                  type="button"

                  className="hs-tab-active:after:bg-secondary hs-tab-active:text-foreground o8oua k85d4 wgwtz relative w-full inline-flex lp3ls items-center my9gz bnjlx f1ztf cihbd yymkp edpyz disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden d298d after:absolute after:-bottom-2 after:inset-x-2 after:z-10 after:h-0.5 after:pointer-events-none active"

                  id="hs-pro-tabs-shao-item-track-order"

                  aria-selected="true"

                  data-hs-tab="#hs-pro-tabs-shao-track-order"

                  aria-controls="hs-pro-tabs-shao-track-order"

                  role="tab"

                >

                  Track your order

                </button>

              </nav>

              {/* End Nav Tab */}

            </div>

          </div>



          {/* Tab Content */}

          <div

            id="hs-pro-tabs-shao-returning-customer"

            className="hidden"

            role="tabpanel"

            aria-labelledby="hs-pro-tabs-shao-item-returning-customer"

          >

            <div className="wxvhl">

              {/* Log In Details */}

              <div className="space-y-8">

                <div className="rm4xc">

                  <h2 className="at2zb taweu c4t4j">Log In</h2>

                </div>



                <div className="space-y-3">

                  {/* Input */}

                  <div>

                    <label htmlFor="hs-pro-shlgfem" className="rfrdb">

                      Email

                    </label>



                    <input

                      id="hs-pro-shlgfem"

                      type="email"

                      className="dvh79 cti9j block w-full s6i1l x3ljb edpyz rbu8c c4t4j qnoha ajd3x jobdj disabled:opacity-50 disabled:pointer-events-none"

                      placeholder="Email"

                    />

                  </div>

                  {/* End Input */}



                  {/* Input */}

                  <div>

                    <label htmlFor="hs-pro-shlgfps" className="rfrdb">

                      Password

                    </label>



                    <div className="relative">

                      <input

                        id="hs-pro-shlgfps"

                        type="password"

                        className="dvh79 cti9j block w-full s6i1l x3ljb edpyz rbu8c c4t4j qnoha ajd3x jobdj disabled:opacity-50 disabled:pointer-events-none"

                        placeholder="Password"

                      />

                      <button

                        type="button"

                        data-hs-toggle-password='{"target": "#hs-pro-shlgfps"}'

                        className="absolute psxec m8htk flex items-center le4bh aimp4 cursor-pointer n7lpx z2z3a focus:outline-hidden ti70c"

                      >

                        <svg

                          className="y6rh0 xqxx6"

                          xmlns="http://www.w3.org/2000/svg"

                          width="16"

                          height="16"

                          fill="currentColor"

                          viewBox="0 0 16 16"

                        >

                          <path

                            className="hs-password-active:hidden"

                            d="M13.359 11.238C15.06 9.72 16 8 16 8s-3-5.5-8-5.5a7.028 7.028 0 0 0-2.79.588l.77.771A5.944 5.944 0 0 1 8 3.5c2.12 0 3.879 1.168 5.168 2.457A13.134 13.134 0 0 1 14.828 8c-.058.087-.122.183-.195.288-.335.48-.83 1.12-1.465 1.755-.165.165-.337.328-.517.486l.708.709z"

                          ></path>

                          <path

                            className="hs-password-active:hidden"

                            d="M11.297 9.176a3.5 3.5 0 0 0-4.474-4.474l.823.823a2.5 2.5 0 0 1 2.829 2.829l.822.822zm-2.943 1.299.822.822a3.5 3.5 0 0 1-4.474-4.474l.823.823a2.5 2.5 0 0 0 2.829 2.829z"

                          ></path>

                          <path

                            className="hs-password-active:hidden"

                            d="M3.35 5.47c-.18.16-.353.322-.518.487A13.134 13.134 0 0 0 1.172 8l.195.288c.335.48.83 1.12 1.465 1.755C4.121 11.332 5.881 12.5 8 12.5c.716 0 1.39-.133 2.02-.36l.77.772A7.029 7.029 0 0 1 8 13.5C3 13.5 0 8 0 8s.939-1.721 2.641-3.238l.708.709zm10.296 8.884-12-12 .708-.708 12 12-.708.708z"

                          ></path>

                          <path

                            className="hidden hs-password-active:block"

                            d="M16 8s-3-5.5-8-5.5S0 8 0 8s3 5.5 8 5.5S16 8 16 8zM1.173 8a13.133 13.133 0 0 1 1.66-2.043C4.12 4.668 5.88 3.5 8 3.5c2.12 0 3.879 1.168 5.168 2.457A13.133 13.133 0 0 1 14.828 8c-.058.087-.122.183-.195.288-.335.48-.83 1.12-1.465 1.755C11.879 11.332 10.119 12.5 8 12.5c-2.12 0-3.879-1.168-5.168-2.457A13.134 13.134 0 0 1 1.172 8z"

                          ></path>

                          <path

                            className="hidden hs-password-active:block"

                            d="M8 5.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM4.5 8a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0z"

                          ></path>

                        </svg>

                      </button>

                    </div>

                  </div>

                  {/* End Input */}



                  <div className="flex flex-wrap g86xu items-center oskez">

                    {/* Checkbox */}

                    <div className="flex items-center my9gz">

                      <input

                        type="checkbox"

                        className="y6rh0 x215h robkw fsj2t ftf66 cirj5 s7mjk jw8en qgcqn checked:bg-primary-checked checked:border-primary-checked disabled:opacity-50 disabled:pointer-events-none"

                        id="hs-pro-shlgfemch"

                      />

                      <label htmlFor="hs-pro-shlgfemch" className="text-[13px] f1ztf">

                        Remember me

                      </label>

                    </div>

                    {/* End Checkbox */}



                    <a

                      className="text-[13px] f1ztf carpj a8v2i bz0ic focus:outline-hidden ti70c"

                      href="/forgot-password"

                    >

                      Forgot your password?

                    </a>

                  </div>

                </div>



                <div className="space-y-4">

                  <button

                    type="button"

                    className="dvh79 cti9j w-full inline-flex lp3ls items-center my9gz rbu8c at2zb edpyz z0w76 mak94 dzdw5 cncwr wqd6j disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden cw5w5"

                  >

                    Log in

                  </button>

                </div>

              </div>

              {/* End Log In Details */}

            </div>

          </div>

          {/* End Tab Content */}



          {/* Tab Content */}

          <div

            id="hs-pro-tabs-shao-track-order"

            role="tabpanel"

            aria-labelledby="hs-pro-tabs-shao-item-track-order"

            className=""

          >

            <div className="wxvhl">

              {/* Order Check Details */}

              <div className="space-y-8">

                <div className="rm4xc">

                  <h2 className="at2zb taweu c4t4j">Enter order information</h2>

                </div>



                <div className="space-y-3">

                  <div>

                    <h3 className="wgwtz at2zb yymkp c4t4j">Lookep by</h3>



                    {/* Checkbox Grid */}

                    <div className="tex4h hfud4 oskez">

                      {/* Checkbox */}

                      <label

                        htmlFor="hs-pro-shtoflb1"

                        className="ltybu cvj0s m859b flex flex-col lp3ls items-center sm:text-[13px] rm4xc s6i1l k0ser mak94 x3ljb bax7d vo967 wtype cursor-pointer edpyz"

                      >

                        <input

                          type="radio"

                          id="hs-pro-shtoflb1"

                          className="hidden"

                          value="@@title"

                          name="hs-pro-shtoflb"

                        />

                        <svg

                          className="y6rh0 optiv mx-auto"

                          xmlns="http://www.w3.org/2000/svg"

                          width="24"

                          height="24"

                          viewBox="0 0 24 24"

                          fill="none"

                          stroke="currentColor"

                          strokeWidth="1.5"

                          strokeLinecap="round"

                          strokeLinejoin="round"

                        >

                          <rect width="14" height="20" x="5" y="2" rx="2" ry="2"></rect>

                          <path d="M12 18h.01"></path>

                        </svg>

                        <span className="block vbvcb">Phone\ number</span>

                      </label>

                      {/* End Checkbox */}



                      {/* Checkbox */}

                      <label

                        htmlFor="hs-pro-shtoflb2"

                        className="ltybu cvj0s m859b flex flex-col lp3ls items-center sm:text-[13px] rm4xc s6i1l k0ser mak94 x3ljb bax7d vo967 wtype cursor-pointer edpyz"

                      >

                        <input

                          type="radio"

                          id="hs-pro-shtoflb2"

                          className="hidden"

                          value="@@title"

                          name="hs-pro-shtoflb"

                          defaultChecked

                        />

                        <svg

                          className="y6rh0 optiv mx-auto"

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

                        <span className="block vbvcb">Order\ number</span>

                      </label>

                      {/* End Checkbox */}

                    </div>

                    {/* End Checkbox Grid */}

                  </div>



                  <div className="space-y-1.5">

                    {/* Input */}

                    <div>

                      <label htmlFor="hs-pro-shtofon" className="rfrdb">

                        Number

                      </label>



                      <input

                        id="hs-pro-shtofon"

                        type="text"

                        className="dvh79 cti9j block w-full s6i1l x3ljb edpyz rbu8c c4t4j qnoha ajd3x jobdj disabled:opacity-50 disabled:pointer-events-none"

                        placeholder="Number"

                      />

                    </div>

                    {/* End Input */}



                    <div className="hs-tooltip inline-block">

                      <button

                        type="button"

                        className="hs-tooltip-toggle m859b f1ztf carpj a8v2i focus:outline-hidden"

                      >

                        Where's my order\ number?

                      </button>

                      <span

                        className="hs-tooltip-content hs-tooltip-shown:opacity-100 hs-tooltip-shown:visible opacity-0 inline-block absolute l2ewm le4bh gjq9f k85d4 zqj33 n7c39 mak94 sgbfs m859b hq333 edpyz"

                        role="tooltip"

                      >

                        Your order\ number can be found at the top of the email

                        confirmation you received at time of purchase.

                      </span>

                    </div>

                  </div>



                  {/* Input */}

                  <div>

                    <label htmlFor="hs-pro-shtofem" className="rfrdb">

                      Email

                    </label>



                    <input

                      id="hs-pro-shtofem"

                      type="email"

                      className="dvh79 cti9j block w-full s6i1l x3ljb edpyz rbu8c c4t4j qnoha ajd3x jobdj disabled:opacity-50 disabled:pointer-events-none"

                      placeholder="Email"

                    />

                  </div>

                  {/* End Input */}



                  {/* Input */}

                  <div>

                    <label htmlFor="hs-pro-shtofsz" className="rfrdb">

                      Shipping Zip Code

                    </label>



                    <input

                      id="hs-pro-shtofsz"

                      type="text"

                      className="dvh79 cti9j block w-full s6i1l x3ljb edpyz rbu8c c4t4j qnoha ajd3x jobdj disabled:opacity-50 disabled:pointer-events-none"

                      placeholder="Shipping Zip Code"

                    />

                  </div>

                  {/* End Input */}

                </div>



                <div className="space-y-4">

                  <a

                    className="dvh79 cti9j w-full inline-flex lp3ls items-center my9gz rbu8c at2zb edpyz z0w76 mak94 dzdw5 cncwr wqd6j disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden cw5w5"

                    href="/order-checkup"

                  >

                    Submit

                  </a>



                  <a

                    className="dvh79 cti9j relative w-full inline-flex lp3ls items-center i220p rbu8c at2zb edpyz s6i1l mak94 x3ljb k0ser cirj5 dduyg disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden usqtq"

                    href="/create-account"

                  >

                    Create account

                  </a>



                  <div className="rm4xc">

                    <p className="m859b f1ztf">

                      Create your account now to access your online orders, receipts,

                      and check all your purchases from Preline stores.

                    </p>

                  </div>

                </div>

              </div>

              {/* End Order Check Details */}

            </div>

          </div>

          {/* End Tab Content */}

        </div>

      </div>

    </main>

  );

};



export default OrderCheckup;


