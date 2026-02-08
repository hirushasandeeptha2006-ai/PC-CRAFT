// --- ENHANCED BUILDER LOGIC ---
const partDatabase = {
    cpus: [
        { name: "AMD Athlon 3000G (APU)", price: 65, brand: "amd", tier: "minimum", score: 25 },
        { name: "Intel Celeron G5905", price: 55, brand: "intel", tier: "minimum", score: 20 },
        { name: "AMD Ryzen 5 5600G (APU)", price: 125, brand: "amd", tier: "office", score: 45 },
        { name: "Intel Core i3-10100", price: 90, brand: "intel", tier: "office", score: 40 },
        { name: "Intel Core i3-12100F", price: 99, brand: "intel", tier: "basic", score: 50 },
        { name: "AMD Ryzen 5 5500", price: 95, brand: "amd", tier: "basic", score: 55 },
        { name: "Intel Core i3-13100F", price: 120, brand: "intel", tier: "entry", score: 52 },
        { name: "AMD Ryzen 5 5600", price: 135, brand: "amd", tier: "entry", score: 60 },
        { name: "Intel Core i5-13400F", price: 200, brand: "intel", tier: "mid", score: 75 },
        { name: "AMD Ryzen 5 7600", price: 215, brand: "amd", tier: "mid", score: 80 },
        { name: "Intel Core i7-13700K", price: 380, brand: "intel", tier: "high", score: 95 },
        { name: "AMD Ryzen 7 7800X3D", price: 399, brand: "amd", tier: "high", score: 100 },
        { name: "Intel Core i9-14900K", price: 580, brand: "intel", tier: "ultra", score: 110 },
        { name: "AMD Ryzen 9 7950X3D", price: 650, brand: "amd", tier: "ultra", score: 110 }
    ],
    coolers: [
        { name: "Included Stock Cooler", price: 0, tier: "minimum" },
        { name: "Included Stock Cooler", price: 0, tier: "office" },
        { name: "Included Stock Cooler", price: 0, tier: "basic" },
        { name: "Included Stock Cooler", price: 0, tier: "entry" },
        { name: "Thermalright Assassin X 120 SE", price: 20, tier: "mid" },
        { name: "DeepCool AK620 Zero Dark", price: 65, tier: "high" },
        { name: "Arctic Liquid Freezer III 360", price: 110, tier: "ultra" }
    ],
    gpus: [
        { name: "AMD Radeon RX 580 8GB (Refurb)", price: 110, brand: "amd", tier: "basic" },
        { name: "Intel Arc A380 6GB", price: 119, brand: "intel", tier: "basic" },
        { name: "AMD Radeon RX 6600 8GB", price: 199, brand: "amd", tier: "entry" },
        { name: "NVIDIA RTX 3050 6GB", price: 179, brand: "nvidia", tier: "entry" },
        { name: "NVIDIA RTX 3060 12GB", price: 289, brand: "nvidia", tier: "mid" },
        { name: "AMD Radeon RX 7600", price: 269, brand: "amd", tier: "mid" },
        { name: "NVIDIA RTX 4070 Super", price: 599, brand: "nvidia", tier: "high" },
        { name: "AMD Radeon RX 7900 XT", price: 749, brand: "amd", tier: "high" },
        { name: "NVIDIA RTX 4080 Super", price: 999, brand: "nvidia", tier: "ultra" },
        { name: "NVIDIA RTX 4090", price: 1699, brand: "nvidia", tier: "ultra" }
    ],
    mobos: [
        { name: "ASRock A320M-HDV", price: 60, brand: "amd", tier: "minimum", type: "ddr4" },
        { name: "Gigabyte H410M H", price: 65, brand: "intel", tier: "minimum", type: "ddr4" },
        { name: "MSI A520M-A PRO", price: 70, brand: "amd", tier: "office", type: "ddr4" },
        { name: "ASRock H510M-HVS", price: 75, brand: "intel", tier: "office", type: "ddr4" },
        { name: "Gigabyte B450M DS3H", price: 80, brand: "amd", tier: "basic", type: "ddr4" },
        { name: "ASRock B660M-HDV", price: 90, brand: "intel", tier: "basic", type: "ddr4" },
        { name: "MSI B550M PRO-VDH WiFi", price: 110, brand: "amd", tier: "entry", type: "ddr4" },
        { name: "MSI PRO B760-P WiFi", price: 160, brand: "intel", tier: "entry", type: "ddr4" },
        { name: "Gigabyte B650 Gaming X AX", price: 190, brand: "amd", tier: "mid", type: "ddr5" },
        { name: "ASUS ROG Strix Z790-A Gaming", price: 280, brand: "intel", tier: "high", type: "ddr5" },
        { name: "ASUS CROSSHAIR X670E HERO", price: 580, brand: "amd", tier: "ultra", type: "ddr5" }
    ],
    ram: [
        { name: "Crucial 4GB DDR4-2666", price: 15, type: "ddr4", tier: "minimum" },
        { name: "Silicon Power 8GB (1x8) DDR4-2666", price: 20, type: "ddr4", tier: "office" },
        { name: "Silicon Power 16GB (2x8) DDR4-3200", price: 35, type: "ddr4", tier: "basic" },
        { name: "TeamGroup 16GB (2x8) DDR4-3600", price: 45, type: "ddr4", tier: "entry" },
        { name: "TeamGroup 32GB (2x16) DDR4-3600", price: 65, type: "ddr4", tier: "mid" },
        { name: "G.Skill Flare X5 32GB (2x16) DDR5-6000", price: 95, type: "ddr5", tier: "mid" },
        { name: "Corsair Dominator Titanium 64GB DDR5-6600", price: 290, type: "ddr5", tier: "ultra" }
    ],
    ssd: [
        { name: "Patriot P210 256GB SSD", price: 20, tier: "minimum" },
        { name: "Patriot P300 512GB NVMe", price: 35, tier: "office" },
        { name: "Kingston NV2 1TB NVMe", price: 60, tier: "basic" },
        { name: "Crucial P3 Plus 1TB", price: 65, tier: "entry" },
        { name: "Samsung 980 PRO 1TB", price: 89, tier: "mid" },
        { name: "WD_BLACK SN850X 2TB", price: 155, tier: "high" },
        { name: "Samsung 990 PRO 4TB", price: 320, tier: "ultra" }
    ],
    psu: [
        { name: "Thermaltake Smart 430W", price: 35, tier: "minimum" },
        { name: "Thermaltake Smart 500W", price: 40, tier: "office" },
        { name: "EVGA 600 W1 600W", price: 50, tier: "basic" },
        { name: "MSI MAG A650BN 650W", price: 65, tier: "entry" },
        { name: "Corsair RM750e 750W", price: 99, tier: "mid" },
        { name: "Corsair RM850x 850W", price: 130, tier: "high" },
        { name: "Seasonic Vertex 1200W", price: 280, tier: "ultra" }
    ],
    case: [
        { name: "DIYPC F2 MicroATX", price: 35, tier: "minimum" },
        { name: "Rosewill FBM-X2", price: 40, tier: "office" },
        { name: "Montech X3 Mesh", price: 60, tier: "basic" },
        { name: "DeepCool CC560", price: 65, tier: "entry" },
        { name: "NZXT H5 Flow RGB", price: 95, tier: "mid" },
        { name: "Lian Li O11 Dynamic Evo", price: 160, tier: "high" },
        { name: "Hyte Y70 Touch Infinite", price: 360, tier: "ultra" }
    ]
};

function generateBuild() {
    const budgetTier = document.getElementById('budgetSelect').value;
    const useCase = document.getElementById('useSelect').value;
    const cpuPref = document.getElementById('cpuSelect').value;
    const gpuPref = document.getElementById('gpuSelect').value;

    const loader = document.getElementById('loader');
    const resultDiv = document.getElementById('buildResult');
    const listDiv = document.getElementById('partsList');

    // Reset UI
    resultDiv.classList.add('hidden');
    loader.classList.remove('hidden');

    // Logic Simulation
    setTimeout(() => {
        loader.classList.add('hidden');

        const build = {
            cpu: null,
            cooler: null,
            mobo: null,
            ram: null,
            gpu: null,
            storage: null,
            psu: null,
            case: null
        };

        // --- Helper to get parts with fallback ---
        const getPart = (type, tier) => {
            let candidates = partDatabase[type].filter(p => p.tier === tier);
            if (candidates.length === 0) {
                // Fallback to closest available (assuming sorted basic->ultra)
                const fallbacks = { 'minimum': 'office', 'office': 'basic', 'basic': 'entry', 'entry': 'mid', 'mid': 'entry', 'high': 'mid', 'ultra': 'high' };
                const nextTier = fallbacks[tier] || 'mid';
                candidates = partDatabase[type].filter(p => p.tier === nextTier);
            }
            return candidates.length > 0 ? candidates[0] : partDatabase[type][0];
        };

        // --- 1. SELECT CPU ---
        let availableCPUs = partDatabase.cpus.filter(c => c.tier === budgetTier);
        if (availableCPUs.length === 0) availableCPUs = partDatabase.cpus.filter(c => c.tier === 'mid');

        let selectedCpu = availableCPUs[0];

        // Apply Preference
        if (cpuPref !== 'any') {
            const preferred = availableCPUs.filter(c => c.brand === cpuPref);
            if (preferred.length > 0) selectedCpu = preferred[0];
        }
        build.cpu = selectedCpu;

        // --- 2. SELECT COOLER ---
        if (['minimum', 'office', 'basic', 'entry'].includes(budgetTier)) {
            build.cooler = partDatabase.coolers.find(c => c.tier === budgetTier) || partDatabase.coolers[0];
        } else {
            build.cooler = getPart('coolers', budgetTier);
        }

        // --- 3. SELECT MOTHERBOARD ---
        let validMobos = partDatabase.mobos.filter(m => m.brand === build.cpu.brand);
        let selectedMobo = validMobos.find(m => m.tier === budgetTier);
        if (!selectedMobo) {
            // Fallback Logic for Mobo
            selectedMobo = validMobos.find(m => m.tier === 'minimum') || validMobos[0];
        }
        build.mobo = selectedMobo;

        // --- 4. SELECT RAM ---
        const requiredType = build.mobo.type;
        let validRam = partDatabase.ram.filter(r => r.type === requiredType);
        let selectedRam = validRam.find(r => r.tier === budgetTier);
        if (!selectedRam) selectedRam = validRam[0];
        build.ram = selectedRam;

        // --- 5. SELECT GPU ---
        if (budgetTier === 'office' || budgetTier === 'minimum') {
            build.gpu = null;
        } else {
            let validGpus = partDatabase.gpus.filter(g => g.tier === budgetTier);
            if (validGpus.length === 0) validGpus = partDatabase.gpus.filter(g => g.tier === 'basic');

            let selectedGpu = validGpus[0];
            if (gpuPref !== 'any') {
                const preferred = validGpus.find(g => g.brand === gpuPref);
                if (preferred) selectedGpu = preferred;
            }
            build.gpu = selectedGpu;
        }

        // --- 6. STORAGE, PSU, CASE ---
        build.storage = getPart('ssd', budgetTier);
        build.psu = getPart('psu', budgetTier);
        build.case = getPart('case', budgetTier);

        // --- RENDER ---
        const partsMap = {
            cpu: { icon: 'cpu', label: 'Processor (CPU)', desc: 'The brain of your computer.' },
            cooler: { icon: 'thermometer', label: 'CPU Cooler', desc: 'Keeps your processor cool under load.' },
            mobo: { icon: 'circuit-board', label: 'Motherboard', desc: 'Connects all components together.' },
            ram: { icon: 'memory-stick', label: 'Memory (RAM)', desc: 'Short-term memory for active tasks.' },
            gpu: { icon: 'monitor-play', label: 'Graphics Card (GPU)', desc: 'Handles gaming and video rendering.' },
            storage: { icon: 'hard-drive', label: 'Storage (SSD)', desc: 'Stores your files and OS fast.' },
            psu: { icon: 'zap', label: 'Power Supply (PSU)', desc: 'Powers your entire system.' },
            case: { icon: 'box', label: 'PC Case', desc: 'Holds and protects your build.' }
        };

        let html = '';
        let totalCost = 0;
        let index = 0;

        for (const [key, part] of Object.entries(build)) {
            if (!part) continue;
            totalCost += part.price;
            const delay = index * 75;
            const meta = partsMap[key];

            let borderColorClass = 'border-slate-200';
            if (key === 'cpu' || key === 'gpu') {
                borderColorClass = (key === 'cpu' && part.brand === 'amd') || (key === 'gpu' && part.brand === 'amd') ? 'border-red-100' :
                    (part.brand === 'intel' || part.brand === 'nvidia' ? 'border-blue-100' : 'border-slate-200');
            }

            html += `
                <div class="group relative flex flex-col md:flex-row items-center bg-white border ${borderColorClass} rounded-2xl p-5 shadow-sm hover:shadow-xl transition-all duration-300"
                        style="animation: fadeInUp 0.5s ease-out forwards ${delay}ms; opacity: 0; transform: translateY(10px);">
                    
                    <!-- Icon & Label -->
                    <div class="flex items-center gap-4 w-full md:w-5/12">
                        <div class="w-16 h-16 rounded-2xl bg-gradient-to-br from-slate-50 to-slate-100 border border-slate-100 flex items-center justify-center text-primary shadow-inner">
                            <i data-lucide="${meta.icon}" class="w-8 h-8 opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all"></i>
                        </div>
                        <div>
                            <div class="text-[10px] font-bold text-slate-400 uppercase tracking-widest">${meta.label}</div>
                            <div class="text-lg font-bold text-textMain leading-tight group-hover:text-primary transition-colors">${part.name}</div>
                        </div>
                    </div>

                    <!-- Description -->
                    <div class="hidden md:block w-4/12 px-4">
                        <p class="text-xs text-slate-400 font-medium">${meta.desc}</p>
                    </div>
                    
                    <!-- Price & Buttons -->
                    <div class="flex flex-col md:items-end w-full md:w-4/12 mt-4 md:mt-0 gap-2">
                        <div class="font-bold text-xl text-textMain">$${part.price} <span class="text-[10px] text-slate-400 font-normal">est.</span></div>
                        <div class="flex gap-2 w-full">
                            <a href="https://amazon.com/s?k=${encodeURIComponent(part.name)}" target="_blank" 
                                class="flex-1 btn-ripple bg-[#232f3e] hover:bg-[#131921] text-white text-[11px] font-bold py-2.5 rounded-lg shadow-md transition-all text-center flex items-center justify-center gap-1">
                                Amazon <i data-lucide="external-link" class="w-3 h-3 text-yellow-500"></i>
                            </a>
                            <a href="https://www.newegg.com/p/pl?d=${encodeURIComponent(part.name)}" target="_blank" 
                                class="flex-1 btn-ripple bg-[#0a3580] hover:bg-[#062254] text-white text-[11px] font-bold py-2.5 rounded-lg shadow-md transition-all text-center flex items-center justify-center gap-1">
                                Newegg <i data-lucide="external-link" class="w-3 h-3 text-yellow-400"></i>
                            </a>
                        </div>
                    </div>
                </div>
            `;
            index++;
        }

        // Total Row
        html += `
            <div class="mt-8 relative overflow-hidden bg-slate-900 text-white rounded-3xl p-8 shadow-2xl flex flex-col md:flex-row items-center justify-between"
                style="animation: fadeInUp 0.5s ease-out forwards ${index * 100}ms; opacity: 0; transform: translateY(10px);">
                <div class="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 pointer-events-none"></div>
                <div class="relative z-10 text-center md:text-left mb-4 md:mb-0">
                    <h3 class="text-2xl font-bold">Total Build Cost</h3>
                    <p class="text-slate-400 text-sm">Estimated market price. Taxes not included.</p>
                </div>
                <div class="relative z-10 flex items-center gap-4">
                    <span class="font-bold text-4xl text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">$${totalCost}</span>
                </div>
            </div>
        `

        listDiv.innerHTML = html;
        resultDiv.classList.remove('hidden');

        lucide.createIcons();
        resultDiv.scrollIntoView({ behavior: 'smooth', block: 'start' });

        // Save build to Firebase (User Request)
        // Save build to Firebase (User Request)
        if (window.saveBuildToFirebase) {
            const currentBuildData = {
                budget: document.getElementById('budgetSelect').value,
                useCase: document.getElementById('useSelect').value,
                cpu: build.cpu.name,
                gpu: build.gpu ? build.gpu.name : 'Integrated Graphics',
                mobo: build.mobo.name,
                ram: build.ram.name,
                storage: build.storage.name,
                psu: build.psu.name,
                case: build.case.name,
                cooler: build.cooler.name,
                totalCost: totalCost,
                date: new Date().toISOString()
            };
            window.saveBuildToFirebase(currentBuildData);
        }

    }, 800);
}