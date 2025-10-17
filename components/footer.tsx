export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h5 className="text-lg font-bold mb-4">Khách Sạn ABC</h5>
            <p className="text-sm opacity-90">Khách sạn 5 sao hàng đầu tại TPHCM</p>
          </div>
          <div>
            <h5 className="text-lg font-bold mb-4">Liên Kết</h5>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#about" className="hover:opacity-80 transition-opacity">
                  Giới Thiệu
                </a>
              </li>
              <li>
                <a href="#services" className="hover:opacity-80 transition-opacity">
                  Dịch Vụ
                </a>
              </li>
              <li>
                <a href="#rooms" className="hover:opacity-80 transition-opacity">
                  Phòng
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h5 className="text-lg font-bold mb-4">Chính Sách</h5>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:opacity-80 transition-opacity">
                  Điều Khoản Sử Dụng
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-80 transition-opacity">
                  Chính Sách Bảo Mật
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h5 className="text-lg font-bold mb-4">Theo Dõi</h5>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:opacity-80 transition-opacity">
                  Facebook
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-80 transition-opacity">
                  Instagram
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-80 transition-opacity">
                  Twitter
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-primary-foreground/20 pt-8 text-center text-sm opacity-90">
          <p>&copy; 2025 Khách Sạn ABC. Tất cả quyền được bảo lưu.</p>
        </div>
      </div>
    </footer>
  )
}
