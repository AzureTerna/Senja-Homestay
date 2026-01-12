function Booking() {
    const { t } = useLanguage();
    const [formData, setFormData] = React.useState({
        name: '',
        phone: '',
        checkIn: '',
        checkOut: '',
        roomType: 'Superior',
        guests: 1
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleWhatsAppSubmit = (e) => {
        e.preventDefault();
        
        // Format pesan untuk WhatsApp agar lebih rapi
        const message = `*Halo Senja Homestay, saya ingin reservasi:*\n\n` +
            `👤 *Nama:* ${formData.name}\n` +
            `📱 *No HP:* ${formData.phone}\n` +
            `📅 *Check-in:* ${formData.checkIn}\n` +
            `📅 *Check-out:* ${formData.checkOut}\n` +
            `🏠 *Tipe Kamar:* ${formData.roomType}\n` +
            `👥 *Jumlah Tamu:* ${formData.guests}\n\n` +
            `Mohon info ketersediaannya. Terima kasih.`;
            
        const phoneNumber = "6287886148425"; 
        const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
        
        window.open(url, '_blank');
    };

    return (
        <section id="booking" className="section-padding bg-orange-50" data-name="booking" data-file="components/Booking.js">
            <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
                <div className="grid md:grid-cols-5">
                    <div className="md:col-span-2 bg-[var(--primary-color)] p-8 text-white flex flex-col justify-between">
                        <div>
                            <h3 className="text-2xl font-bold mb-4">{t.booking.contact_title}</h3>
                            <p className="mb-6 opacity-90">{t.booking.contact_desc}</p>
                            
                            <div className="space-y-4">
                                <div className="flex items-center gap-3">
                                    <div className="icon-phone w-5 h-5"></div>
                                    <span>+62 878 8614 8425</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="icon-map-pin w-5 h-5"></div>
                                    <span>Senja Homestay</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="icon-clock w-5 h-5"></div>
                                    <span>{t.booking.response}</span>
                                </div>
                            </div>
                        </div>
                        <div className="mt-8">
                             <div className="p-4 bg-white/10 rounded-lg backdrop-blur-sm">
                                <p className="text-sm font-medium">{t.booking.already_booked}</p>
                                <a href="https://forms.gle/2jaGsTYGXKL9rVgYA" target="_blank" className="mt-2 block text-center bg-white text-[var(--primary-color)] py-2 rounded font-bold hover:bg-gray-100 transition-colors">
                                    {t.booking.confirm_btn}
                                </a>
                             </div>
                        </div>
                    </div>

                    <div className="md:col-span-3 p-8">
                        <h2 className="text-2xl font-bold text-gray-900 mb-6">{t.booking.form_title}</h2>
                        <form onSubmit={handleWhatsAppSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">{t.booking.label_name}</label>
                                <input 
                                    type="text" 
                                    name="name"
                                    required
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all"
                                    placeholder={t.booking.placeholder_name}
                                    value={formData.name}
                                    onChange={handleChange}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">{t.booking.label_phone}</label>
                                <input 
                                    type="tel" 
                                    name="phone"
                                    required
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all"
                                    placeholder="08xxxxxxxxxx"
                                    value={formData.phone}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">{t.booking.label_checkin}</label>
                                    <input 
                                        type="date" 
                                        name="checkIn"
                                        required
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all"
                                        value={formData.checkIn}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">{t.booking.label_checkout}</label>
                                    <input 
                                        type="date" 
                                        name="checkOut"
                                        required
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all"
                                        value={formData.checkOut}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">{t.booking.label_room}</label>
                                    <select 
                                        name="roomType"
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all"
                                        value={formData.roomType}
                                        onChange={handleChange}
                                    >
                                        <option value="Standar">Standar</option>
                                        <option value="Superior">Superior</option>
                                        <option value="Family">Family</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">{t.booking.label_guests}</label>
                                    <input 
                                        type="number" 
                                        name="guests"
                                        min="1"
                                        max="10"
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all"
                                        value={formData.guests}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>
                            
                            <button type="submit" className="w-full btn btn-primary justify-center py-3 mt-4 text-lg">
                                <div className="icon-send"></div>
                                {t.booking.submit_btn}
                            </button>
                            <p className="text-xs text-center text-gray-500 mt-2">
                                {t.booking.wa_notice}
                            </p>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}