export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <h3 className="text-4xl font-bold text-primary mb-8">Liên Hệ Với Chúng Tôi</h3>

            <div className="space-y-6">
              <div>
                <h4 className="text-lg font-semibold text-primary mb-2">Địa Chỉ</h4>
                <p className="text-foreground">123 Đồng Khởi, Quận 1, Thành phố Hồ Chí Minh</p>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-primary mb-2">Điện Thoại</h4>
                <p className="text-foreground">028.12345678</p>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-primary mb-2">Email</h4>
                <p className="text-foreground">info@hotelabс.com</p>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-primary mb-2">Giờ Làm Việc</h4>
                <p className="text-foreground">Mở cửa 24/7</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-background p-8 rounded-lg shadow-lg">
            <h4 className="text-2xl font-bold text-primary mb-6">Gửi Tin Nhắn</h4>
            <form className="space-y-4">
              <input
                type="text"
                placeholder="Tên của bạn"
                className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <input
                type="email"
                placeholder="Email của bạn"
                className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <textarea
                placeholder="Tin nhắn của bạn"
                rows={4}
                className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button
                type="submit"
                className="w-full bg-primary text-primary-foreground py-3 rounded-lg hover:bg-accent transition-colors font-semibold"
              >
                Gửi Tin Nhắn
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
