import Link from "next/link";
import logo from "../public/images/logo.svg"
import Image from "next/image";
export default function Footer() {
  return (
    <footer className="bg-[#0B0220] text-white px-6 pt-24 ">
      <div className="px-1 mx-auto">
        {/* Top heading */}
        <div className="flex items-center  mb-20 py-5 border-b border-white/20 gap-10">
          <h2 className="text-5xl lg:text-[200px] ">
            Get In Touch
          </h2>
          <span className="text-indigo-500 text-4xl md:text-8xl">↗</span>
        </div>

        

        {/* Main footer grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4  md:border-t md:border-b md:h-[400px] border-white/15 md:gap-0 gap-10">
          {/* Brand */}
          <div className="space-y-14 md:border-r flex flex-col md:justify-center items-start border-white/15">
            <div className=" w-full">
              <Image src={logo} alt="Logo" width={1000} height={1000} className="h-10 w-40 " />
            </div>

            <p className="text-white/70 max-w-1/2">
              Lorem ipsum dolor sit amet consectetur Adipiscing.
            </p>

            <button className="flex items-center gap-4 bg-indigo-600 hover:bg-indigo-700 transition rounded-md overflow-hidden">
              <span className="bg-white text-black px-4 py-3">→</span>
              <span className="px-6 py-3 font-medium">GET A QUOTE</span>
            </button>
          </div>

          {/* Contact */}
          <div className=" md:border-r flex flex-col justify-center md:items-center  border-white/15">
            <div className="space-y-7">
                <h4 className=" text-xl ">Contact</h4>
            <div className="space-y-2 text-white/70">
              <p>(888) 456 7890</p>
              <p>info@example.com</p>
            </div>

            <h4 className=" pt-4">Address</h4>
            <p className="text-white/70">
              410 Sandtown, <br />
              California 94001, USA
            </p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:border-r flex flex-col justify-center md:items-center  border-white/15">
            <div className="space-y-4 ">
                <h4 className=" text-xl ">Quick Links</h4>
            <ul className="space-y-6 text-white/70   ">
              <li><Link href="/">Home</Link></li>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/pricing">Pricing</Link></li>
              <li><Link href="/blog">Blog</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
            </div>
          </div>

          {/* Utility Pages */}
          <div className=" flex flex-col justify-center md:items-center">
           <div className="space-y-6">
             <h4 className=" text-xl">Utility Pages</h4>
            <ul className="space-y-6 text-white/70 ">
              <li>Style Guide</li>
              <li>License</li>
              <li>Changelog</li>
              <li>Password Protected</li>
              <li>404</li>
            </ul>
           </div>
          </div>
        </div>

        <hr className="border-white/20" />

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between py-6 text-sm text-white/60 gap-4">
          <p>Designed by Joey. Made with 💙.</p>

          <div className="flex gap-6">
            <Link href="#">Facebook</Link>
            <Link href="#">Behance</Link>
            <Link href="#">LinkedIn</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
