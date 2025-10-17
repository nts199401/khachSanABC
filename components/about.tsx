export default function About() {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="rounded-lg overflow-hidden shadow-lg">
            <img src="/luxury-hotel-room.png" alt="Phòng khách sạn ABC" className="w-full h-full object-cover" />
          </div>

          {/* Content */}
          <div>
            <h3 className="text-4xl font-bold text-primary mb-6">Về Khách Sạn ABC</h3>
            <p className="text-lg text-foreground mb-4 leading-relaxed">
              Khách sạn ABC là biểu tượng của sự sang trọng và hiện đại tại trung tâm Thành phố Hồ Chí Minh. Với hơn 20
              năm kinh nghiệm trong ngành du lịch, chúng tôi cam kết mang đến cho quý khách những trải nghiệm tuyệt vời
              nhất.
            </p>
            <p className="text-lg text-foreground mb-6 leading-relaxed">
              Mỗi chi tiết tại khách sạn ABC được thiết kế với tỉ mỉ để đảm bảo sự thoải mái và hài lòng của quý khách.
              Đội ngũ nhân viên chuyên nghiệp của chúng tôi luôn sẵn sàng phục vụ 24/7.
            </p>
            <div className="flex gap-8">
              <div>
                <p className="text-3xl font-bold text-accent">5★</p>
                <p className="text-muted-foreground">Khách sạn 5 sao</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-accent">150+</p>
                <p className="text-muted-foreground">Phòng cao cấp</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-accent">20+</p>
                <p className="text-muted-foreground">Năm kinh nghiệm</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
