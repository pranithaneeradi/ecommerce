function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-20">

      {/* Main Footer */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10 px-10 py-14">

        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold mb-4">ShopEasy</h2>
          <p className="text-gray-400 text-sm leading-relaxed">
            Your one-stop destination for all your shopping needs.
            Fast delivery, easy returns, and amazing deals every day.
          </p>
        </div>

        {/* About */}
        <div>
          <h3 className="text-lg font-bold mb-4">About</h3>
          <ul className="flex flex-col gap-3 text-gray-400 text-sm">
            <li className="hover:text-white cursor-pointer">About Us</li>
            <li className="hover:text-white cursor-pointer">Careers</li>
            <li className="hover:text-white cursor-pointer">Press</li>
            <li className="hover:text-white cursor-pointer">Blog</li>
            <li className="hover:text-white cursor-pointer">Investors</li>
          </ul>
        </div>

        {/* Help */}
        <div>
          <h3 className="text-lg font-bold mb-4">Help</h3>
          <ul className="flex flex-col gap-3 text-gray-400 text-sm">
            <li className="hover:text-white cursor-pointer">FAQ</li>
            <li className="hover:text-white cursor-pointer">Shipping Info</li>
            <li className="hover:text-white cursor-pointer">Returns & Refunds</li>
            <li className="hover:text-white cursor-pointer">Track Your Order</li>
            <li className="hover:text-white cursor-pointer">Contact Support</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-bold mb-4">Contact Us</h3>
          <ul className="flex flex-col gap-3 text-gray-400 text-sm">
            <li>📧 support@shopeasy.com</li>
            <li>📞 +91 7093774378</li>
            <li>📍 Hyderabad, Telangana, India</li>
          </ul>

          {/* Social Icons */}
          <div className="flex gap-4 mt-6">

            <div className="w-9 h-9 bg-blue-600 rounded-full flex items-center justify-center cursor-pointer hover:opacity-80">
              <span className="text-sm font-bold">f</span>
            </div>

            <div className="w-9 h-9 bg-sky-500 rounded-full flex items-center justify-center cursor-pointer hover:opacity-80">
              <span className="text-sm font-bold">t</span>
            </div>

            <div className="w-9 h-9 bg-pink-600 rounded-full flex items-center justify-center cursor-pointer hover:opacity-80">
              <span className="text-sm font-bold">in</span>
            </div>

            <div className="w-9 h-9 bg-red-600 rounded-full flex items-center justify-center cursor-pointer hover:opacity-80">
              <span className="text-sm font-bold">yt</span>
            </div>

          </div>
        </div>

      </div>

      {/* Divider */}
      <div className="border-t border-gray-700 mx-10" />

      {/* Bottom Bar */}
      <div className="flex flex-col md:flex-row justify-between items-center px-10 py-6 text-gray-500 text-sm gap-4">

        <p>© 2026 ShopEasy. All rights reserved.</p>

        <div className="flex gap-6">
          <span className="hover:text-white cursor-pointer">Privacy Policy</span>
          <span className="hover:text-white cursor-pointer">Terms of Service</span>
          <span className="hover:text-white cursor-pointer">Cookie Policy</span>
        </div>

        {/* Payment Icons */}
        <div className="flex gap-3 items-center">
          <span className="text-xs bg-gray-700 px-2 py-1 rounded">VISA</span>
          <span className="text-xs bg-gray-700 px-2 py-1 rounded">MASTERCARD</span>
          <span className="text-xs bg-gray-700 px-2 py-1 rounded">UPI</span>
          <span className="text-xs bg-gray-700 px-2 py-1 rounded">COD</span>
        </div>

      </div>

    </footer>
  )
}

export default Footer