function Hero() {
    return (
        <div className="mt-20">
            <header class="relative w-full h-[calc(100vh - 5rem)] min-h-[600px] flex items-center overflow-hidden">
                <div class="absolute inset-0 z-0"><img alt="Cinematic sports action" class="w-full h-full object-cover" data-alt="A cinematic action shot of a tennis player in mid-swing" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD7vN1krvVpDU51IllOaKlXFGOFb-WjMYl34dBZgq8JSuNMoTLvCMjCU7pp2mTV0GBgMB5JeNfwLjqeeIsV6CS723oWiWJZarPw9Eqfe5i1jh9rgvWS7Lq3FvVlcYKX3MWI5S_oClv0M0moSn0eTuk374uNDSHoemE9JUC-YRMdU3IcsOj5keYPCR2Kw3gngB9eH46m1kE6PabBtZIixEh-QRWNs5WxooVHBmscj5c-YNY5K2J811lGq641bB7ZPnCA2ZIl15q-jc0" />
                    <div class="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent"></div>
                    <div class="absolute inset-0 bg-gradient-to-r from-background/80 via-background/40 to-transparent"></div></div>
                <div class="container mx-auto px-8 relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center h-full pt-12">
                    <div class="md:col-span-8 flex flex-col justify-center text-left">
                        <div class="mb-4 inline-block bg-secondary-container px-4 py-1 self-start">
                            <span class="font-label text-white text-[10px] font-bold tracking-[0.2em] uppercase">The Grand Premiere</span>
                        </div>
                        <h1 class="font-headline text-5xl md:text-7xl lg:text-8xl font-black text-on-surface leading-[0.9] tracking-tighter mb-4 italic">
                            THE SILENT <br />
                            STORM.
                        </h1>
                        <p class="font-body text-lg md:text-xl text-on-surface-variant max-w-xl font-light leading-relaxed mb-8">
                            Witness the dramatic ascent of India's wrestling titans. From the dust of rural akharas to the golden podiums of the world stage.
                        </p>
                        <div class="flex flex-wrap gap-4">
                            <button class="bg-primary text-on-primary px-6 py-3 rounded-md font-bold text-xs tracking-widest uppercase hover:bg-surface-tint transition-all shadow-lg active:scale-95">
                                WATCH FEATURE
                            </button>
                            <button class="border border-outline-variant/40 text-primary px-6 py-3 rounded-md font-bold text-xs tracking-widest uppercase hover:bg-surface-container transition-all active:scale-95">
                                READ SCRIPT
                            </button>
                        </div>
                    </div>
                    <div class="hidden md:flex md:col-span-4 flex-col justify-center items-end absolute bottom-0 right-2">
                        <div class="text-right border-r-4 border-primary px-6 py-2">
                            <p class="font-label text-[10px] tracking-widest text-on-surface-variant opacity-60 uppercase mb-1">Director's Cut</p>
                            <p class="font-headline italic font-bold text-xl text-primary">Aman Sehrawat</p>
                            <p class="font-body text-xs text-on-surface-variant">Session 04: The Final Stand</p>
                        </div>
                    </div>
                </div>
            </header>
        </div>
    );
}

export default Hero;