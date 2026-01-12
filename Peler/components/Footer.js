function Footer() {
    const { t } = useLanguage();

    return (
        <footer className="bg-gray-900 text-white py-12" data-name="footer" data-file="components/Footer.js">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid md:grid-cols-3 gap-8 mb-8">
                    <div>
                        <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                             <div className="icon-sun text-orange-500"></div>
                             Senja Homestay
                        </h3>
                        <p className="text-gray-400 mb-4">
                            {t.footer.desc}
                        </p>
                    </div>
                    <div>
                        <h4 className="text-lg font-bold mb-4 text-orange-500">{t.footer.contact}</h4>
                        <ul className="space-y-2 text-gray-300">
                            <li className="flex items-start gap-3">
                                <div className="icon-map-pin mt-1 text-gray-500"></div>
                                <a href="https://maps.app.goo.gl/m8ci88FMrSFUR1DP6" target="_blank" className="hover:text-white transition-colors">
                                    Senja Homestay, Indonesia
                                </a>
                            </li>
                            <li className="flex items-center gap-3">
                                <div className="icon-phone text-gray-500"></div>
                                <a href="https://wa.me/6287886148425" className="hover:text-white transition-colors">
                                    +62 878 8614 8425
                                </a>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-lg font-bold mb-4 text-orange-500">{t.footer.links}</h4>
                        <ul className="space-y-2 text-gray-300">
                            <li><button onClick={() => document.getElementById('home').scrollIntoView({behavior:'smooth'})} className="hover:text-white">{t.nav.home}</button></li>
                            <li><button onClick={() => document.getElementById('rooms').scrollIntoView({behavior:'smooth'})} className="hover:text-white">{t.nav.rooms}</button></li>
                            <li><button onClick={() => document.getElementById('booking').scrollIntoView({behavior:'smooth'})} className="hover:text-white">{t.nav.book}</button></li>
                            <li><a href="https://forms.gle/2jaGsTYGXKL9rVgYA" target="_blank" className="hover:text-white">{t.booking.confirm_btn}</a></li>
                        </ul>
                    </div>
                </div>
                <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
                    <p>{t.footer.copyright}</p>
                </div>
            </div>
        </footer>
    );
}