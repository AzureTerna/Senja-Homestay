function Rooms() {
    const { t } = useLanguage();

    const roomMeta = [
        {
            price: "150.000",
            size: "3 x 4 Meter",
            qty: 4,
            highlight: false
        },
        {
            price: "250.000",
            size: "4 x 5 Meter",
            qty: 3,
            highlight: true
        },
        {
            price: "400.000",
            size: "5 x 6 Meter",
            qty: 2,
            highlight: false
        }
    ];

    return (
        <section id="rooms" className="section-padding bg-white" data-name="rooms" data-file="components/Rooms.js">
            <div className="text-center max-w-3xl mx-auto mb-16">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">{t.rooms.title}</h2>
                <p className="text-gray-600">{t.rooms.subtitle}</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
                {t.rooms.items.map((room, index) => {
                    const meta = roomMeta[index];
                    return (
                        <div key={index} className={`rounded-2xl p-8 border ${meta.highlight ? 'border-[var(--primary-color)] shadow-xl relative' : 'border-gray-200 shadow-sm'} flex flex-col`}>
                            {meta.highlight && (
                                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-[var(--primary-color)] text-white px-4 py-1 rounded-full text-sm font-medium">
                                    {t.rooms.bestseller}
                                </div>
                            )}
                            <div className="mb-4">
                                <h3 className="text-2xl font-bold text-gray-900">{room.name}</h3>
                                <div className="text-sm text-gray-500">{meta.size} | {meta.qty} {t.rooms.unit}</div>
                            </div>
                            <div className="mb-6">
                                <span className="text-3xl font-bold text-[var(--primary-color)]">Rp {meta.price}</span>
                                <span className="text-gray-500">{t.rooms.night}</span>
                            </div>
                            <ul className="space-y-3 mb-8 flex-1">
                                {room.features.map((feature, idx) => (
                                    <li key={idx} className="flex items-center gap-3 text-gray-600">
                                        <div className="icon-check w-5 h-5 text-green-500"></div>
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                            <button onClick={() => document.getElementById('booking').scrollIntoView({behavior:'smooth'})} className={`w-full py-3 rounded-lg font-bold transition-colors ${meta.highlight ? 'bg-[var(--primary-color)] text-white hover:bg-orange-700' : 'bg-gray-100 text-gray-800 hover:bg-gray-200'}`}>
                                {t.rooms.select}
                            </button>
                        </div>
                    );
                })}
            </div>

            <div className="mt-12 p-6 bg-blue-50 rounded-xl flex items-start gap-4 max-w-2xl mx-auto">
                <div className="p-3 bg-blue-100 rounded-lg">
                    <div className="icon-info text-blue-600 text-xl"></div>
                </div>
                <div>
                    <h4 className="font-bold text-blue-900 mb-1">{t.rooms.extra_title}</h4>
                    <p className="text-blue-700">{t.rooms.extra_desc}</p>
                </div>
            </div>
        </section>
    );
}