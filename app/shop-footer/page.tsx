"use client";

import React, { useEffect } from "react";

import "/public/css/obfuscated.min.css";

import "/public/css/apexcharts.css";

import "/public/css/ShopFooter.css";



const ShopFooter: React.FC = () => {

  useEffect(() => {

    // External JS files to inject

    const scriptUrls = [

      "/public/js/hs-unavailable-color-themes.js",

      "/public/js/index.js",

      "/public/js/floating-ui.core.umd.min.js",

      "/public/js/floating-ui.dom.umd.min.js",

      "/public/js/clipboard.min.js",

      "/public/js/hs-copy-clipboard-helper.js",

      "/public/js/app.js",

    ];



    scriptUrls.forEach((src) => {

      const script = document.createElement("script");

      script.src = src;

      script.async = true;

      document.body.appendChild(script);

    });



    // Theme generation and initialization logic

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

        default: "blue",

        harvest: "amber",

        retro: "fuchsia",

        ocean: "cyan",

        autumn: "yellow",

        moon: "gray",

        bubblegum: "pink",

        cashmere: "mauve",

        olive: "avocado",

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



            if (excludes["*"]) result.push(...excludes["*"]);



            for (const [key_j, value_j] of Object.entries(excludes)) {

              if (key_j !== "*" && pathname.includes(key_j))

                result.push(...(value_j as string[]));

            }



            reducedThemes = result;

            break;

          }

        }

      }



      const colorTheme = localStorage.getItem("hs-clipboard-theme");

      const font = localStorage.getItem("hs-clipboard-font");

      const brand = localStorage.getItem("hs-clipboard-brand");

      const html = document.querySelector("html");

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

      const isIncludedUrl = accessibleFilePathPatterns.some((pattern) =>

        currentUrl.includes(pattern)

      );



      if (isIncludedUrl) {

        (function () {

          const currentTheme =

            colorTheme && !reducedThemes.includes(colorTheme)

              ? colorTheme

              : defaultTheme;

          const currentBrand = brand || themesDefaults[currentTheme];



          console.log("Current Theme:", currentTheme);

          console.log("Current Brand:", brand, themesDefaults[currentTheme]);



          html?.setAttribute("data-theme", `theme-${currentTheme}`);

          html?.setAttribute("data-brand", currentBrand);



          generateVariables(currentTheme, currentBrand);

        })();



        (function () {

          const currentFont = font ?? defaultFont;

          html?.setAttribute("data-font", currentFont);

        })();

      }

    })();



    (function () {

      const html = document.querySelector("html");

      const isLightOrAuto =

        localStorage.getItem("hs_theme") === "light" ||

        (localStorage.getItem("hs_theme") === "auto" &&

          !window.matchMedia("(prefers-color-scheme: dark)").matches);

      const isDarkOrAuto =

        localStorage.getItem("hs_theme") === "dark" ||

        (localStorage.getItem("hs_theme") === "auto" &&

          window.matchMedia("(prefers-color-scheme: dark)").matches);



      if (isLightOrAuto && html?.classList.contains("dark"))

        html.classList.remove("dark");

      else if (isDarkOrAuto && html?.classList.contains("light"))

        html.classList.remove("light");

      else if (isDarkOrAuto && !html?.classList.contains("dark"))

        html?.classList.add("dark");

      else if (isLightOrAuto && !html?.classList.contains("light"))

        html?.classList.add("light");

    })();



    // Dark mode toggle initialization

    const darkModeButtons = document.querySelectorAll(

      '[data-hs-theme-click-value]'

    );

    darkModeButtons.forEach((btn) => {

      btn.addEventListener("click", () => {

        const value = btn.getAttribute("data-hs-theme-click-value");

        if (value === "dark") {

          document.documentElement.classList.add("dark");

          localStorage.setItem("hs_theme", "dark");

        } else if (value === "light") {

          document.documentElement.classList.remove("dark");

          localStorage.setItem("hs_theme", "light");

        }

      });

    });

  }, []);



  return (

    <footer className="mt-auto rvoqh r4caq qbzlc">

      <div className="w-full max-w-[85rem] mx-auto ei6q1 nirzj cti9j gwqpr c4mnv">

        <div className="njjrs flex flex-col oskez">

          <div className="b70oy">

            <label htmlFor="hs-pro-shfsei" className="block wgwtz at2zb c4t4j">

              Subscribe & get 10% off

            </label>



            <div className="flex items-center osjzw">

              <input

                id="hs-pro-shfsei"

                type="text"

                className="dvh79 cti9j block w-full robkw x3ljb edpyz rbu8c c4t4j qnoha ajd3x jobdj disabled:opacity-50 disabled:pointer-events-none"

                placeholder="Enter email address"

              />

              <button

                type="button"

                className="dvh79 cti9j offh6 inline-flex lp3ls items-center my9gz rbu8c at2zb edpyz pm6ks mak94 ve4ck bni17 pucrg disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden soa63"

              >

                Sign up

              </button>

            </div>

          </div>

        </div>



        <div className="tex4h da7vf u7utu c3uoj q3gap qyakg">

          <div>

            <h4 className="a3olr at2zb yymkp c4t4j">Help</h4>



            <ul className="tex4h space-y-2">

              <li>

                <a

                  className="yymkp f1ztf a8v2i lpc02 cihbd focus:outline-hidden jnkmc hj22m"

                  href="/empty-cart#"

                >

                  Help Center

                </a>

              </li>

              <li>

                <a

                  className="yymkp f1ztf a8v2i lpc02 cihbd focus:outline-hidden jnkmc hj22m"

                  href="/empty-cart#"

                >

                  FAQs

                </a>

              </li>

              <li>

                <a

                  className="yymkp f1ztf a8v2i lpc02 cihbd focus:outline-hidden jnkmc hj22m"

                  href="/empty-cart#"

                >

                  Subscription

                </a>

              </li>

              <li>

                <a

                  className="yymkp f1ztf a8v2i lpc02 cihbd focus:outline-hidden jnkmc hj22m"

                  href="/empty-cart#"

                >

                  Order Status

                </a>

              </li>

              <li>

                <a

                  className="yymkp f1ztf a8v2i lpc02 cihbd focus:outline-hidden jnkmc hj22m"

                  href="/empty-cart#"

                >

                  Returns & Exchanges

                </a>

              </li>

              <li>

                <a

                  className="yymkp f1ztf a8v2i lpc02 cihbd focus:outline-hidden jnkmc hj22m"

                  href="/empty-cart#"

                >

                  Contact Us

                </a>

              </li>

            </ul>

          </div>



          <div>

            <h4 className="a3olr at2zb yymkp c4t4j">Resources</h4>



            <ul className="tex4h space-y-2">

              <li>

                <a

                  className="yymkp f1ztf a8v2i lpc02 cihbd focus:outline-hidden jnkmc hj22m"

                  href="/empty-cart#"

                >

                  Gift Cards

                </a>

              </li>

              <li>

                <a

                  className="yymkp f1ztf a8v2i lpc02 cihbd focus:outline-hidden jnkmc hj22m"

                  href="/empty-cart#"

                >

                  Find a Store

                </a>

              </li>

              <li>

                <a

                  className="yymkp f1ztf a8v2i lpc02 cihbd focus:outline-hidden jnkmc hj22m"

                  href="/empty-cart#"

                >

                  Membership

                </a>

              </li>

            </ul>

          </div>



          <div>

            <h4 className="a3olr at2zb yymkp c4t4j">Company</h4>



            <ul className="tex4h space-y-2">

              <li>

                <a

                  className="yymkp f1ztf a8v2i lpc02 cihbd focus:outline-hidden jnkmc hj22m"

                  href="/empty-cart#"

                >

                  Newsroom

                </a>

              </li>

              <li>

                <a

                  className="yymkp f1ztf a8v2i lpc02 cihbd focus:outline-hidden jnkmc hj22m"

                  href="/empty-cart#"

                >

                  New features

                </a>

              </li>

              <li>

                <a

                  className="yymkp f1ztf a8v2i lpc02 cihbd focus:outline-hidden jnkmc hj22m"

                  href="/empty-cart#"

                >

                  Careers

                </a>

              </li>

              <li>

                <a

                  className="yymkp f1ztf a8v2i lpc02 cihbd focus:outline-hidden jnkmc hj22m"

                  href="/empty-cart#"

                >

                  Investors

                </a>

              </li>

              <li>

                <a

                  className="yymkp f1ztf a8v2i lpc02 cihbd focus:outline-hidden jnkmc hj22m"

                  href="/empty-cart#"

                >

                  Purpose

                </a>

              </li>

            </ul>

          </div>



          <div className="space-y-10">

            <div className="space-y-3">

              <button

                type="button"

                className="flex items-center i220p m4rra yymkp c4t4j oxpaq focus:outline-hidden rjy76"

                data-hs-overlay="#hs-pro-shnlm"

                aria-expanded="false"

              >

                <svg

                  className="y6rh0 xqxx6"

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

                  <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path>

                  <circle cx="12" cy="10" r="3"></circle>

                </svg>

                Location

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

              </button>



              <button

                type="button"

                className="flex items-center i220p m4rra yymkp c4t4j oxpaq focus:outline-hidden rjy76"

                data-hs-overlay="#hs-pro-shnrsm"

                aria-expanded="false"

              >

                <svg

                  className="y6rh0 xqxx6"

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

                  <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path>

                  <path d="M2 12h20"></path>

                </svg>

                United Kingdom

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

              </button>



              <button

                type="button"

                className="flex items-center i220p m4rra yymkp c4t4j oxpaq focus:outline-hidden rjy76"

                data-hs-overlay="#hs-pro-shwrm"

                aria-expanded="false"

              >

                <svg

                  className="y6rh0 xqxx6"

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

                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>

                </svg>

                Send us feedback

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

              </button>

            </div>



            <div>

              <h4 className="at2zb yymkp c4t4j">Stay connected</h4>



              <div className="ljp3z qb57m space-x-4">

                <a

                  className="relative inline-block yymkp f1ztf a8v2i lpc02 cihbd focus:outline-hidden jnkmc hj22m"

                  href="/empty-cart#"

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

                    <rect

                      width="20"

                      height="20"

                      x="2"

                      y="2"

                      rx="5"

                      ry="5"

                    ></rect>

                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>

                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line>

                  </svg>

                  <span className="rfrdb">Instagram</span>

                </a>

                <a

                  className="relative inline-block yymkp f1ztf a8v2i lpc02 cihbd focus:outline-hidden jnkmc hj22m"

                  href="/empty-cart#"

                >

                  <svg

                    className="y6rh0 xqxx6"

                    width="48"

                    height="50"

                    viewBox="0 0 48 50"

                    fill="none"

                    xmlns="http://www.w3.org/2000/svg"

                  >

                    <path

                      d="M28.5665 20.7714L46.4356 0H42.2012L26.6855 18.0355L14.2931 0H0L18.7397 27.2728L0 49.0548H4.23464L20.6196 30.0087L33.7069 49.0548H48L28.5655 20.7714H28.5665ZM22.7666 27.5131L5.76044 3.18778H12.2646L42.2032 46.012H35.699L22.7666 27.5142V27.5131Z"

                      fill="currentColor"

                    ></path>

                  </svg>

                  <span className="rfrdb">X (Twitter)</span>

                </a>

                <a

                  className="relative inline-block yymkp f1ztf a8v2i lpc02 cihbd focus:outline-hidden jnkmc hj22m"

                  href="/empty-cart#"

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

                    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"></path>

                    <path d="m10 15 5-3-5-3z"></path>

                  </svg>

                  <span className="rfrdb">YouTube</span>

                </a>

              </div>

            </div>

          </div>

        </div>

      </div>

      <div className="w-full max-w-[85rem] pwc5m u3wpp mx-auto cti9j gwqpr c4mnv">

        <ul className="flex flex-wrap items-center offh6 oskez">

          <li className="inline-flex items-center relative m859b f1ztf jr33k qt51h last:after:hidden after:absolute after:top-1/2 after:end-0 after:inline-block after:size-[3px] after:bg-surface-3 after:rounded-full after:-translate-y-1/2">

            Â© 2026 Preline Labs.

          </li>

          <li className="inline-flex items-center relative m859b f1ztf jr33k qt51h last:after:hidden after:absolute after:top-1/2 after:end-0 after:inline-block after:size-[3px] after:bg-surface-3 after:rounded-full after:-translate-y-1/2">

            <a

              className="m859b f1ztf a8v2i lpc02 cihbd focus:outline-hidden jnkmc hj22m"

              href="/empty-cart#"

            >

              Terms

            </a>

          </li>

          <li className="inline-flex items-center relative m859b f1ztf jr33k qt51h last:after:hidden after:absolute after:top-1/2 after:end-0 after:inline-block after:size-[3px] after:bg-surface-3 after:rounded-full after:-translate-y-1/2">

            <a

              className="m859b f1ztf a8v2i lpc02 cihbd focus:outline-hidden jnkmc hj22m"

              href="/empty-cart#"

            >

              Privacy

            </a>

          </li>

          <li className="inline-flex items-center relative m859b f1ztf jr33k qt51h last:after:hidden after:absolute after:top-1/2 after:end-0 after:inline-block after:size-[3px] after:bg-surface-3 after:rounded-full after:-translate-y-1/2">

            <a

              className="m859b f1ztf a8v2i lpc02 cihbd focus:outline-hidden jnkmc hj22m"

              href="/empty-cart#"

            >

              Your Privacy Choices

            </a>

          </li>

          <li className="inline-flex items-center relative m859b f1ztf jr33k qt51h last:after:hidden after:absolute after:top-1/2 after:end-0 after:inline-block after:size-[3px] after:bg-surface-3 after:rounded-full after:-translate-y-1/2">

            <button

              type="button"

              className="hs-dark-mode-active:hidden flex hs-dark-mode items-center i220p yymkp f1ztf cihbd focus:outline-hidden hj22m"

              data-hs-theme-click-value="dark"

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

                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>

              </svg>

              <span className="rfrdb">Dark mode</span>

            </button>

            <button

              type="button"

              className="hs-dark-mode-active:flex hidden hs-dark-mode items-center i220p yymkp f1ztf cihbd focus:outline-hidden hj22m"

              data-hs-theme-click-value="light"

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

                <circle cx="12" cy="12" r="4"></circle>

                <path d="M12 2v2"></path>

                <path d="M12 20v2"></path>

                <path d="m4.93 4.93 1.41 1.41"></path>

                <path d="m17.66 17.66 1.41 1.41"></path>

                <path d="M2 12h2"></path>

                <path d="M20 12h2"></path>

                <path d="m6.34 17.66-1.41 1.41"></path>

                <path d="m19.07 4.93-1.41 1.41"></path>

              </svg>

              <span className="rfrdb">Light mode</span>

            </button>

          </li>

        </ul>

      </div>

    </footer>

  );

};



export default ShopFooter;


