"use client";

// **CheckoutNotLoggedIn**.tsx

import React, { useEffect } from "react";

import "/public/css/obfuscated.min.css";

import "/public/css/apexcharts.css";

import "/public/css/CheckoutNotLoggedIn.css";



const CheckoutNotLoggedIn: React.FC = () => {

  useEffect(() => {

    // External JS injection

    const script1 = document.createElement("script");

    script1.src = "/public/js/index.js";

    script1.async = true;



    const script2 = document.createElement("script");

    script2.src = "/public/js/clipboard.min.js";

    script2.async = true;



    const script3 = document.createElement("script");

    script3.src = "/public/js/hs-copy-clipboard-helper.js";

    script3.async = true;



    const script4 = document.createElement("script");

    script4.src = "/public/js/hs-unavailable-color-themes.js";

    script4.async = true;



    const script5 = document.createElement("script");

    script5.src = "/public/js/app.js";

    script5.async = true;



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



    document.body.appendChild(script1);

    document.body.appendChild(script2);

    document.body.appendChild(script3);

    document.body.appendChild(script4);

    document.body.appendChild(script5);

    document.body.appendChild(inlineScript1);

    document.body.appendChild(inlineScript2);

    document.body.appendChild(inlineScript3);

    document.body.appendChild(inlineScript4);

    document.body.appendChild(inlineScript5);



    return () => {

      document.body.removeChild(script1);

      document.body.removeChild(script2);

      document.body.removeChild(script3);

      document.body.removeChild(script4);

      document.body.removeChild(script5);

      document.body.removeChild(inlineScript1);

      document.body.removeChild(inlineScript2);

      document.body.removeChild(inlineScript3);

      document.body.removeChild(inlineScript4);

      document.body.removeChild(inlineScript5);

    };

  }, []);



  return (

    <main id="content" className="mcp9t brxzg">

      <div className="szi1h pdpfl w-full max-w-[85rem] cti9j gwqpr c4mnv mx-auto">

        <div className="w-full tj08a mx-auto">

          <div className="space-y-10">

            {/* Guest Checkout Details */}

            <div className="space-y-8">

              <div className="rm4xc">

                <h2 className="at2zb taweu c4t4j">Guest checkout</h2>

                <p className="liwkv yymkp f1ztf">

                  If you like, you can save your details at the next step to save

                  time\ on future purchases

                </p>

              </div>

              <a

                className="dvh79 cti9j relative w-full inline-flex lp3ls items-center i220p rbu8c at2zb edpyz s6i1l mak94 x3ljb k0ser cirj5 dduyg disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden usqtq"

                href="/cart"

              >

                Continue as Guest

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

                  <path d="m9 18 6-6-6-6"></path>

                </svg>

              </a>

            </div>

            {/* End Guest Checkout Details */}

            <div className="rydhd stpxn mx-auto gffh2"></div>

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

                    <label

                      htmlFor="hs-pro-shlgfemch"

                      className="text-[13px] f1ztf"

                    >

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

                <a

                  className="dvh79 cti9j relative w-full inline-flex lp3ls items-center i220p rbu8c at2zb edpyz s6i1l mak94 x3ljb k0ser cirj5 dduyg disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden usqtq"

                  href="/create-account"

                >

                  Create account

                </a>

                <div className="rm4xc">

                  <p className="m859b f1ztf">

                    Create your account - save your details to shop more comfortably

                    and track your orders with ease.

                  </p>

                </div>

              </div>

            </div>

            {/* End Log In Details */}

          </div>

        </div>

      </div>

    </main>

  );

};



export default CheckoutNotLoggedIn;


