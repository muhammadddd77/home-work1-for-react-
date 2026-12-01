
import { Link } from "react-router-dom";
import logo from "../../../assets/images/image.png";

const Footer = () => {
  return (
    <footer className="w-full border-t border-gray-100 bg-white px-5 pt-12">
      <div className="mx-auto max-w-[1200px]">

        <div className="grid grid-cols-1 gap-10 pb-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.6fr_0.6fr_0.8fr_1.1fr]">

          <div>
            <Link to="/" className="inline-flex items-center">
              <img
                src={logo}
                alt="Plumbing X"
                className="w-[180px] object-contain"
              />
            </Link>

            <p className="mt-5 max-w-[250px] text-sm leading-6 text-[#78849A]">
              Lorem ipsum dolor sit amet consectetur adipisicing elit
              aliquam mauris sed malesuada.
            </p>

            <div className="mt-5 flex items-center gap-2">

              <a href="#facebook" className="flex h-9 w-9 items-center justify-center rounded-md border border-[#347EFF] text-sm font-bold text-[#347EFF] hover:bg-[#347EFF] hover:text-white">
                f
              </a>

              <a href="#twitter" className="flex h-9 w-9 items-center justify-center rounded-md border border-[#347EFF] text-sm font-bold text-[#347EFF] hover:bg-[#347EFF] hover:text-white">
                X
              </a>

              <a href="#instagram" className="flex h-9 w-9 items-center justify-center rounded-md border border-[#347EFF] text-sm font-bold text-[#347EFF] hover:bg-[#347EFF] hover:text-white">
                ◎
              </a>

              <a href="#linkedin" className="flex h-9 w-9 items-center justify-center rounded-md border border-[#347EFF] text-sm font-bold text-[#347EFF] hover:bg-[#347EFF] hover:text-white">
                in
              </a>

              <a href="#youtube" className="flex h-9 w-9 items-center justify-center rounded-md border border-[#347EFF] text-sm font-bold text-[#347EFF] hover:bg-[#347EFF] hover:text-white">
                ▶
              </a>

            </div>
          </div>

          <div>
            <h3 className="mb-5 text-sm font-bold text-[#347EFF]">
              Menu
            </h3>

            <div className="flex flex-col gap-3 text-sm text-[#172B4D]">
              <Link to="/" className="hover:text-[#347EFF]">Home</Link>
              <Link to="/about" className="hover:text-[#347EFF]">About</Link>
              <Link to="/services" className="hover:text-[#347EFF]">Services</Link>
              <Link to="/services" className="hover:text-[#347EFF]">Service single</Link>
              <Link to="/shop" className="hover:text-[#347EFF]">Shop</Link>
              <Link to="/shop" className="hover:text-[#347EFF]">Shop single</Link>
            </div>
          </div>

          <div>
            <h3 className="mb-5 text-sm font-bold text-white">
              Menu
            </h3>

            <div className="flex flex-col gap-3 text-sm text-[#172B4D]">
              <Link to="/blog" className="hover:text-[#347EFF]">Blog</Link>
              <Link to="/blog" className="hover:text-[#347EFF]">Blog post</Link>
              <Link to="/package" className="hover:text-[#347EFF]">Package</Link>
              <Link to="/package" className="hover:text-[#347EFF]">Package single</Link>
              <Link to="/contact" className="hover:text-[#347EFF]">Contact</Link>
            </div>
          </div>

          <div>
            <h3 className="mb-5 text-sm font-bold text-[#347EFF]">
              Utility pages
            </h3>

            <div className="flex flex-col gap-3 text-sm text-[#172B4D]">
              <a href="#style-guide" className="hover:text-[#347EFF]">Style Guide</a>
              <a href="#start-here" className="hover:text-[#347EFF]">Start Here</a>
              <a href="#not-found" className="hover:text-[#347EFF]">404 Not Found</a>
              <a href="#password" className="hover:text-[#347EFF]">Password Protected</a>
              <a href="#licenses" className="hover:text-[#347EFF]">Licenses</a>
              <a href="#changelog" className="hover:text-[#347EFF]">Changelog</a>
              <a href="#templates" className="font-semibold leading-tight text-[#347EFF]">
                More Webflow Templates
              </a>
            </div>
          </div>

          <div>
            <h3 className="mb-5 text-sm font-bold text-[#347EFF]">
              Subscribe to our newsletter
            </h3>

            <input
              type="email"
              placeholder="Enter your email"
              className="w-full rounded-lg border border-gray-200 px-4 py-4 text-sm text-[#172B4D] outline-none transition placeholder:text-[#78849A] focus:border-[#347EFF]"
            />

            <button
              type="button"
              className="mt-3 rounded-lg bg-[#347EFF] px-7 py-3 text-sm font-semibold text-white transition hover:bg-blue-600"
            >
              Subscribe
            </button>
          </div>

        </div>

        <div className="border-t border-gray-200 py-6 text-center">
          <p className="text-xs text-[#172B4D]">
            Copyright © Plumbing X | Designed by{" "}
            <span className="font-bold text-[#347EFF]">BRIX Templates</span>
            {" "} - Powered by{" "}
            <span className="font-bold text-[#347EFF]">Webflow</span>
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
