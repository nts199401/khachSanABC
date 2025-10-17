export default function Services() {
  const services = [
    {
      icon: "🏊",
      title: "Hồ Bơi Vô Cực",
      description: "Hồ bơi sang trọng với tầm nhìn toàn cảnh thành phố",
    },
    {
      icon: "🍽️",
      title: "Nhà Hàng 5 Sao",
      description: "Ẩm thực quốc tế và địa phương từ các đầu bếp hàng đầu",
    },
    {
      icon: "💆",
      title: "Spa & Wellness",
      description: "Trung tâm spa hiện đại với các liệu pháp chữa lành",
    },
    {
      icon: "🏋️",
      title: "Phòng Tập Gym",
      description: "Trang thiết bị hiện đại và huấn luyện viên chuyên nghiệp",
    },
    {
      icon: "📚",
      title: "Thư Viện & Lounge",
      description: "Không gian yên tĩnh để làm việc và thư giãn",
    },
    {
      icon: "🎉",
      title: "Sự Kiện & Hội Nghị",
      description: "Các phòng hội nghị hiện đại cho mọi sự kiện",
    },
  ]

  return (
    <section id="services" className="py-20 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h3 className="text-4xl font-bold text-primary mb-4">Dịch Vụ Của Chúng Tôi</h3>
          <p className="text-lg text-foreground max-w-2xl mx-auto">
            Khách sạn ABC cung cấp các dịch vụ cao cấp để đảm bảo kỳ nghỉ của bạn là hoàn hảo
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-background p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div className="text-5xl mb-4">{service.icon}</div>
              <h4 className="text-xl font-bold text-primary mb-3">{service.title}</h4>
              <p className="text-foreground">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
