function Hero() {
    const { t } = useLanguage();

    return (
        <section id="home" className="relative pt-20 pb-16 md:pt-32 md:pb-24 overflow-hidden" data-name="hero" data-file="components/Hero.js">
            <div className="absolute inset-0 z-0">
                <img 
                    src="https://images.unsplash.com/photo-1472120435266-53112dc2de39?q=80&w=1920&auto=format&fit=crop" 
                    alt="Senja Background" 
                    className="w-full h-full object-cover opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/30"></div>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white h-full flex flex-col justify-center min-h-[60vh]">
                <div className="max-w-3xl animate-fade-in-up">
                    <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                        {t.hero.title_1} <br/>
                        <span className="text-orange-400">{t.hero.title_2}</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-100 mb-8 font-light">
                        {t.hero.subtitle}
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <button onClick={() => document.getElementById('booking').scrollIntoView({behavior:'smooth'})} className="btn bg-[var(--primary-color)] hover:bg-orange-600 text-white border-none text-lg px-8 py-3">
                            <div className="icon-calendar-check"></div>
                            {t.hero.cta_reserve}
                        </button>
                        <a href="https://wa.me/6287886148425" target="_blank" rel="noopener noreferrer" className="btn bg-white text-gray-900 hover:bg-gray-100 text-lg px-8 py-3">
                            <div className="icon-message-circle text-green-600"></div>
                            {t.hero.cta_contact}
                        </a>
                    </div>
                    <div className="mt-12 flex items-center gap-2 text-sm text-gray-300">
                        <div className="icon-map-pin text-orange-400"></div>
                        <a href="https://maps.app.goo.gl/m8ci88FMrSFUR1DP6" target="_blank" className="hover:underline hover:text-white transition-colors">
                            {t.hero.location}
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}