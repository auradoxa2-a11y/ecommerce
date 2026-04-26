"use client";

//**OrderConfirmation**.tsx



import React, { useEffect } from "react";

import "/public/css/obfuscated.min.css";

import "/public/css/apexcharts.css";

import "/public/css/OrderConfirmation.css";



const OrderConfirmation: React.FC = () => {

  useEffect(() => {

    // Load external JS files

    const scripts = [

      "/public/js/index.js",

      "/public/js/clipboard.min.js",

      "/public/js/hs-copy-clipboard-helper.js",

      "/public/js/hs-unavailable-color-themes.js",

      "/public/js/confetti.browser.js",

      "/public/js/app.js",

    ];



    scripts.forEach((src) => {

      const script = document.createElement("script");

      script.src = src;

      script.async = true;

      document.body.appendChild(script);

    });



    // Initialize confetti effect

    if (window.confetti) {

      window.confetti({

        particleCount: 100,

        spread: 70,

        origin: {

          y: 0.6

        }

      });

    }

  }, []);



  return (

    <>

      {/* ========== HEADER ========== */}

      <header className="flex flex-wrap c41c0 md:flex-nowrap hh3zb xbrjb">

        <div className="o3m6v tex4h hfud4 o1yno d8ttz items-center w-full mx-auto dvh79 cti9j gwqpr c4mnv">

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

              <div className="duiq5 b0msq"></div>

            </div>

          </div>

          <div className="zg7pd mqy3x uj5nx flex r49qf">

            {/* Account Button Icon */}

            <a

              className="relative y6rh0 inline-flex lp3ls items-center my9gz jxr7s nj29a c4t4j bnjlx focus:outline-hidden d298d"

              href="https://preline.co/pro/shop/account.html"

            >

              <img

                alt="Avatar"

                className="y6rh0 uev8b nj29a"

                src="/public/images/photo-1659482633369-9fe69af50bfb"

              />

            </a>

            {/* End Account Button Icon */}

          </div>

        </div>

      </header>

      {/* ========== END HEADER ========== */}



      {/* ========== MAIN CONTENT ========== */}

      <main className="mcp9t brxzg flex-1 flex flex-col" id="content">

        <div className="szi1h pdpfl flex flex-col flex-1 w-full o3m6v cti9j gwqpr c4mnv mx-auto">

          {/* Grid */}

          <div className="flex-1 tex4h da7vf uuht4 aa412">

            {/* Order Confirmation */}

            <div className="vahht flex flex-col g86xu nuh62 lulbn wfvkq e1azp apc4n iq7bn iq7bn tcrg9">

              <div className="space-y-7">

                <h1 className="ctc9x btbr3 c4t4j">ðŸŽ‰ Order confirmed</h1>

                <div className="space-y-2">

                  <h2 className="at2zb c4t4j">Thank you for your order!</h2>

                  <p className="liwkv yymkp f1ztf">

                    Your order number is

                    <span className="ctc9x c4t4j">72813820</span>

                  </p>

                  <p className="vbvcb yymkp f1ztf">

                    An order confirmation has been sent to

                    <span className="ctc9x c4t4j">jamescollins@site.so</span>

                  </p>

                </div>

                {/* Button Group */}

                <div className="flex flex-wrap items-center osjzw">

                  <button

                    className="dvh79 cti9j inline-flex lp3ls items-center i220p yymkp at2zb edpyz s6i1l mak94 x3ljb k0ser cirj5 dduyg disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden usqtq"

                    type="button"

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

                      <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />

                      <path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6" />

                      <rect height="8" rx="1" width="12" x="6" y="14" />

                    </svg>

                    Print confirmation

                  </button>

                  <a

                    className="dvh79 cti9j inline-flex lp3ls items-center my9gz yymkp at2zb edpyz z0w76 mak94 dzdw5 cncwr wqd6j disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden cw5w5"

                    href="/home"

                  >

                    Continue shopping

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

                      <path d="m9 18 6-6-6-6" />

                    </svg>

                  </a>

                </div>

                {/* End Button Group */}

              </div>

              <div>

                <h2 className="ctc9x taweu c4t4j">What's next?</h2>

                {/* Vertical Steps */}

                <div className="kohus">

                  {/* Step Item */}

                  <div className="relative group y8a3d gjryt last:after:hidden after:absolute after:top-8 after:bottom-0 after:start-4 after:border-s after:border-line-2">

                    <div className="w-full flex qsqz9">

                      <span className="flex y6rh0 lp3ls items-center uev8b z0w76 mak94 dzdw5 cncwr yymkp ctc9x knnc2 nj29a">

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

                          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />

                          <circle cx="9" cy="7" r="4" />

                          <line x1="19" x2="19" y1="8" y2="14" />

                          <line x1="22" x2="16" y1="11" y2="11" />

                        </svg>

                      </span>

                      <div className="t6ue9 liwkv">

                        <h5 className="at2zb yymkp c4t4j">Order placed</h5>

                        <p className="m859b n7lpx">5 Feb, 9:03</p>

                      </div>

                    </div>

                  </div>

                  {/* End Step Item */}

                  {/* Step Item */}

                  <div className="relative group y8a3d gjryt last:after:hidden after:absolute after:top-8 after:bottom-0 after:start-4 after:border-s after:border-line-2">

                    <div className="w-full flex qsqz9">

                      <span className="flex y6rh0 lp3ls items-center uev8b s6i1l mak94 x3ljb yymkp ctc9x knnc2 k0ser nj29a">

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

                          <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />

                          <path d="M15 18H9" />

                          <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />

                          <circle cx="17" cy="18" r="2" />

                          <circle cx="7" cy="18" r="2" />

                        </svg>

                      </span>

                      <div className="t6ue9 liwkv">

                        <h5 className="at2zb yymkp c4t4j">Shipped</h5>

                      </div>

                    </div>

                  </div>

                  {/* End Step Item */}

                  {/* Step Item */}

                  <div className="relative group y8a3d gjryt last:after:hidden after:absolute after:top-8 after:bottom-0 after:start-4 after:border-s after:border-line-2">

                    <div className="w-full flex qsqz9">

                      <span className="flex y6rh0 lp3ls items-center uev8b s6i1l mak94 x3ljb yymkp ctc9x knnc2 k0ser nj29a">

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

                          <circle cx="12" cy="12" r="10" />

                          <polyline points="12 6 12 12 16 14" />

                        </svg>

                      </span>

                      <div className="t6ue9 liwkv">

                        <h5 className="at2zb yymkp c4t4j">Out for delivery</h5>

                      </div>

                    </div>

                  </div>

                  {/* End Step Item */}

                  {/* Step Item */}

                  <div className="relative group y8a3d gjryt last:after:hidden after:absolute after:top-8 after:bottom-0 after:start-4 after:border-s after:border-line-2">

                    <div className="w-full flex qsqz9">

                      <span className="flex y6rh0 lp3ls items-center uev8b s6i1l mak94 x3ljb yymkp ctc9x knnc2 k0ser nj29a">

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

                          <path d="M20 6 9 17l-5-5" />

                        </svg>

                      </span>

                      <div className="t6ue9 liwkv">

                        <h5 className="at2zb yymkp c4t4j">Delivered</h5>

                      </div>

                    </div>

                  </div>

                  {/* End Step Item */}

                </div>

                {/* End Vertical Steps */}

              </div>

              {/* Contact Info */}

              <div>

                <h2 className="wgwtz yymkp at2zb c4t4j">Need assistance?</h2>

                <div className="tex4h da7vf u7utu items-center osjzw">

                  <div>

                    <p className="yymkp f1ztf">Ask our customer service</p>

                    <p className="yymkp f1ztf">Mon to Sun, 5 am to 8 pm PT</p>

                  </div>

                  <div className="bdcvt">

                    <a

                      className="inline-flex lp3ls items-center jdzig at2zb yymkp c4t4j carpj a8v2i bz0ic focus:outline-hidden ti70c"

                      href="https://preline.co/pro/shop/help.html"

                    >

                      Contact us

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

                        <path d="m9 18 6-6-6-6" />

                      </svg>

                    </a>

                  </div>

                </div>

              </div>

              {/* End Contact Info */}

            </div>

            {/* End Order Confirmation */}

            {/* Order Summary */}

            <div className="md:w-full q8v4j u03v3 md:ms-auto">

              {/* Header */}

              <div className="a3olr flex flex-wrap g86xu items-center my9gz">

                <h5 className="at2zb c4t4j">Your order</h5>

                <span className="dg39k u5noc qzae2 inline-flex items-center i220p m859b at2zb nj29a mak94 krxv5 qn8tw k73c1 dark:border-green-500/20 dark:bg-green-500/10 dark:text-green-500">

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

                    <path d="M20 6 9 17l-5-5" />

                  </svg>

                  Paid

                </span>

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

                        <span className="ctc9x text-[13px] c4t4j">$0</span>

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

              <div className="i2fgn xyz4m r4caq mjfwa hl34b o1znl aqdwg">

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

            {/* End Order Summary */}

          </div>

          {/* End Grid */}

        </div>

      </main>

      {/* ========== END MAIN CONTENT ========== */}

    </>

  );

};



export default OrderConfirmation;


