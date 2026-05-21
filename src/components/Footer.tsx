import { CreditCard, ExternalLink, Globe } from "lucide-react";
import { Link, Separator } from "@heroui/react";

const footerLinks = {
  "Quick Links": ["All Offers", "Browse Banks", "Categories", "Expiring Soon"],
  Banks: ["Commercial Bank", "HNB", "Sampath Bank", "BOC", "More Banks..."],
  Company: ["About Us", "How It Works", "Privacy Policy", "Terms of Use"],
};

export default function Footer() {
  return (
    <footer id="about" className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-2 sm:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-blue-600">
                <CreditCard size={18} className="text-white" />
              </div>
              <div className="flex items-baseline gap-0.5">
                <span className="font-bold text-white">CardOffers</span>
                <span className="font-bold text-blue-400">.lk</span>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-4">
              Sri Lanka&apos;s most up-to-date credit card offers aggregator.
              We track deals from all major banks so you don&apos;t have to.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="#"
                className="text-slate-400 hover:text-white transition-colors"
                aria-label="Twitter"
              >
                <ExternalLink size={18} />
              </a>
              <a
                href="#"
                className="text-slate-400 hover:text-white transition-colors"
                aria-label="Website"
              >
                <Globe size={18} />
              </a>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group}>
              <h4 className="text-sm font-semibold text-white mb-4">{group}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-slate-400 hover:text-white transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Separator className="my-8 bg-slate-800" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2025 CardOffers.lk — Not affiliated with any bank. Offers may vary.</p>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span>Offers updated every 6 hours</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
