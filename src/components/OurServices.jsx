const OurServices = () => {
const services = [
  {
    name: "Web Design",
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=85",
  },
  {
    name: "E-Commerce",
    img: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&q=85",
  },
  {
    name: "Landing Pages Design",
    img: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=1200&q=85",
  },
  {
    name: "Shopify",
    img: "https://images.unsplash.com/photo-1556742111-a301076d9d18?w=1200&q=85",
  },
  {
    name: "UX/UI Design",
    img: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=1200&q=85",
  },
  {
    name: "Website Development",
    img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&q=85",
  },
  {
    name: "SEO & Digital Marketing",
    img: "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=1200&q=85",
  },
  {
    name: "Mobile App Development",
    img: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9?w=1200&q=85",
  },
];

    // const services = [
    //     {
    //         name: "web design",
    //         img: "https://png.pngtree.com/thumb_back/fh260/background/20220721/pngtree-grass-in-back-light-with-blurred-background-plant-blurred-natural-photo-image_32819728.jpg",
    //     },
    //     {
    //         name: "E-Commerce",
    //         img: "https://cdn.pixabay.com/photo/2025/09/19/05/48/mountain-range-9842371_1280.jpg",
    //     },
    //     {
    //         name: "Landing Pages Design",
    //         img: "https://images.unsplash.com/photo-1521336575822-6da63fb45455",
    //     },
    //     {
    //         name: "Shopify",
    //         img: "https://images.unsplash.com/photo-1521336575822-6da63fb45455",
    //     },
    //     {
    //         name: "Ux/UI",
    //         img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
    //     },
    //     {
    //         name: "Website Development",
    //         img: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519",
    //     },
    // ];

    return (
        <section className="px-4 sm:px-6 md:px-16 py-12 sm:py-20">

            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-10">
                <h2 className="flex flex-wrap items-center gap-3 text-3xl sm:text-5xl md:text-7xl font-semibold tracking-tight text-black">
                    <span>Our</span>

                    {/* <img
                        src="https://rise-atseven.transforms.svdcdn.com/production/images/Pooky-Rechargable-Doorstop-Cordless-100-Straight-Empire-Pendant-Silk-Ikat-Shade-in-Black-and-Cream-Atlas-44-Single-chukka-Cordless-95-scaled-1-1.jpg?w=2560&h=1707&q=100&auto=format&fit=crop&dm=1750847623&s=2e6f5684a2dcbdbd148a651a17aafe47"
                        className="w-16 h-16 sm:w-20 sm:h-18 md:w-28 md:h-18 rounded-md object-cover"
                        alt=""
                    /> */}

                    <span>Services</span>
                </h2>

                <button className="self-start md:self-auto px-4 py-2 border rounded-full text-sm text-black">
                    View All Services →
                </button>
            </div>

            <div className="border-t border-gray-300 mb-10"></div>

            {/* Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">

                {services.map((item, index) => (
                    <div
                        key={index}
                        className="relative group overflow-hidden rounded-2xl p-5 sm:p-6 cursor-default"
                    >

                        {/* ✅ BACKGROUND IMAGE (FIXED) */}
                        <div
                            className="
                                absolute inset-0 bg-cover bg-center
                                opacity-0 md:group-hover:opacity-100
                                transition duration-500
                            "
                            style={{ backgroundImage: `url(${item.img})` }}
                        />

                        {/* Overlay */}
                        <div className="absolute inset-0 bg-white/90 md:group-hover:bg-black/40 transition duration-500"></div>

                        {/* Content */}
                        <div className="relative z-10">
                            <h3 className="text-xl sm:text-3xl md:text-4xl font-medium text-black md:group-hover:text-white transition">
                                {item.name}
                            </h3>

                            <div className="border-b border-gray-400 mt-3 sm:mt-4 md:group-hover:border-white"></div>
                        </div>

                    </div>
                ))}

            </div>
        </section>
    );
};

export default OurServices;