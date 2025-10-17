export default function Rooms() {
  const rooms = [
    {
      name: "Phòng Tiêu Chuẩn",
      price: "2.500.000",
      image: "/luxury-hotel-standard-room.png",
      features: ["Giường đôi", "Phòng tắm hiện đại", "Tầm nhìn thành phố"],
    },
    {
      name: "Phòng Deluxe",
      price: "4.500.000",
      image: "/luxury-hotel-deluxe-room.png",
      features: ["Giường King", "Bồn tắm spa", "Ban công riêng"],
    },
    {
      name: "Phòng Suite",
      price: "7.500.000",
      image: "/luxury-hotel-suite-room.jpg",
      features: ["Phòng khách riêng", "Bếp nhỏ", "Tầm nhìn 360°"],
    },
  ]

  return (
    <section id="rooms" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h3 className="text-4xl font-bold text-primary mb-4">Các Loại Phòng</h3>
          <p className="text-lg text-foreground max-w-2xl mx-auto">
            Chọn phòng phù hợp với nhu cầu và ngân sách của bạn
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {rooms.map((room, index) => (
            <div key={index} className="bg-card rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
              <img src={room.image || "/placeholder.svg"} alt={room.name} className="w-full h-48 object-cover" />
              <div className="p-6">
                <h4 className="text-2xl font-bold text-primary mb-2">{room.name}</h4>
                <p className="text-accent text-xl font-semibold mb-4">{room.price}₫ / đêm</p>
                <ul className="space-y-2 mb-6">
                  {room.features.map((feature, i) => (
                    <li key={i} className="text-foreground flex items-center">
                      <span className="text-accent mr-2">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <button className="w-full bg-primary text-primary-foreground py-2 rounded-lg hover:bg-accent transition-colors font-semibold">
                  Đặt Phòng
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
