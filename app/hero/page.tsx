"use client";

// **Hero**.tsx

import React, { useEffect } from "react";

import "/public/css/obfuscated.min.css";

import "/public/css/apexcharts.css";

import "/public/css/Hero.css";



const **Hero**: React.FC = () => {

  useEffect(() => {

    // Load external JS files

    const scripts = ["/public/js/index.js"];



    scripts.forEach((src) => {

      const script = document.createElement("script");

      script.src = src;

      script.async = true;

      document.body.appendChild(script);

    });

  }, []);



  return (

    <>

      {/* Hero */}

      <div className="ei6q1 w-full max-w-[85rem] cti9j gwqpr c4mnv mx-auto">

        <div className="ihunb cj2nq fmdj9 relative">

          <img

            className="absolute inset-0 e9n2b fy2yn ictpa"

            src="https://images.unsplash.com/photo-1471602514494-6b059b461fa0?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"

            alt="Hero Image"

          />



          <div className="relative nnhrf e9n2b b70oy mx-auto flex flex-col lp3ls items-center">

            <p className="yymkp k80uv knnc2 no74a">Summer sale</p>



            <h1 className="ljp3z ctc9x btbr3 pj1on qohxd no74a">Up to 50% off</h1>



            {/* Button Group */}

            <div className="fkl1d tv7sb">

              <div className="flex flex-wrap lp3ls q3gap">

                <a

                  className="yymkp k80uv no74a carpj a8v2i fcqoy focus:outline-hidden saibq"

                  href="/product-listing"

                >

                  Shop men

                </a>



                <a

                  className="yymkp k80uv no74a carpj a8v2i fcqoy focus:outline-hidden saibq"

                  href="/product-listing"

                >

                  Shop women

                </a>

              </div>

            </div>

            {/* End Button Group */}

          </div>

        </div>

      </div>

      {/* End Hero */}

    </>

  );

};



export default Hero;


