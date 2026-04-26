"use client";

// **ReviewAndPay**.tsx

import React, { useEffect } from "react";

import "/public/css/obfuscated.min.css";

import "/public/css/apexcharts.css";

import "/public/css/ReviewAndPay.css";



const ReviewAndPay: React.FC = () => {

  useEffect(() => {

    // Load external JS files

    const scripts = [

      "/public/js/floating-ui.core.umd.min.js",

      "/public/js/floating-ui.dom.umd.min.js",

      "/public/js/index.js",

      "/public/js/clipboard.min.js",

      "/public/js/hs-copy-clipboard-helper.js",

      "/public/js/hs-unavailable-color-themes.js",

      "/public/js/app.js",

    ];



    scripts.forEach((src) => {

      const script = document.createElement("script");

      script.src = src;

      script.async = true;

      document.body.appendChild(script);

    });



    // Initialize HS Select components if available

    if (window.HSSelect) {

      const selectElements = document.querySelectorAll('[data-hs-select]');

      selectElements.forEach((el) => {

        // HSSelect auto-initialization would happen here

      });

    }

  }, []);



  return (

    <>

      {/* ========== HEADER ========== */}

      <header className="flex flex-wrap c41c0 md:flex-nowrap hh3zb xbrjb">

        <div className="o3m6v tex4h hfud4 pjr9t o1yno d8ttz items-center w-full mx-auto dvh79 cti9j gwqpr c4mnv">

          <div className="ed9df uj5nx">

            <div className="flex items-center jdzig">

              {/* Logo */}

              <a

                aria-label="Preline"

                className="flex-none y9dku taweu inline-block ctc9x focus:outline-hidden d8pr2"

                href="/home"

              >

                <svg

                  className="rydhd h-auto"

                  fill="none"

                  height="32"

                  viewBox="0 0 116 32"

                  width="116"

                  xmlns="http://www.w3.org/2000/svg"

                >

                  <path

                    className="np124"

                    d="M33.5696 30.8182V11.3182H37.4474V13.7003H37.6229C37.7952 13.3187 38.0445 12.9309 38.3707 12.5369C38.7031 12.1368 39.134 11.8045 39.6634 11.5398C40.1989 11.2689 40.8636 11.1335 41.6577 11.1335C42.6918 11.1335 43.6458 11.4044 44.5199 11.946C45.3939 12.4815 46.0926 13.291 46.6158 14.3743C47.139 15.4515 47.4006 16.8026 47.4006 18.4276C47.4006 20.0095 47.1451 21.3452 46.6342 22.4347C46.1295 23.518 45.4401 24.3397 44.5661 24.8999C43.6982 25.4538 42.7256 25.7308 41.6484 25.7308C40.8852 25.7308 40.2358 25.6046 39.7003 25.3523C39.1709 25.0999 38.737 24.7829 38.3984 24.4013C38.0599 24.0135 37.8014 23.6226 37.6229 23.2287H37.5028V30.8182H33.5696ZM37.4197 18.4091C37.4197 19.2524 37.5367 19.9879 37.7706 20.6158C38.0045 21.2436 38.343 21.733 38.7862 22.0838C39.2294 22.4285 39.768 22.6009 40.402 22.6009C41.0421 22.6009 41.5838 22.4254 42.027 22.0746C42.4702 21.7176 42.8056 21.2251 43.0334 20.5973C43.2673 19.9633 43.3842 19.2339 43.3842 18.4091C43.3842 17.5904 43.2704 16.8703 43.0426 16.2486C42.8149 15.6269 42.4794 15.1406 42.0362 14.7898C41.593 14.4389 41.0483 14.2635 40.402 14.2635C39.7618 14.2635 39.2202 14.4328 38.777 14.7713C38.34 15.1098 38.0045 15.59 37.7706 16.2116C37.5367 16.8333 37.4197 17.5658 37.4197 18.4091ZM49.2427 25.5V11.3182H53.0559V13.7926H53.2037C53.4622 12.9124 53.8961 12.2476 54.5055 11.7983C55.1149 11.3428 55.8166 11.1151 56.6106 11.1151C56.8076 11.1151 57.02 11.1274 57.2477 11.152C57.4754 11.1766 57.6755 11.2105 57.8478 11.2536V14.7436C57.6632 14.6882 57.4077 14.639 57.0815 14.5959C56.7553 14.5528 56.4567 14.5312 56.1859 14.5312C55.6073 14.5312 55.0903 14.6574 54.6348 14.9098C54.1854 15.156 53.8284 15.5007 53.5638 15.9439C53.3052 16.3871 53.176 16.898 53.176 17.4766V25.5H49.2427ZM64.9043 25.777C63.4455 25.777 62.1898 25.4815 61.1373 24.8906C60.0909 24.2936 59.2845 23.4503 58.7182 22.3608C58.1519 21.2652 57.8688 19.9695 57.8688 18.4737C57.8688 17.0149 58.1519 15.7346 58.7182 14.6328C59.2845 13.531 60.0816 12.6723 61.1096 12.0568C62.1437 11.4413 63.3563 11.1335 64.7474 11.1335C65.683 11.1335 66.5539 11.2843 67.3603 11.5859C68.1728 11.8814 68.8806 12.3277 69.4839 12.9247C70.0932 13.5218 70.5672 14.2727 70.9057 15.1776C71.2443 16.0762 71.4135 17.1288 71.4135 18.3352V19.4155H59.4384V16.978H67.7111C67.7111 16.4117 67.588 15.91 67.3418 15.473C67.0956 15.036 66.754 14.6944 66.317 14.4482C65.8861 14.1958 65.3844 14.0696 64.812 14.0696C64.2149 14.0696 63.6856 14.2081 63.2239 14.4851C62.7684 14.7559 62.4114 15.1222 62.1529 15.5838C61.8944 16.0393 61.762 16.5471 61.7559 17.1072V19.4247C61.7559 20.1264 61.8851 20.7327 62.1437 21.2436C62.4083 21.7545 62.7807 22.1484 63.2608 22.4254C63.741 22.7024 64.3103 22.8409 64.9689 22.8409C65.406 22.8409 65.8061 22.7794 66.1692 22.6562C66.5324 22.5331 66.8432 22.3485 67.1018 22.1023C67.3603 21.8561 67.5572 21.5545 67.6927 21.1974L71.3304 21.4375C71.1458 22.3116 70.7672 23.0748 70.1948 23.7273C69.6285 24.3736 68.896 24.8783 67.9974 25.2415C67.1048 25.5985 66.0738 25.777 64.9043 25.777ZM77.1335 6.59091V25.5H73.2003V6.59091H77.1335ZM79.5043 25.5V11.3182H83.4375V25.5H79.5043ZM81.4801 9.49006C80.8954 9.49006 80.3937 9.29616 79.9752 8.90838C79.5628 8.51444 79.3566 8.04356 79.3566 7.49574C79.3566 6.95407 79.5628 6.48935 79.9752 6.10156C80.3937 5.70762 80.8954 5.51065 81.4801 5.51065C82.0649 5.51065 82.5635 5.70762 82.9759 6.10156C83.3944 6.48935 83.6037 6.95407 83.6037 7.49574C83.6037 8.04356 83.3944 8.51444 82.9759 8.90838C82.5635 9.29616 82.0649 9.49006 81.4801 9.49006ZM89.7415 17.3011V25.5H85.8083V11.3182H89.5569V13.8203H89.723C90.037 12.9955 90.5632 12.343 91.3019 11.8629C92.0405 11.3767 92.9361 11.1335 93.9887 11.1335C94.9735 11.1335 95.8322 11.349 96.5647 11.7798C97.2971 12.2107 97.8665 12.8262 98.2728 13.6264C98.679 14.4205 98.8821 15.3684 98.8821 16.4702V25.5H94.9489V17.1719C94.9551 16.304 94.7335 15.6269 94.2841 15.1406C93.8348 14.6482 93.2162 14.402 92.4283 14.402C91.8989 14.402 91.4311 14.5159 91.0249 14.7436C90.6248 14.9714 90.3109 15.3037 90.0831 15.7408C89.8615 16.1716 89.7477 16.6918 89.7415 17.3011ZM107.665 25.777C106.206 25.777 104.951 25.4815 103.898 24.8906C102.852 24.2936 102.045 23.4503 101.479 22.3608C100.913 21.2652 100.63 19.9695 100.63 18.4737C100.63 17.0149 100.913 15.7346 101.479 14.6328C102.045 13.531 102.842 12.6723 103.87 12.0568C104.905 11.4413 106.117 11.1335 107.508 11.1335C108.444 11.1335 109.315 11.2843 110.121 11.5859C110.934 11.8814 111.641 12.3277 112.245 12.9247C112.854 13.5218 113.328 14.2727 113.667 15.1776C114.005 16.0762 114.174 17.1288 114.174 18.3352V19.4155H102.199V16.978H110.472C110.472 16.4117 110.349 15.91 110.103 15.473C109.856 15.036 109.515 14.6944 109.078 14.4482C108.647 14.1958 108.145 14.0696 107.573 14.0696C106.976 14.0696 106.446 14.2081 105.985 14.4851C105.529 14.7559 105.172 15.1222 104.914 15.5838C104.655 16.0393 104.523 16.5471 104.517 17.1072V19.4247C104.517 20.1264 104.646 20.7327 104.905 21.2436C105.169 21.7545 105.542 22.1484 106.022 22.4254C106.502 22.7024 107.071 22.8409 107.73 22.8409C108.167 22.8409 108.567 22.7794 108.93 22.6562C109.293 22.5331 109.604 22.3485 109.863 22.1023C110.121 21.8561 110.318 21.5545 110.454 21.1974L114.091 21.4375C113.907 22.3116 113.528 23.0748 112.956 23.7273C112.389 24.3736 111.657 24.8783 110.758 25.2415C109.866 25.5985 108.835 25.777 107.665 25.777Z"

                    fill="currentColor"

                  />

                  <path

                    className="q1i2z"

                    d="M1 29.5V16.5C1 9.87258 6.37258 4.5 13 4.5C19.6274 4.5 25 9.87258 25 16.5C25 23.1274 19.6274 28.5 13 28.5H12"

                    stroke="currentColor"

                    strokeWidth="2"

                  />

                  <path

                    className="q1i2z"

                    d="M5 29.5V16.66C5 12.1534 8.58172 8.5 13 8.5C17.4183 8.5 21 12.1534 21 16.66C21 21.1666 17.4183 24.82 13 24.82H12"

                    stroke="currentColor"

                    strokeWidth="2"

                  />

                  <circle className="np124" cx="13" cy="16.5214" fill="currentColor" r="5" />

                </svg>

              </a>

              {/* End Logo */}

              <div className="duiq5 b0msq">

                {/* Templates Dropdown */}

                <div className="hs-dropdown relative [--scope:window] [--auto-close:inside] inline-flex">

                  {/* Dropdown */}

                  {/* End Dropdown */}

                </div>

                {/* End Templates Dropdown */}

              </div>

            </div>

          </div>

          <div className="zg7pd mqy3x uj5nx flex r49qf">

            {/* Account Button Icon */}

            <a

              className="relative n0kov inline-flex lp3ls items-center jdzig nj29a c4t4j bnjlx focus:outline-hidden d298d"

              href="/cart"

            >

              <svg

                className="y6rh0 x215h -ms-1"

                fill="none"

                height="24"

                stroke="currentColor"

                strokeLinecap="round"

                strokeLinejoin="round"

                strokeWidth="2"

                viewBox="0 0 24 24"

                width="24"

                xmlns="http://www.w3.org/2000/svg"

              >

                <path d="m15 18-6-6 6-6" />

              </svg>

              <svg

                className="y6rh0 x215h"

                fill="none"

                height="24"

                stroke="currentColor"

                strokeLinecap="round"

                strokeLinejoin="round"

                strokeWidth="2"

                viewBox="0 0 24 24"

                width="24"

                xmlns="http://www.w3.org/2000/svg"

              >

                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />

                <path d="M3 6h18" />

                <path d="M16 10a4 4 0 0 1-8 0" />

              </svg>

              <span className="rfrdb">Back to Cart</span>

            </a>

            {/* End Account Button Icon */}

          </div>

          <div className="lpw3f fg3vz csy0u rogrs">

            {/* Breadcrumbs */}

            <ol className="flex yq846 items-center [counter-reset:list-item-1] offh6">

              <li className="wjqcz yxjoc inline-flex items-center ctc9x c4t4j text-[13px] before:content-[counter(list-item)'.'] before:[counter-increment:list-item] before:me-1">

                Checkout

                <svg

                  className="y6rh0 bz4xx xqxx6 duiq5 ctjdd n7lpx"

                  fill="none"

                  height="24"

                  stroke="currentColor"

                  strokeLinecap="round"

                  strokeLinejoin="round"

                  strokeWidth="2"

                  viewBox="0 0 24 24"

                  width="24"

                  xmlns="http://www.w3.org/2000/svg"

                >

                  <path d="m9 18 6-6-6-6" />

                </svg>

              </li>

              <li className="wjqcz yxjoc inline-flex items-center f1ztf text-[13px] before:content-[counter(list-item)'.'] before:[counter-increment:list-item] before:me-1">

                Review and Pay

                <svg

                  className="y6rh0 bz4xx xqxx6 duiq5 ctjdd n7lpx"

                  fill="none"

                  height="24"

                  stroke="currentColor"

                  strokeLinecap="round"

                  strokeLinejoin="round"

                  strokeWidth="2"

                  viewBox="0 0 24 24"

                  width="24"

                  xmlns="http://www.w3.org/2000/svg"

                >

                  <path d="m9 18 6-6-6-6" />

                </svg>

              </li>

              <li className="wjqcz yxjoc inline-flex items-center truncate f1ztf text-[13px] before:content-[counter(list-item)'.'] before:[counter-increment:list-item] before:me-1">

                <span className="truncate">Order confirmation</span>

              </li>

            </ol>

            {/* End Breadcrumbs */}

          </div>

        </div>

      </header>

      {/* ========== END HEADER ========== */}



      {/* ========== MAIN CONTENT ========== */}

      <main className="flex-1 flex flex-col" id="content">

        {/* Checkout */}

        <div className="flex-1 w-full o3m6v cti9j gwqpr c4mnv mx-auto">

          {/* Grid */}

          <div className="flex-1 tex4h da7vf uuht4">

            <div className="xt03d w9r31 lp0tv w0oxt vpcbk v4aka md:w-full u03v3">

              {/* Header */}

              <div className="njjrs">

                <h1 className="at2zb taweu c4t4j">Checkout as Guest</h1>

                <p className="liwkv yymkp f1ztf">

                  or

                  <a

                    className="yymkp c4t4j carpj a8v2i bz0ic focus:outline-hidden ti70c"

                    href="/login"

                  >

                    Log in

                  </a>

                  for faster checkout

                </p>

              </div>

              {/* End Header */}

              {/* Contact Details */}

              <div className="lulbn wfvkq e1azp apc4n y8a3d v77h5 u7zb2">

                <div className="space-y-3">

                  <h2 className="wgwtz at2zb c4t4j">Contact details</h2>

                  {/* Input */}

                  <div>

                    <label className="rfrdb" htmlFor="hs-pro-shchfem">

                      Email

                    </label>

                    <input

                      className="dvh79 cti9j block w-full s6i1l x3ljb edpyz rbu8c c4t4j qnoha ajd3x jobdj disabled:opacity-50 disabled:pointer-events-none"

                      id="hs-pro-shchfem"

                      placeholder="Email"

                      type="email"

                    />

                  </div>

                  {/* End Input */}

                  {/* Checkbox */}

                  <div className="flex items-center jdzig">

                    <input

                      className="y6rh0 x215h robkw fsj2t ftf66 cirj5 s7mjk jw8en qgcqn checked:bg-primary-checked checked:border-primary-checked disabled:opacity-50 disabled:pointer-events-none"

                      id="hs-pro-shchfen"

                      type="checkbox"

                    />

                    <label className="tmh37 yymkp f1ztf" htmlFor="hs-pro-shchfen">

                      Email me with news and others

                    </label>

                  </div>

                  {/* End Checkbox */}

                </div>

              </div>

              {/* End Contact Details */}

              {/* Shipping Address */}

              <div className="lulbn wfvkq e1azp apc4n y8a3d v77h5 u7zb2">

                <div className="space-y-3">

                  <h2 className="wgwtz at2zb c4t4j">Shipping address</h2>

                  {/* Input */}

                  <div>

                    <label className="rfrdb" htmlFor="hs-pro-shchfn">

                      Full name

                    </label>

                    <input

                      className="dvh79 cti9j block w-full s6i1l x3ljb edpyz rbu8c c4t4j qnoha ajd3x jobdj disabled:opacity-50 disabled:pointer-events-none"

                      id="hs-pro-shchfn"

                      placeholder="Full name"

                      type="text"

                    />

                  </div>

                  {/* End Input */}

                  {/* Select */}

                  <div className="relative">

                    <div className="hs-select relative">

                      <select

                        className="hidden"

                        data-hs-select='{

                    "placeholder": "",

                    "hasSearch": true,

                    "searchPlaceholder": "Country",

                    "searchClasses": "k85d4 utq7k aimp4 block w-full rbu8c robkw mjfwa edpyz c4t4j gzwp4 ajd3x jobdj",

                    "searchWrapperClasses": "mbl39 ltybu -mx-1 qyrcd bq7k1",

                    "toggleTag": "\<button type=\"button\" aria-expanded=\"false\"\>\<span class=\"flex \" data-icon\>\</span\>\<span class=\"c4t4j \" data-title\>\</span\>\</button\>",

                    "toggleClasses": "hs-select-disabled:pointer-events-none hs-select-disabled:opacity-50 relative dvh79 h2il3 nhp2m flex my9gz sqexa w-full cursor-pointer s6i1l mak94 x3ljb k0ser edpyz m4rra yymkp focus:outline-hidden ajd3x v02ii xyucr",

                    "dropdownClasses": "jh822 hripi i0yn8 v5pll space-y-0.5 hh3zb w-full overflow-hidden overflow-y-auto mbl39 mak94 bdwjq ictpa p6d5j [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:rounded-none [&::-webkit-scrollbar-track]:bg-scrollbar-track [&::-webkit-scrollbar-thumb]:bg-scrollbar-thumb",

                    "optionClasses": "hs-selected:bg-select-item-active abuy9 cti9j w-full yymkp l8tbu cursor-pointer o6yko edpyz focus:outline-hidden rpqlg",

                    "optionTemplate": "\<div\>\<div class=\"flex items-center \"\>\<div class=\"uuoi7 \" data-icon\>\</div\>\<div class=\"c4t4j \" data-title\>\</div\>\</div\>\</div\>",

                    "extraMarkup": "\<div class=\"absolute ue5ra u7uug cursor-pointer -translate-y-1/2 \"\>\<svg class=\"y6rh0 x215h f1ztf \" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"\>\<path d=\"m7 15 5 5 5-5\"/\>\<path d=\"m7 9 5-5 5 5\"/\>\</svg\>\</div\>",

                    "dropdownScope": "window",

                    "viewport": "#hs-pro-shchfct"

                  }'

                        style={{ display: "none" }}

                      >

                        <option value="">Choose</option>

                        <option

                          value="AF"

                          data-hs-select-option='{

                    "icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/af.png\" alt=\"Afghanistan\" /\>"

                  }'

                        >

                          Afghanistan

                        </option>

                        <option

                          value="AX"

                          data-hs-select-option='{

                    "icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/ax.png\" alt=\"Aland Islands\" /\>"

                  }'

                        >

                          Aland Islands

                        </option>

                        <option

                          value="AL"

                          data-hs-select-option='{

                    "icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/al.png\" alt=\"Albania\" /\>"

                  }'

                        >

                          Albania

                        </option>

                        <option

                          value="DZ"

                          data-hs-select-option='{

                    "icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/dz.png\" alt=\"Algeria\" /\>"

                  }'

                        >

                          Algeria

                        </option>

                        <option

                          value="AS"

                          data-hs-select-option='{

                    "icon": "\<img class=\"inline-block x215h nj29a \" src=\"../../assets/vendor/svg-country-flags/png100px/as.png\" alt=\"American Samoa\" /\>"

                  }'

                        >

                          American Samoa

                        </option>

                      </select>

                      <button

                        aria-expanded="false"

                        className="hs-select-disabled:pointer-events-none hs-select-disabled:opacity-50 relative dvh79 h2il3 nhp2m flex my9gz sqexa w-full cursor-pointer s6i1l mak94 x3ljb k0ser edpyz m4rra yymkp focus:outline-hidden ajd3x v02ii xyucr"

                        type="button"

                      >

                        <span className="flex" data-icon="">

                          <img

                            alt="United States of America"

                            className="inline-block x215h nj29a"

                            src="/public/images/us.png"

                          />

                        </span>

                        <span className="c4t4j truncate" data-title="">

                          United States of America

                        </span>

                      </button>

                      <div className="absolute ue5ra u7uug cursor-pointer -translate-y-1/2">

                        <svg

                          className="y6rh0 x215h f1ztf"

                          fill="none"

                          height="24"

                          stroke="currentColor"

                          strokeLinecap="round"

                          strokeLinejoin="round"

                          strokeWidth="2"

                          viewBox="0 0 24 24"

                          width="24"

                          xmlns="http://www.w3.org/2000/svg"

                        >

                          <path d="m7 15 5 5 5-5" />

                          <path d="m7 9 5-5 5 5" />

                        </svg>

                      </div>

                    </div>

                  </div>

                  {/* End Select */}

                  {/* Input */}

                  <div>

                    <label className="rfrdb" htmlFor="hs-pro-shchfad1">

                      Address 1

                    </label>

                    <input

                      className="dvh79 cti9j block w-full s6i1l x3ljb edpyz rbu8c c4t4j qnoha ajd3x jobdj disabled:opacity-50 disabled:pointer-events-none"

                      id="hs-pro-shchfad1"

                      placeholder="Address 1"

                      type="text"

                    />

                  </div>

                  {/* End Input */}

                  {/* Input */}

                  <div>

                    <label className="rfrdb" htmlFor="hs-pro-shchfad2">

                      Address 2 (optional)

                    </label>

                    <input

                      className="dvh79 cti9j block w-full s6i1l x3ljb edpyz rbu8c c4t4j qnoha ajd3x jobdj disabled:opacity-50 disabled:pointer-events-none"

                      id="hs-pro-shchfad2"

                      placeholder="Address 2"

                      type="text"

                    />

                  </div>

                  {/* End Input */}

                  {/* Input */}

                  <div>

                    <label className="rfrdb" htmlFor="hs-pro-shchfct">

                      City

                    </label>

                    <input

                      className="dvh79 cti9j block w-full s6i1l x3ljb edpyz rbu8c c4t4j qnoha ajd3x jobdj disabled:opacity-50 disabled:pointer-events-none"

                      id="hs-pro-shchfct"

                      placeholder="City"

                      type="text"

                    />

                  </div>

                  {/* End Input */}

                  {/* Grid */}

                  <div className="tex4h da7vf u7utu oskez">

                    {/* Input */}

                    <div>

                      <label className="rfrdb" htmlFor="hs-pro-shchfst">

                        State

                      </label>

                      <input

                        className="dvh79 cti9j block w-full s6i1l x3ljb edpyz rbu8c c4t4j qnoha ajd3x jobdj disabled:opacity-50 disabled:pointer-events-none"

                        id="hs-pro-shchfst"

                        placeholder="State"

                        type="text"

                      />

                    </div>

                    {/* End Input */}

                    {/* Input */}

                    <div>

                      <label className="rfrdb" htmlFor="hs-pro-shchfzc">

                        Zip code

                      </label>

                      <input

                        className="dvh79 cti9j block w-full s6i1l x3ljb edpyz rbu8c c4t4j qnoha ajd3x jobdj disabled:opacity-50 disabled:pointer-events-none"

                        id="hs-pro-shchfzc"

                        placeholder="Zip code"

                        type="text"

                      />

                    </div>

                    {/* End Input */}

                  </div>

                  {/* End Grid */}

                  {/* Input */}

                  <div>

                    <label className="rfrdb" htmlFor="hs-pro-shchfph">

                      Phone

                    </label>

                    <input

                      className="dvh79 cti9j block w-full s6i1l x3ljb edpyz rbu8c c4t4j qnoha ajd3x jobdj disabled:opacity-50 disabled:pointer-events-none"

                      id="hs-pro-shchfph"

                      placeholder="Phone"

                      type="text"

                    />

                  </div>

                  {/* End Input */}

                  {/* Checkbox */}

                  <div className="flex items-center my9gz">

                    <input

                      className="y6rh0 x215h robkw fsj2t ftf66 cirj5 s7mjk jw8en qgcqn checked:bg-primary-checked checked:border-primary-checked disabled:opacity-50 disabled:pointer-events-none"

                      id="hs-pro-shchstach"

                      type="checkbox"

                    />

                    <label className="yymkp f1ztf" htmlFor="hs-pro-shchstach">

                      Make this my default address

                    </label>

                  </div>

                  {/* End Checkbox */}

                </div>

              </div>

              {/* End Shipping Address */}

              {/* Shipping Method */}

              <div className="lulbn wfvkq e1azp apc4n y8a3d v77h5 u7zb2">

                <h2 className="a3olr at2zb c4t4j">Shipping method</h2>

                {/* Checkbox List */}

                <div className="space-y-2">

                  {/* Radio */}

                  <div className="flex flex-col osjzw">

                    <label

                      className="dvh79 cti9j w-full flex h7z6o s6i1l mak94 x3ljb edpyz yymkp"

                      htmlFor="hs-pro-esdo1"

                    >

                      <input

                        defaultChecked

                        className="y6rh0 x215h robkw fsj2t nj29a cirj5 s7mjk jw8en qgcqn checked:bg-primary-checked checked:border-primary-checked disabled:opacity-50 disabled:pointer-events-none"

                        id="hs-pro-esdo1"

                        name="hs-pro-esdo"

                        type="radio"

                      />

                      <span className="t6ue9">

                        <span className="yymkp c4t4j">2-4 working days</span>

                      </span>

                      <span className="ms-auto yymkp f1ztf">Free</span>

                    </label>

                  </div>

                  {/* End Radio */}

                  {/* Radio */}

                  <div className="flex flex-col osjzw">

                    <label

                      className="dvh79 cti9j w-full flex h7z6o s6i1l mak94 x3ljb edpyz yymkp"

                      htmlFor="hs-pro-esdo2"

                    >

                      <input

                        className="y6rh0 x215h robkw fsj2t nj29a cirj5 s7mjk jw8en qgcqn checked:bg-primary-checked checked:border-primary-checked disabled:opacity-50 disabled:pointer-events-none"

                        id="hs-pro-esdo2"

                        name="hs-pro-esdo"

                        type="radio"

                      />

                      <span className="t6ue9">

                        <span className="yymkp c4t4j">Sep 29</span>

                      </span>

                      <span className="ms-auto yymkp f1ztf">$9</span>

                    </label>

                  </div>

                  {/* End Radio */}

                  {/* Radio */}

                  <div className="flex flex-col osjzw">

                    <label

                      className="dvh79 cti9j w-full flex h7z6o s6i1l mak94 x3ljb edpyz yymkp"

                      htmlFor="hs-pro-esdo3"

                    >

                      <input

                        className="y6rh0 x215h robkw fsj2t nj29a cirj5 s7mjk jw8en qgcqn checked:bg-primary-checked checked:border-primary-checked disabled:opacity-50 disabled:pointer-events-none"

                        id="hs-pro-esdo3"

                        name="hs-pro-esdo"

                        type="radio"

                      />

                      <span className="t6ue9">

                        <span className="yymkp c4t4j">Nominated day</span>

                      </span>

                      <span className="ms-auto yymkp f1ztf">$10</span>

                    </label>

                  </div>

                  {/* End Radio */}

                </div>

                {/* End Checkbox List */}

              </div>

              {/* End Shipping Method */}

            </div>

            {/* End Col */}

            {/* Order Summary */}

            <div className="before:hidden md:before:block before:absolute before:inset-y-0 before:start-1/2 before:-z-1 before:w-full before:bg-background-1">

              <div className="szi1h lp0tv ylbo0 r4caq apc4n svuug f5ca6 p1mfc">

                <div className="w0u0z rcllz cg7gk md:w-full u03v3 md:ms-auto">

                  {/* Header */}

                  <div className="a3olr flex flex-wrap g86xu items-center my9gz">

                    <h5 className="at2zb c4t4j">Order summary</h5>

                    <a

                      className="at2zb yymkp c4t4j carpj a8v2i bz0ic focus:outline-hidden ti70c"

                      href="/cart"

                    >

                      Edit cart

                    </a>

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

                              <span className="ctc9x text-[13px] c4t4j">Free</span>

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

                            <span className="ctc9x text-[13px] c4t4j">$0</span>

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

                              <button

                                aria-expanded="false"

                                aria-haspopup="menu"

                                aria-label="Dropdown"

                                className="inline-flex items-center jdzig text-[13px] f1ztf carpj a8v2i oxpaq focus:outline-hidden rjy76 disabled:opacity-50 disabled:pointer-events-none"

                                id="hs-pro-shospcd"

                                type="button"

                              >

                                Enter code

                              </button>

                              {/* End Promo Code Button Icon */}

                              {/* Promo Code Dropdown */}

                              <div

                                aria-labelledby="hs-pro-shospcd"

                                aria-orientation="vertical"

                                className="hs-dropdown-menu transition-[opacity,margin] duration-[0.1ms] md:duration-[150ms] hs-dropdown-open:opacity-100 opacity-0 bfnb1 hidden nnhrf khfq6 mak94 apc4n vbvcb ictpa u2pfs before:absolute before:-top-4 before:start-0 before:w-full before:h-5"

                                role="menu"

                                tabIndex={-1}

                              >

                                <div className="ltybu">

                                  {/* Input Group */}

                                  <div>

                                    <label className="rfrdb" htmlFor="hs-pro-shchsetcpc">

                                      Promo code

                                    </label>

                                    <div className="w6a1b flex flex-row items-center robkw mak94 x3ljb edpyz">

                                      <div className="relative w-full">

                                        <input

                                          className="k85d4 utq7k aimp4 block w-full robkw ijai8 y9dku ox2o6 c4t4j gzwp4 u13cj n6389 disabled:opacity-50 disabled:pointer-events-none"

                                          id="hs-pro-shchsetcpc"

                                          placeholder="Promo code"

                                          type="text"

                                        />

                                      </div>

                                      <button

                                        className="k85d4 utq7k aimp4 offh6 ox2o6 at2zb s7mjk mak94 ijai8 y9dku u95cd focus:outline-hidden wkvdj disabled:opacity-50 disabled:pointer-events-none dark:text-primary-500 dark:hover:bg-primary-500/20 dark:focus:bg-primary-500/20"

                                        type="button"

                                      >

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

                  </div>

                  {/* End Order Summary Card */}

                  <div className="i2fgn xyz4m r4caq apc4n svuug hl34b o1znl aqdwg">

                    {/* Cart Items List */}

                    <div className="space-y-5">

                      {/* Item */}

                      <div className="flex haw2c">

                        <div className="relative">

                          <img

                            alt="Product Image"

                            className="y6rh0 cr96u aruvj fy2yn edpyz"

                            src="/public/images/photo-1699595749116-33a4a869503c"

                          />

                        </div>

                        <div className="t6ue9 flex flex-col">

                          <h4 className="yymkp c4t4j">Nike Air Force 1</h4>

                          <ul className="j9itz space-y-1">

                            <li className="m859b f1ztf">Color: White</li>

                            <li className="m859b f1ztf">Size: M</li>

                          </ul>

                          <p className="j9itz m859b f1ztf">

                            <span>Qty:</span>

                            <span>1</span>

                          </p>

                          <span className="j9itz yymkp c4t4j">$150</span>

                        </div>

                      </div>

                      {/* End Item */}

                      {/* Item */}

                      <div className="flex haw2c">

                        <div className="relative">

                          <img

                            alt="Product Image"

                            className="y6rh0 cr96u aruvj fy2yn edpyz"

                            src="/public/images/photo-1708443683334-1e41c52f33ac"

                          />

                        </div>

                        <div className="t6ue9 flex flex-col">

                          <h4 className="yymkp c4t4j">Camo Blend Jacket</h4>

                          <ul className="j9itz space-y-1">

                            <li className="m859b f1ztf">Color: Camo</li>

                            <li className="m859b f1ztf">Size: M</li>

                          </ul>

                          <p className="j9itz m859b f1ztf">

                            <span>Qty:</span>

                            <span>1</span>

                          </p>

                          <span className="j9itz">

                            <span className="yymkp f1ztf">

                              <s>$60</s>

                            </span>

                            <span className="yymkp pnjtm">$40</span>

                          </span>

                        </div>

                      </div>

                      {/* End Item */}

                      {/* Item */}

                      <div className="flex haw2c">

                        <div className="relative">

                          <img

                            alt="Product Image"

                            className="y6rh0 cr96u aruvj fy2yn edpyz"

                            src="/public/images/photo-1603218183500-7e1d62c3c679"

                          />

                        </div>

                        <div className="t6ue9 flex flex-col">

                          <h4 className="yymkp c4t4j">Mahabis Classic</h4>

                          <ul className="j9itz space-y-1">

                            <li className="m859b f1ztf">Color: White</li>

                            <li className="m859b f1ztf">Size: M</li>

                          </ul>

                          <p className="j9itz m859b f1ztf">

                            <span>Qty:</span>

                            <span>1</span>

                          </p>

                          <span className="j9itz yymkp c4t4j">$39</span>

                        </div>

                      </div>

                      {/* End Item */}

                    </div>

                    {/* End Cart Items List */}

                  </div>

                </div>

              </div>

            </div>

            {/* End Order Summary */}

          </div>

          {/* End Grid */}

        </div>

        {/* End Checkout */}

        {/* Footer */}

        <div className="qyrcd o6jzh dvh79 gw9cg r4caq mjfwa">

          <div className="w-full o3m6v cti9j gwqpr c4mnv mx-auto">

            {/* Grid */}

            <div className="zml5i w74tc flex g86xu items-center oskez">

              <div className="zg7pd h6lcm">

                <a

                  className="abuy9 aimp4 k3s9k inline-flex lp3ls items-center i220p at2zb yymkp c4t4j carpj a8v2i bz0ic focus:outline-hidden ti70c"

                  href="/cart"

                >

                  <svg

                    className="y6rh0 xqxx6"

                    fill="none"

                    height="24"

                    stroke="currentColor"

                    strokeLinecap="round"

                    strokeLinejoin="round"

                    strokeWidth="2"

                    viewBox="0 0 24 24"

                    width="24"

                    xmlns="http://www.w3.org/2000/svg"

                  >

                    <path d="m15 18-6-6 6-6" />

                  </svg>

                  Back

                </a>

              </div>

              {/* End Col */}

              <div className="t6ue9 ed9df r9xyu">

                {/* Progress Grid */}

                <div className="tex4h nt9ka items-center clqrk e378j">

                  <div>

                    <label className="rfrdb">Checkout</label>

                    {/* Progress */}

                    <div

                      aria-valuemax="100"

                      aria-valuemin="100"

                      aria-valuenow="100"

                      className="flex w-full khtwp ahypv ftf66 overflow-hidden"

                      role="progressbar"

                    >

                      <div

                        className="flex flex-col lp3ls ftf66 overflow-hidden pm6ks m859b cncwr rm4xc offh6 a38gk uglyd"

                        style={{ width: "100%" }}

                      />

                    </div>

                    {/* End Progress */}

                  </div>

                  {/* End Col */}

                  <div>

                    <label className="rfrdb">Review and Pay</label>

                    {/* Progress */}

                    <div

                      aria-valuemax="100"

                      aria-valuemin="100"

                      aria-valuenow="0"

                      className="flex w-full khtwp ahypv ftf66 overflow-hidden"

                      role="progressbar"

                    >

                      <div

                        className="flex flex-col lp3ls ftf66 overflow-hidden pm6ks m859b cncwr rm4xc offh6 a38gk uglyd"

                        style={{ width: "0%" }}

                      />

                    </div>

                    {/* End Progress */}

                  </div>

                  {/* End Col */}

                  <div>

                    <label className="rfrdb">Order confirmation</label>

                    {/* Progress */}

                    <div

                      aria-valuemax="100"

                      aria-valuemin="100"

                      aria-valuenow="0"

                      className="flex w-full khtwp ahypv ftf66 overflow-hidden"

                      role="progressbar"

                    >

                      <div

                        className="flex flex-col lp3ls ftf66 overflow-hidden pm6ks m859b cncwr rm4xc offh6 a38gk uglyd"

                        style={{ width: "0%" }}

                      />

                    </div>

                    {/* End Progress */}

                  </div>

                </div>

                {/* End Progress Grid */}

              </div>

              {/* End Col */}

              <div className="lpw3f flex r49qf">

                <a

                  className="abuy9 aimp4 inline-flex lp3ls items-center jdzig yymkp at2zb edpyz z0w76 mak94 dzdw5 cncwr wqd6j disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden cw5w5"

                  href="/review-and-pay"

                >

                  Continue

                  <svg

                    className="y6rh0 xqxx6"

                    fill="none"

                    height="24"

                    stroke="currentColor"

                    strokeLinecap="round"

                    strokeLinejoin="round"

                    strokeWidth="2"

                    viewBox="0 0 24 24"

                    width="24"

                    xmlns="http://www.w3.org/2000/svg"

                  >

                    <path d="m9 18 6-6-6-6" />

                  </svg>

                </a>

              </div>

              {/* End Col */}

            </div>

            {/* End Grid */}

          </div>

        </div>

        {/* End Footer */}

      </main>

      {/* ========== END MAIN CONTENT ========== */}

    </>

  );

};



export default ReviewAndPay;


