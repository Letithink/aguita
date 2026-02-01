
import { useState, useEffect } from 'react';
import type { NavItem } from '../../types';

interface NavigationSidebarProps {
    items: NavItem[];
}

export default function NavigationSidebar({ items }: NavigationSidebarProps) {
    const [activeSection, setActiveSection] = useState('consejo');

    useEffect(() => {
        const handleScroll = () => {
            const sections = items.map(item => document.querySelector(item.href));
            const scrollPosition = window.scrollY + 200;

            for (let i = sections.length - 1; i >= 0; i--) {
                const section = sections[i];
                if (section && section.getBoundingClientRect().top + window.scrollY <= scrollPosition) {
                    setActiveSection(items[i].id);
                    break;
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [items]);

    const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        e.preventDefault();
        const element = document.querySelector(href);
        if (element) {
            const offset = 100;
            const elementPosition = element.getBoundingClientRect().top + window.scrollY;
            window.scrollTo({
                top: elementPosition - offset,
                behavior: 'smooth'
            });
        }
    };

    return (
        <nav className="sticky top-24 bg-white border border-slate-200 rounded-lg shadow-sm p-6 h-fit">
            <h3 className="font-semibold text-slate-900 mb-4 text-sm uppercase tracking-wide">
                Navegación
            </h3>
            <ul className="space-y-2">
                {items.map((item) => (
                    <li key={item.id}>
                        <a
                            href={item.href}
                            onClick={(e) => handleClick(e, item.href)}
                            className={`block py-2 px-3 rounded-md text-sm transition-all ${activeSection === item.id
                                    ? 'bg-slate-900 text-white font-medium'
                                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                                }`}
                        >
                            {item.label}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    );
}
