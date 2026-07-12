import { Link } from "react-router-dom";
import { Leaf, Mail, Phone, MapPin } from "lucide-react";
import { productCategories } from "../../conf/products.js";

const Footer = () => (
  <footer className="bg-coconut-gradient text-primary-foreground">
    <div className="container mx-auto px-4 py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Leaf className="h-6 w-6 text-leaf-green-light" />
            <span className="font-display text-xl font-bold">Cocowensen</span>
          </div>
          <p className="font-body text-sm opacity-80 leading-relaxed">
            Premium coconut-based growing media for sustainable agriculture worldwide.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-display text-base font-semibold mb-4">Quick Links</h4>
          <div className="flex flex-col gap-2">
            {[
              { label: "Home", path: "/" },
              { label: "About", path: "/about" },
              { label: "Products", path: "/products" },
              { label: "Quality", path: "/quality" },
              { label: "Gallery", path: "/gallery" },
              { label: "Contact", path: "/contact" },
            ].map((l) => (
              <Link key={l.label} to={l.path} className="font-body text-sm opacity-80 hover:opacity-100 transition-opacity">
                {l.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Products */}
        <div>
          <h4 className="font-display text-base font-semibold mb-4">Products</h4>
          <div className="flex flex-col gap-2">
            {productCategories.map((product) => (
              <Link
                key={product.categoryKey}
                to={`/products/${product.categoryKey}`}
                className="font-body text-sm opacity-80 hover:opacity-100 transition-opacity"
              >
                {product.categoryName}
              </Link>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-display text-base font-semibold mb-4">Contact</h4>
          <div className="flex flex-col gap-3 font-body text-sm opacity-80">
            <div className="flex items-center gap-2"><MapPin size={16} /> Lithuania, Netherland</div>
            <div className="flex items-center gap-2"><Mail size={16} /> info@cocowensen.com</div>
            <div className="flex items-center gap-2"><Phone size={16} /> +31 684002546</div>
          </div>
          {/* <div className="flex gap-3 mt-4">
            {["Facebook", "LinkedIn", "Instagram"].map((s) => (
              <a key={s} href="#" className="w-9 h-9 rounded-full border border-primary-foreground/30 flex items-center justify-center text-xs font-body opacity-70 hover:opacity-100 hover:bg-primary-foreground/10 transition-all">
                {s[0]}
              </a>
            ))}
          </div> */}
        </div>
      </div>

      <div className="border-t border-primary-foreground/20 mt-12 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-body text-xs opacity-60">© 2026 Cocowensen. All rights reserved.</p>
        <p className="font-body text-xs opacity-60">Export Markets: Europe • North America • Asia • Middle East</p>
      </div>
    </div>
  </footer>
);

export default Footer;
