function Navbar() {
    const [isOpen, setIsOpen] = React.useState(false);
    const { language, toggleLanguage, t } = useLanguage();

    const scrollToSection = (id) => {
        setIsOpen(false);
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md shadow-sm z-50 border-b border-orange-100" data-name="navbar" data-file="components/Navbar.js">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => scrollToSection('home')}>
                        <span className="text-[var(--primary-color)] text-2xl font-bold flex items-center gap-2">
                            <div className="icon-sun text-2xl"></div>
                            Senja Homestay
                        </span>
                    </div>
                    
                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-8">
                        <button onClick={() => scrollToSection('home')} className="text-gray-600 hover:text-[var(--primary-color)] font-medium">{t.nav.home}</button>
                        <button onClick={() => scrollToSection('about')} className="text-gray-600 hover:text-[var(--primary-color)] font-medium">{t.nav.about}</button>
                        <button onClick={() => scrollToSection('activities')} className="text-gray-600 hover:text-[var(--primary-color)] font-medium">{t.nav.activities}</button>
                        <button onClick={() => scrollToSection('rooms')} className="text-gray-600 hover:text-[var(--primary-color)] font-medium">{t.nav.rooms}</button>
                        
                        {/* Language Toggle */}
                        <button 
                            onClick={toggleLanguage} 
                            className="flex items-center gap-1 px-3 py-1 rounded-full border border-gray-200 hover:bg-gray-50 text-sm font-semibold transition-colors"
                            title="Switch Language"
                        >
                            <div className="icon-languages text-gray-500 w-4 h-4"></div>
                            <span>{language === 'id' ? 'ID' : 'EN'}</span>
                        </button>

                        <button onClick={() => scrollToSection('booking')} className="btn btn-primary py-1.5 px-4 text-sm">
                            {t.nav.book}
                        </button>
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden flex items-center gap-4">
                        <button 
                            onClick={toggleLanguage} 
                            className="flex items-center gap-1 px-2 py-1 rounded border border-gray-200 hover:bg-gray-50 text-sm font-semibold"
                        >
                            {language === 'id' ? 'ID' : 'EN'}
                        </button>
                        <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600 hover:text-gray-900 focus:outline-none">
                            <div className={isOpen ? "icon-x text-2xl" : "icon-menu text-2xl"}></div>
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-white border-t border-gray-100">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        <button onClick={() => scrollToSection('home')} className="block w-full text-left px-3 py-2 text-gray-600 hover:bg-orange-50 rounded-md">{t.nav.home}</button>
                        <button onClick={() => scrollToSection('about')} className="block w-full text-left px-3 py-2 text-gray-600 hover:bg-orange-50 rounded-md">{t.nav.about}</button>
                        <button onClick={() => scrollToSection('activities')} className="block w-full text-left px-3 py-2 text-gray-600 hover:bg-orange-50 rounded-md">{t.nav.activities}</button>
                        <button onClick={() => scrollToSection('rooms')} className="block w-full text-left px-3 py-2 text-gray-600 hover:bg-orange-50 rounded-md">{t.nav.rooms}</button>
                        <button onClick={() => scrollToSection('booking')} className="block w-full text-left px-3 py-2 text-[var(--primary-color)] font-bold hover:bg-orange-50 rounded-md">{t.nav.book}</button>
                    </div>
                </div>
            )}
        </nav>
    );
}