

const newsData = [
    {
        title:
            "Ryan McNamara Is Now Rise at Seven's Global Operations Director",
        author: "Carrie Rose",
        time: "2 mins",
        image:
            "https://cdn.pixabay.com/photo/2015/04/19/08/32/flower-729510_1280.jpg",
    },
    {
        title:
            "Rise at Seven Appointed by Coneys to Drive Demand and Retail Growth for them in the Chocolate Confectionery Category",
        author: "Ray Saddiq",
        time: "2 mins",
        image:
            "https://assets.thehansindia.com/h-upload/2024/12/17/1507316-abcoverimage-enhancer1.webp",
    },
    {
        title:
            "Rise at Seven Appointed by Langtins to drive demand and retail growth for Noomz",
        author: "Carrie Rose",
        time: "2 mins",
        image:
            "https://images.unsplash.com/photo-1600891964599-f61ba0e24092",
    },
];

const WhatsNew = () => {
    return (
        <section className="bg-[#f5f5f5] text-black px-6 md:px-16 py-16">

            {/* HEADER */}
            <div className="flex justify-between items-center mb-10">
                <div className="flex items-center gap-4">
                    <h2 className="flex items-center gap-4 text-5xl md:text-7xl font-semibold tracking-tight text-black">
                        <span>What's</span>
{/* 
                        <img
                            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwjcPRKFn6VXVbGTgyK-ENDeW9Ql909gPwBA&s"
                            className="w-20 md:w-28 h-18 md:h-18 rounded-md object-cover"
                            alt=""
                        /> */}

                        <span>News</span>
                    </h2>
                </div>

                <button className="hidden md:block bg-white px-5 py-2 rounded-full text-sm hover:bg-black hover:text-white transition">
                    Explore More Thoughts ↗
                </button>
            </div>

            {/* DIVIDER */}
            <div className="h-[1px] bg-black/10 mb-10"></div>

            {/* CARDS (DESKTOP ONLY) */}
            <div className="hidden md:grid md:grid-cols-3 gap-6">

                {newsData.map((item, i) => (
                    <div key={i} className="group cursor-pointer">

                        <div className="rounded-2xl overflow-hidden bg-white p-2 relative">

                            <img
                                src={item.image}
                                className="
                        w-full md:h-[420px]
                        object-cover rounded-xl
                        transition-all duration-700
                        group-hover:scale-105
                    "
                            />

                            {/* hover effect unchanged */}
                            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                                <div className="
                        absolute left-1/2 top-full
                        -translate-x-1/2
                        w-0 h-0
                        rounded-full opacity-0
                        bg-white/10 backdrop-blur-xl
                        transition-all duration-700 ease-out

                        group-hover:w-[1000px]
                        group-hover:h-[1000px]
                        group-hover:top-1/2
                        group-hover:-translate-y-1/2
                        group-hover:opacity-100
                    " />
                            </div>

                        </div>

                        <div className="flex items-center gap-3 text-xs text-black/50 mt-3">
                            <span className="bg-black/10 px-2 py-1 rounded-full">
                                {item.author}
                            </span>
                            <span>{item.time}</span>
                        </div>

                        <h3 className="mt-3 text-lg font-medium leading-snug">
                            {item.title}
                        </h3>

                    </div>
                ))}
            </div>


            {/* MOBILE ONLY (FIXED SINGLE HORIZONTAL SCROLL) */}
            <div className="md:hidden mt-6 overflow-x-auto">

                <div
                    className="flex gap-4 w-max px-2 pb-4"
                    style={{ cursor: "grab" }}
                    onMouseDown={(e) => {
                        const el = e.currentTarget;
                        el.isDown = true;
                        el.startX = e.pageX - el.offsetLeft;
                        el.scrollLeftStart = el.scrollLeft;
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.isDown = false;
                    }}
                    onMouseUp={(e) => {
                        e.currentTarget.isDown = false;
                    }}
                    onMouseMove={(e) => {
                        const el = e.currentTarget;
                        if (!el.isDown) return;
                        e.preventDefault();
                        const x = e.pageX - el.offsetLeft;
                        const walk = (x - el.startX) * 1.5;
                        el.scrollLeft = el.scrollLeftStart - walk;
                    }}
                >
                    {newsData.map((item, i) => (
                        <div
                            key={i}
                            className="min-w-[85vw] bg-white rounded-2xl overflow-hidden p-2"
                        >
                            <img
                                src={item.image}
                                className="w-full h-[300px] object-cover rounded-xl"
                            />

                            <div className="flex items-center gap-3 text-xs text-black/50 mt-3">
                                <span className="bg-black/10 px-2 py-1 rounded-full">
                                    {item.author}
                                </span>
                                <span>{item.time}</span>
                            </div>

                            <h3 className="mt-3 text-lg font-medium leading-snug">
                                {item.title}
                            </h3>
                        </div>
                    ))}
                </div>

                <p className="text-center text-xs text-black/40 mt-2">
                    drag or swipe →
                </p>
            </div>
        </section>
    );
};

export default WhatsNew;