import Link from "next/link";
import { Facebook, Instagram, Phone, Mail, MapPin } from "lucide-react";
import { BRAND_NAME, CONTACT_INFO, SOCIAL_LINKS, NAVIGATION_LINKS, SERVICE_CATEGORIES } from "@/lib/constants";

export function Footer() {
    return (
        <footer className="bg-brand-black text-brand-white pt-20 pb-10 px-6">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                {/* Brand Section */}
                <div className="space-y-6">
                    <Link href="/" className="inline-block">
                        <div className="flex flex-col items-center">
                            <span className="text-4xl font-allura logo-gold-glow leading-[0.8] py-2">
                                Thanh Tuyền
                            </span>
                            <span className="text-[10px] font-poiret tracking-[0.4em] logo-gold-glow font-bold uppercase mt-1">
                                SPA BEAUTY
                            </span>
                        </div>
                    </Link>
                    <p className="text-zinc-400 leading-relaxed font-light">
                        Tận tâm chăm sóc vẻ đẹp Việt. Chúng tôi mang đến những liệu trình spa cao cấp kết hợp tinh hoa truyền thống và công nghệ hiện đại.
                    </p>
                    <div className="flex items-center space-x-4">
                        <a href={SOCIAL_LINKS.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-brand-gold transition-colors">
                            <Facebook size={20} />
                        </a>
                        <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-brand-gold transition-colors">
                            <Instagram size={20} />
                        </a>
                    </div>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="text-lg font-serif font-bold text-brand-gold mb-6">Liên kết</h3>
                    <ul className="space-y-4">
                        {NAVIGATION_LINKS.map((link) => (
                            <li key={link.href}>
                                <Link href={link.href} className="text-zinc-400 hover:text-brand-gold transition-colors">
                                    {link.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Services */}
                <div>
                    <h3 className="text-lg font-serif font-bold text-brand-gold mb-6">Dịch vụ</h3>
                    <ul className="space-y-4">
                        {SERVICE_CATEGORIES.map((category) => (
                            <li key={category.id}>
                                <Link href={`/services?category=${category.id}`} className="text-zinc-400 hover:text-brand-gold transition-colors">
                                    {category.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Contact Info */}
                <div className="space-y-4">
                    <h3 className="text-lg font-serif font-bold text-brand-gold mb-6">Liên hệ</h3>
                    <div className="flex items-start space-x-3 text-zinc-400">
                        <MapPin size={20} className="mt-1 flex-shrink-0 text-brand-gold" />
                        <span>{CONTACT_INFO.address}</span>
                    </div>
                    <div className="flex items-center space-x-3 text-zinc-400">
                        <Phone size={20} className="flex-shrink-0 text-brand-gold" />
                        <a href={`tel:${CONTACT_INFO.phone}`} className="hover:text-brand-gold">{CONTACT_INFO.phone}</a>
                    </div>
                    <div className="flex items-center space-x-3 text-zinc-400">
                        <Mail size={20} className="flex-shrink-0 text-brand-gold" />
                        <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-brand-gold">{CONTACT_INFO.email}</a>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/10 text-center text-zinc-500 text-sm">
                <p>© {new Date().getFullYear()} {BRAND_NAME}. Bản quyền được bảo lưu.</p>
            </div>
        </footer>
    );
}
