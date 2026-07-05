import Image from 'next/image';
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="w-full mt-[51px] md:mt-20">
      {/* 🔶 Yellow Contact Section */}
      <div className="bg-secondary-text h-[543px] md:h-auto xl:h-[190px]">
        <div className="wraper px-5 xl:px-18 2xl:px-[206px] py-7 md:py-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7.5 md:gap-10 xl:gap-[300px] ">
            {/* Address */}
            <div className="flex flex-col justify-center items-center space-y-[5px] text-center hover:scale-105 transition-transform duration-300 ">
              <div className="">
                <Image
                  src="/footer/location.png"
                  alt="location"
                  width={64}
                  height={64}
                />
              </div>

              <h3 className="text-[24px] font-semibold text-primary-text leading-[121%]">
                Address
              </h3>
              <p className="text-pramary-text text-[14px] font-semibold leading-[122%]">
                1200 North Avenue
              </p>
              <p className="text-pramary-text text-[14px] font-semibold leading-[122%]">
                California, USA
              </p>
            </div>

            {/* Call Us */}
            <div className="flex flex-col justify-center items-center text-center space-y-[5px] hover:scale-105 transition-transform duration-300 ">
              <div className="  ">
                <Image
                  src="/footer/phone.png"
                  alt="location"
                  width={64}
                  height={64}
                />
              </div>

              <h3 className="text-[24px] font-semibold text-primary-text leading-[121%]">
                Call Us
              </h3>
              <p className="text-pramary-text text-[14px] font-semibold leading-[122%]">
                +985262-2225
              </p>
              <p className="text-pramary-text text-[14px] font-semibold leading-[122%]">
                {' '}
                +4852545-22551
              </p>
            </div>

            {/* Office Hour */}
            <div className="flex flex-col justify-center items-center text-center space-y-[5px] hover:scale-105 transition-transform duration-300 ">
              <div className=" ">
                <Image
                  src="/footer/man.png"
                  alt="location"
                  width={64}
                  height={64}
                />
              </div>

              <h3 className="text-[24px] font-semibold text-primary-text leading-[121%]">
                Office Hour
              </h3>
              <p className="text-pramary-text text-[14px] font-semibold leading-[122%]">
                Sun–Thu (9AM–5PM)
              </p>
              <p className="text-pramary-text text-[14px] font-semibold leading-[122%]">
                Sat-Fri (OFF)
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 🔵 Dark Blue Main Footer */}
      <div className="bg-card-bg text-white h-[751px] md:h-auto lg:h-[300px]">
        <div className="wraper px-5 xl:px-[115px] py-10 xl:py-[57px]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7.5 md:gap-[59px]">
            {/* About Us */}
            <div>
              <h4 className="text-[24px] font-medium mb-5 leading-[121%] hover:text-secondary-text">
                About Us
              </h4>
              <p className="text-sm leading-[120%]">
                They understood my project needs clearly and delivered a clean,
                user-friendly design. Really appreciated the patience and
                dedication. Highly trustworthy! If you want, I can write Bangla
                version, long version, or make it suitable for a
                website/testimonial section
              </p>
            </div>

            {/* Latest News */}
            <div className="md:-ml-3">
              <h4 className="text-[24px] font-medium mb-5 leading-[121%] hover:text-secondary-text">
                Latest News
              </h4>
              <ul className="space-y-2">
                <li className="border-b border-white pb-2 text-sm leading-[120%] hover:text-secondary-text ">
                  We share what matters—right on time.
                </li>
                <li className="border-b border-white pb-2 text-sm leading-[120%] hover:text-secondary-text ">
                  Stay informed with real-time news.
                </li>
                <li className="text-sm leading-[120%] hover:text-secondary-text ">
                  Stay informed with real-time news.
                </li>
              </ul>
            </div>

            {/* Popular News */}
            <div className="md:-ml-2">
              <h4 className="text-[24px] font-medium mb-5 leading-[121%] hover:text-secondary-text">
                Popular News
              </h4>
              <ul className="space-y-2">
                <li className="border-b border-white pb-2 text-sm leading-[120%] hover:text-secondary-text ">
                  See the stories everyone talking about.
                </li>
                <li className="border-b border-white pb-2 text-sm leading-[120%] hover:text-secondary-text ">
                  Catch up on today’s trending news.
                </li>
                <li className="text-sm  leading-[120%] hover:text-secondary-text ">
                  Curated based on reader interest.
                </li>
              </ul>
            </div>

            {/* Quick Links */}
            <div className="md:-ml-1">
              <h4 className="text-[24px] font-medium mb-5 leading-[121%] hover:text-secondary-text">
                Quick Links
              </h4>
              <ul className="space-y-2">
                <li className="border-b border-white pb-1 text-sm leading-[120%] ">
                  <Link
                    href="/"
                    className="text-white text-sm hover:text-secondary-text hover:underline"
                  >
                    Home
                  </Link>
                </li>
                <li className="border-b border-white pb-1 text-sm leading-[120%] ">
                  <Link
                    href="/terms"
                    className="text-white text-sm hover:text-secondary-text hover:underline"
                  >
                    Terms & Conditions
                  </Link>
                </li>
                <li>
                  <Link
                    href="/privacy"
                    className=" text-sm leading-[120%] hover:text-secondary-text hover:underline"
                  >
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="bg-footer-bg py-6 text-center text-white h-[66px]">
        <p className="text-[10px] md:text-sm">
          Copyright 2026. All Rights Reserved
        </p>
      </div>
    </footer>
  );
};

export default Footer;
