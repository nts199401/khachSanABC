export default function Hero() {
  return (
    <section className="relative h-screen bg-gradient-to-b from-secondary to-background overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-40"
        style={{
          backgroundImage:
            "url(/placeholder.svg?height=1080&width=1920&query=luxury%20hotel%20lobby%20with%20elegant%20design)",
        }}
      />

      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-center text-center px-4">
        <div className="max-w-3xl">
          <h2 className="text-5xl md:text-7xl font-bold text-primary mb-6 text-balance">Khách Sạn ABC</h2>
          <p className="text-xl md:text-2xl text-foreground mb-8 text-balance">
            Trải nghiệm sang trọng và hiện đại tại trung tâm Thành phố Hồ Chí Minh
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-primary text-primary-foreground px-8 py-3 rounded-lg hover:bg-accent transition-colors text-lg font-semibold">
              Đặt Phòng Ngay
            </button>
            <button className="border-2 border-primary text-primary px-8 py-3 rounded-lg hover:bg-primary hover:text-primary-foreground transition-colors text-lg font-semibold">
              Tìm Hiểu Thêm
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
