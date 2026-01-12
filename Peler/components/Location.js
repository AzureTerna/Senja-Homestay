function Location() {
    const { t } = useLanguage();
    
    return (
        <section className="section-padding bg-white pb-0" data-name="location" data-file="components/Location.js">
             <div className="text-center max-w-3xl mx-auto mb-8">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">{t.location.title}</h2>
                <p className="text-gray-600">{t.location.subtitle}</p>
            </div>
            
            <div className="relative w-full h-[400px] bg-gray-100 rounded-xl overflow-hidden shadow-lg border border-gray-200 group">
                {/* Placeholder/Preview Map using Embed API */}
                <iframe 
                    width="100%" 
                    height="100%" 
                    frameBorder="0" 
                    scrolling="no" 
                    marginHeight="0" 
                    marginWidth="0" 
                    src="https://maps.google.com/maps?q=Senja+Homestay&t=&z=14&ie=UTF8&iwloc=&output=embed"
                    title="Senja Homestay Location"
                    className="w-full h-full"
                ></iframe>
                
                {/* Overlay for better UX */}
                <div className="absolute inset-0 pointer-events-none border-4 border-white/50 rounded-xl"></div>
                
                {/* Floating Action Button */}
                <div className="absolute bottom-6 right-6">
                     <a 
                        href="https://maps.app.goo.gl/m8ci88FMrSFUR1DP6" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="btn btn-primary shadow-xl scale-100 hover:scale-105 transform transition-transform"
                    >
                        <div className="icon-map-pin"></div>
                        {t.location.btn_maps}
                    </a>
                </div>
            </div>
        </section>
    );
}