function About() {
    const { t } = useLanguage();

    return (
        <section id="about" className="section-padding bg-white" data-name="about" data-file="components/About.js">
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                    <div className="inline-block px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm font-semibold mb-2">
                        {t.about.tag}
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                        {t.about.title} <span className="text-[var(--primary-color)]">Senja</span>
                    </h2>
                    
                    <div className="prose text-gray-600">
                        <p className="mb-4">
                            <strong>{t.about.p1}</strong>
                        </p>
                        <p className="mb-4">
                            {t.about.p2}
                        </p>
                        <p>
                            {t.about.p3}
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mt-8">
                        <div className="p-4 bg-orange-50 rounded-lg border border-orange-100">
                            <div className="icon-heart text-3xl text-[var(--primary-color)] mb-2"></div>
                            <h4 className="font-bold">{t.about.attr_warm}</h4>
                            <p className="text-sm text-gray-600">{t.about.attr_warm_desc}</p>
                        </div>
                        <div className="p-4 bg-green-50 rounded-lg border border-green-100">
                            <div className="icon-leaf text-3xl text-green-600 mb-2"></div>
                            <h4 className="font-bold">{t.about.attr_nature}</h4>
                            <p className="text-sm text-gray-600">{t.about.attr_nature_desc}</p>
                        </div>
                    </div>
                </div>
                
                <div className="relative">
                    <div className="absolute -top-4 -left-4 w-24 h-24 bg-[var(--primary-color)] opacity-10 rounded-full"></div>
                    <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-[var(--secondary-color)] opacity-10 rounded-full"></div>
                    <img 
                        src="https://www.yogyes.com/id/yogyakarta-hotel/guest-house/fitriana-homestay-jogja/1.jpg" 
                        alt="Suasana Homestay" 
                        className="rounded-2xl shadow-2xl relative z-10 w-full object-cover h-[500px]"
                    />
                </div>
            </div>
        </section>
    );
}