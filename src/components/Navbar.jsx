function Navbar() {
    return (
        <div>
            <nav className="fixed top-0 w-full z-50 bg-[#FBFAEE]/90 dark:bg-[#1B1C15]/90 backdrop-blur-xl border-b border-[#D4AF37]/20 shadow-[0_12px_40px_rgba(27,28,21,0.06)] h-20 flex justify-between items-center px-8 max-w-full mx-auto">
                <div className="text-2xl font-black font-['Noto_Serif'] italic text-[#735C00] dark:text-[#D4AF37] uppercase tracking-tighter">
                    The Playbook
                </div>
                <div className="hidden md:flex gap-8 items-center">
                    <a className="font-['Noto_Serif'] font-bold tracking-tight text-[#735C00] dark:text-[#D4AF37] border-b-2 border-[#D4AF37] pb-1 transition-transform scale-95 active:scale-90" href="#">Home</a>
                    <a className="font-['Noto_Serif'] font-bold tracking-tight text-[#1B1C15]/70 dark:text-[#FBFAEE]/70 hover:text-[#735C00] transition-colors duration-300" href="#">Cricket</a>
                    <a className="font-['Noto_Serif'] font-bold tracking-tight text-[#1B1C15]/70 dark:text-[#FBFAEE]/70 hover:text-[#735C00] transition-colors duration-300" href="#">Football</a>
                    <a className="font-['Noto_Serif'] font-bold tracking-tight text-[#1B1C15]/70 dark:text-[#FBFAEE]/70 hover:text-[#735C00] transition-colors duration-300" href="#">Olympics</a>
                    <a className="font-['Noto_Serif'] font-bold tracking-tight text-[#1B1C15]/70 dark:text-[#FBFAEE]/70 hover:text-[#735C00] transition-colors duration-300" href="#">Athlete Stories</a>
                </div>
                <div className="flex items-center gap-4">
                    <button className="material-symbols-outlined text-[#735C00] dark:text-[#D4AF37] text-2xl" data-icon="live_tv">live_tv</button>
                    <button className="material-symbols-outlined text-[#735C00] dark:text-[#D4AF37] text-2xl" data-icon="search">search</button>
                </div>
            </nav>
        </div>
    );
}

export default Navbar;