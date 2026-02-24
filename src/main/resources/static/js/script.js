document.addEventListener('DOMContentLoaded', () => {
    // Lucide Icons Initialization
    lucide.createIcons();

    // --- Product Category Tab Logic ---
    const tabBtns = document.querySelectorAll('.tab-btn');
    const productGrid = document.getElementById('hair-grid');

    const products = {
        hair: [
            { img: '🧴', name: 'Anti-Hairfall Shampoo', desc: 'Rosemary + Redensyl', price: '499', oldPrice: '599', tag: 'Bestseller' },
            { img: '🧅', name: 'Onion Hair Oil', desc: 'Bhringraj + Sesame', price: '399', oldPrice: '449' },
            { img: '🌾', name: 'Rice Spa Mask', desc: 'Fermented Rice Water', price: '549', oldPrice: '699' }
        ],
        skin: [
            { img: '💦', name: 'Aqua Gel Moisturizer', desc: 'Earth Marine Water', price: '599', oldPrice: '749', tag: 'Trending' },
            { img: '🍋', name: 'Vitamin C Serum', desc: 'Japanese Yuzu', price: '649', oldPrice: '899' },
            { img: '🍵', name: 'Green Tea Face Wash', desc: 'Matcha + Hyaluronic', price: '349', oldPrice: '499' }
        ],
        body: [
            { img: '🥥', name: 'Deep Moisture Lotion', desc: 'Coconut + Shea Butter', price: '449', oldPrice: '599' },
            { img: '🚿', name: 'Shower Essentials', desc: 'Tea Tree + Cactus', price: '599', oldPrice: '799', tag: 'Bundle' }
        ]
    };

    const renderProducts = (category) => {
        productGrid.innerHTML = products[category].map(p => `
            <div class="product-item" data-category="${category}">
                <div class="product-image">${p.img}</div>
                <div class="product-details">
                    ${p.tag ? `<span class="product-tag">${p.tag}</span>` : ''}
                    <h3>${p.name}</h3>
                    <p>${p.desc}</p>
                    <div class="price">₹${p.price} <span class="old-price">₹${p.oldPrice}</span></div>
                    <button class="btn-add">Add to Cart</button>
                </div>
            </div>
        `).join('');

        // Re-animate items
        const items = productGrid.querySelectorAll('.product-item');
        items.forEach((item, i) => {
            item.style.opacity = '0';
            item.style.transform = 'translateY(20px)';
            setTimeout(() => {
                item.style.transition = 'all 0.4s ease';
                item.style.opacity = '1';
                item.style.transform = 'translateY(0)';
            }, i * 100);
        });
    };

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderProducts(btn.dataset.category);
        });
    });

    // --- Add to Cart Interaction ---
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('btn-add')) {
            const btn = e.target;
            const originalText = btn.textContent;
            btn.textContent = 'Adding...';
            btn.style.backgroundColor = '#4CAF50';
            btn.style.color = 'white';

            setTimeout(() => {
                btn.textContent = 'Added to Cart!';
                // Reset after delay
                setTimeout(() => {
                    btn.textContent = originalText;
                    btn.style.backgroundColor = 'white';
                    btn.style.color = '#4CAF50';
                }, 1500);
            }, 800);
        }
    });

    // --- Utility Search Focus ---
    const searchBtn = document.querySelector('.utility-right a[href="#"]');
    if (searchBtn) {
        searchBtn.addEventListener('click', (e) => {
            e.preventDefault();
            alert("Opening Naturali-inspired search overlay...");
        });
    }

    // --- Smooth Scroll for "View All" etc ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
});
