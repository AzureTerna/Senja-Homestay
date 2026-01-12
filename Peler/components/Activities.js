function Activities() {
    const { t } = useLanguage();
    
    // We map the translation items to the visual properties (icons, images)
    // Note: The order in translation file MUST match this array order
    const visualProps = [
        {
            icon: "icon-coffee",
            color: "text-orange-600",
            bg: "bg-orange-100",
            image: "https://www.yogyes.com/id/yogyakarta-hotel/guest-house/fitriana-homestay-jogja/1.jpg"
        },
        {
            icon: "icon-footprints",
            color: "text-green-600",
            bg: "bg-green-100",
            image: "https://www.yogyes.com/id/yogyakarta-hotel/guest-house/fitriana-homestay-jogja/2.jpg"
        },
        {
            icon: "icon-sun",
            color: "text-yellow-600",
            bg: "bg-yellow-100",
            image: "https://www.yogyes.com/id/yogyakarta-hotel/guest-house/fitriana-homestay-jogja/5.jpg"
        },
        {
            icon: "icon-cup-soda",
            color: "text-brown-600",
            bg: "bg-orange-50",
            image: "https://www.yogyes.com/id/yogyakarta-hotel/guest-house/fitriana-homestay-jogja/8.jpg"
        },
        {
            icon: "icon-camera",
            color: "text-blue-600",
            bg: "bg-blue-100",
            image: "https://www.yogyes.com/id/yogyakarta-hotel/guest-house/fitriana-homestay-jogja/10.jpg"
        }
    ];

    return (
        <section id="activities" className="section-padding bg-stone-50" data-name="activities" data-file="components/Activities.js">
            <div className="text-center max-w-3xl mx-auto mb-16">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">{t.activities.title}</h2>
                <p className="text-gray-600">{t.activities.subtitle}</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {t.activities.items.map((item, index) => {
                     const visual = visualProps[index];
                     return (
                        <div key={index} className="card group">
                            <div className="h-48 overflow-hidden">
                                <img 
                                    src={visual.image} 
                                    alt={item.title}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                            </div>
                            <div className="p-6">
                                <div className={`w-12 h-12 ${visual.bg} rounded-lg flex items-center justify-center mb-4`}>
                                    <div className={`${visual.icon} ${visual.color} text-2xl`}></div>
                                </div>
                                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                                <p className="text-gray-600 mb-4 text-sm">{item.desc}</p>
                                <div className="flex flex-wrap gap-2">
                                    {item.benefits.map((benefit, idx) => (
                                        <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md font-medium">
                                            + {benefit}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}