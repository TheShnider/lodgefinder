function Testimonial() {
    return (
         <section className="bg-primary py-20">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <span className="material-symbols-outlined mb-6 text-6xl text-white/30">
          format_quote
        </span>
        <blockquote className="mb-8 text-2xl font-medium leading-relaxed text-white sm:text-3xl">
          "I was dreading the lodge hunting process, but this site made it so
          easy. I found a place in Hilltop within 2 days without stressing
          myself."
        </blockquote>
        <div className="flex items-center justify-center gap-4">
          <div className="h-12 w-12 overflow-hidden rounded-full bg-white/20">
            <img
              className="h-full w-full object-cover"
              data-alt="Portrait of a female student smiling"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDrHKe99k7E3rn5LnRQcB95CMEBSISJFECyl9OokLUN8Zwg1_iAr9g0OnG5p3DHVb29jpq0ZX05TtdrnQq-5MFXBHj1f1trmzRlVZ3XW84yZohjpCcZxdiw028pYhqUWT8wFIXqMqubVOc-ZuMiI-zLgUq15o2c-SQeQ9AGyxcVLkpaXMb9dEMwlptSSMtE7Xj2XwqIA_ZNQvFAlFGbA9ADerhgRnvGDSvc6y0i7mbL6Ni5uJCi4OV2nmvgPAJfMn9kmbgdLBrhYDc"
            />
          </div>
          <div className="text-left">
            <div className="font-bold text-white">Chidinma O.</div>
            <div className="text-sm text-blue-100">
              Microbiology Student, 300L
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
    );
}

export default Testimonial;