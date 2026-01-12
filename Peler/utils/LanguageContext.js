const LanguageContext = React.createContext();

const translations = {
    id: {
        nav: {
            home: "Beranda",
            about: "Tentang",
            activities: "Aktivitas",
            rooms: "Kamar",
            book: "Pesan Sekarang"
        },
        hero: {
            title_1: "Nikmati Kehangatan Senja",
            title_2: "di Senja Homestay",
            subtitle: "Penginapan nyaman, bersih, dan terjangkau dengan pemandangan sawah yang menenangkan.",
            cta_reserve: "Reservasi Sekarang",
            cta_contact: "Hubungi Kami",
            location: "Lihat Lokasi di Google Maps"
        },
        about: {
            tag: "Tentang Kami",
            title: "Sejarah & Cerita",
            p1: "Didirikan pada tahun 2023, Senja Homestay lahir dari inspirasi sederhana namun mendalam: keindahan momen matahari terbenam.",
            p2: "Nama 'Senja' dipilih bukan tanpa alasan. Ia menggambarkan suasana hangat, tenang, dan indah—sebuah filosofi yang kami bawa dalam setiap pelayanan kami.",
            p3: "Dirancang khusus untuk menyediakan tempat penginapan yang nyaman, bersih, dan terjangkau.",
            attr_warm: "Suasana Hangat",
            attr_warm_desc: "Pelayanan ramah kekeluargaan",
            attr_nature: "Alam Asri",
            attr_nature_desc: "Dikelilingi pemandangan hijau"
        },
        activities: {
            title: "Aktivitas Seru",
            subtitle: "Nikmati pengalaman menginap yang tak terlupakan dengan berbagai aktivitas alam yang menyegarkan.",
            items: [
                {
                    title: "Breakfast View Sawah",
                    desc: "Sarapan dengan panorama sawah hijau & udara segar.",
                    benefits: ["Tenang", "Alami", "Instagramable"]
                },
                {
                    title: "Morning Walk",
                    desc: "Jalan pagi menyusuri pematang sawah yang asri.",
                    benefits: ["Healing Alami", "Bebas Polusi"]
                },
                {
                    title: "Sunrise / Sunset Experience",
                    desc: "Menikmati matahari terbit/terbenam langsung dari homestay.",
                    benefits: ["Pemandangan Eksklusif", "Jarang Ada"]
                },
                {
                    title: "Coffee / Tea Time",
                    desc: "Ngopi sore santai di pinggir sawah dengan suara alam.",
                    benefits: ["Relaksasi Total", "Suasana Pedesaan"]
                },
                {
                    title: "Foto & Konten Alam",
                    desc: "Spot foto natural berlatar sawah yang estetik.",
                    benefits: ["Cocok untuk Konten", "Staycation Seru"]
                }
            ]
        },
        rooms: {
            title: "Pilihan Kamar",
            subtitle: "Total 9 Kamar tersedia untuk kenyamanan istirahat Anda.",
            unit: "Unit",
            night: "/malam",
            select: "Pilih Kamar",
            bestseller: "Paling Laris",
            extra_title: "Butuh Kasur Tambahan?",
            extra_desc: "Tersedia Extra Bed dengan harga terjangkau Rp 50.000/malam.",
            items: [
                {
                    name: "Standar",
                    features: ["Kipas Angin", "Sharing Bathroom", "Lemari Kecil", "WiFi Area"]
                },
                {
                    name: "Superior",
                    features: ["AC Dingin", "TV LED", "Kamar Mandi Dalam", "Shower", "Handuk", "WiFi Kencang"]
                },
                {
                    name: "Family",
                    features: ["AC Dingin", "TV LED Besar", "Kamar Mandi Dalam", "Ruang Lebih Luas", "Cocok untuk Keluarga", "Amenities Lengkap"]
                }
            ]
        },
        booking: {
            contact_title: "Informasi Kontak",
            contact_desc: "Hubungi kami langsung untuk pertanyaan cepat atau bantuan reservasi.",
            response: "Respon Cepat 24 Jam",
            already_booked: "Sudah Booking via WA?",
            confirm_btn: "Isi Form Konfirmasi",
            form_title: "Formulir Reservasi",
            label_name: "Nama Lengkap",
            placeholder_name: "Masukkan nama anda",
            label_phone: "Nomor Telepon / WhatsApp",
            label_checkin: "Check In",
            label_checkout: "Check Out",
            label_room: "Tipe Kamar",
            label_guests: "Jumlah Tamu",
            submit_btn: "Kirim Reservasi via WhatsApp",
            wa_notice: "Anda akan diarahkan ke WhatsApp untuk mengirim detail pesanan ini."
        },
        location: {
            title: "Lokasi Kami",
            subtitle: "Temukan ketenangan di Senja Homestay",
            btn_maps: "Buka di Google Maps"
        },
        footer: {
            desc: "Pengalaman menginap yang damai dengan nuansa alam yang asri dan pelayanan hangat layaknya keluarga.",
            contact: "Kontak Kami",
            links: "Link Cepat",
            copyright: "© 2026 Senja Homestay. Hak Cipta Dilindungi."
        }
    },
    en: {
        nav: {
            home: "Home",
            about: "About",
            activities: "Activities",
            rooms: "Rooms",
            book: "Book Now"
        },
        hero: {
            title_1: "Enjoy the Warmth of Twilight",
            title_2: "at Senja Homestay",
            subtitle: "Comfortable, clean, and affordable lodging with calming rice field views.",
            cta_reserve: "Reserve Now",
            cta_contact: "Contact Us",
            location: "View Location on Google Maps"
        },
        about: {
            tag: "About Us",
            title: "History & Story",
            p1: "Founded in 2023, Senja Homestay was born from a simple yet profound inspiration: the beauty of sunset moments.",
            p2: "The name 'Senja' (Twilight) was chosen for a reason. It describes a warm, calm, and beautiful atmosphere—a philosophy we bring to our service.",
            p3: "Designed specifically to provide comfortable, clean, and affordable lodging for travelers seeking peace in nature.",
            attr_warm: "Warm Atmosphere",
            attr_warm_desc: "Friendly family-like service",
            attr_nature: "Green Nature",
            attr_nature_desc: "Surrounded by green scenery"
        },
        activities: {
            title: "Fun Activities",
            subtitle: "Enjoy an unforgettable stay with various refreshing nature activities.",
            items: [
                {
                    title: "Rice Field Breakfast",
                    desc: "Breakfast with green rice field panorama & fresh air.",
                    benefits: ["Calm", "Natural", "Instagramable"]
                },
                {
                    title: "Morning Walk",
                    desc: "Morning walk along the beautiful rice field ridges.",
                    benefits: ["Natural Healing", "Pollution Free"]
                },
                {
                    title: "Sunrise / Sunset Experience",
                    desc: "Enjoy the sunrise/sunset directly from the homestay.",
                    benefits: ["Exclusive View", "Rare in Cities"]
                },
                {
                    title: "Coffee / Tea Time",
                    desc: "Relaxing afternoon coffee by the rice fields with nature sounds.",
                    benefits: ["Total Relaxation", "Rural Atmosphere"]
                },
                {
                    title: "Nature Photos & Content",
                    desc: "Natural photo spots with aesthetic rice field backgrounds.",
                    benefits: ["Good for Content", "Fun Staycation"]
                }
            ]
        },
        rooms: {
            title: "Room Choices",
            subtitle: "Total 9 Rooms available for your comfortable rest.",
            unit: "Units",
            night: "/night",
            select: "Select Room",
            bestseller: "Best Seller",
            extra_title: "Need Extra Bed?",
            extra_desc: "Extra Bed available at affordable price Rp 50,000/night.",
            items: [
                {
                    name: "Standard",
                    features: ["Fan", "Sharing Bathroom", "Small Cabinet", "WiFi Area"]
                },
                {
                    name: "Superior",
                    features: ["Cold AC", "LED TV", "Private Bathroom", "Shower", "Towel", "Fast WiFi"]
                },
                {
                    name: "Family",
                    features: ["Cold AC", "Large LED TV", "Private Bathroom", "More Spacious", "Good for Family", "Complete Amenities"]
                }
            ]
        },
        booking: {
            contact_title: "Contact Information",
            contact_desc: "Contact us directly for quick questions or reservation help.",
            response: "24-Hour Quick Response",
            already_booked: "Booked via WA?",
            confirm_btn: "Fill Confirmation Form",
            form_title: "Reservation Form",
            label_name: "Full Name",
            placeholder_name: "Enter your name",
            label_phone: "Phone Number / WhatsApp",
            label_checkin: "Check In",
            label_checkout: "Check Out",
            label_room: "Room Type",
            label_guests: "Number of Guests",
            submit_btn: "Send Reservation via WhatsApp",
            wa_notice: "You will be redirected to WhatsApp to send these order details."
        },
        location: {
            title: "Our Location",
            subtitle: "Find peace at Senja Homestay",
            btn_maps: "Open in Google Maps"
        },
        footer: {
            desc: "A peaceful stay experience with beautiful nature and warm family-like service.",
            contact: "Contact Us",
            links: "Quick Links",
            copyright: "© 2026 Senja Homestay. All Rights Reserved."
        }
    }
};

function LanguageProvider({ children }) {
    const [language, setLanguage] = React.useState('id');

    const toggleLanguage = () => {
        setLanguage(prev => prev === 'id' ? 'en' : 'id');
    };

    const value = {
        language,
        toggleLanguage,
        t: translations[language]
    };

    return (
        <LanguageContext.Provider value={value}>
            {children}
        </LanguageContext.Provider>
    );
}

function useLanguage() {
    const context = React.useContext(LanguageContext);
    if (context === undefined) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
}