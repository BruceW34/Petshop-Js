// Ürün Veritabanı
const products = [
    {
        id: 1,
        name: "Premium Köpek Yemi",
        category: "dog",
        price: 299.99,
        originalPrice: 399.99,
        image: "🦴",
        description: "Yüksek protein içerikli, tüm ırklara uygun",
        rating: 4.5,
        reviews: 128
    },
    {
        id: 2,
        name: "Kedi Tırmalama Tahtası",
        category: "cat",
        price: 199.99,
        originalPrice: 249.99,
        image: "🪢",
        description: "Eğlenceli ve dayanıklı kedi eğitim aracı",
        rating: 4.8,
        reviews: 95
    },
    {
        id: 3,
        name: "Balık Akvaryumu 50L",
        category: "fish",
        price: 599.99,
        originalPrice: 799.99,
        image: "🐠",
        description: "Modern tasarımlı balık akvaryumu",
        rating: 4.6,
        reviews: 73
    },
    {
        id: 4,
        name: "Kuş Kafesi",
        category: "bird",
        price: 749.99,
        originalPrice: 999.99,
        image: "🦜",
        description: "Ferah ve rahat yaşam alanı",
        rating: 4.7,
        reviews: 52
    },
    {
        id: 5,
        name: "Köpek Tasması",
        category: "dog",
        price: 79.99,
        originalPrice: 99.99,
        image: "🐕",
        description: "Ergonomik ve güvenli tasma",
        rating: 4.4,
        reviews: 214
    },
    {
        id: 6,
        name: "Kedi Oyuncağı Paketi",
        category: "cat",
        price: 149.99,
        originalPrice: 199.99,
        image: "🎾",
        description: "5 farklı oyuncaktan oluşan set",
        rating: 4.9,
        reviews: 187
    },
    {
        id: 7,
        name: "Balık Yemi Premium",
        category: "fish",
        price: 89.99,
        originalPrice: 119.99,
        image: "🍃",
        description: "Beslenme açısından zengin balık yemi",
        rating: 4.3,
        reviews: 64
    },
    {
        id: 8,
        name: "Kuş Yemi Karışımı",
        category: "bird",
        price: 59.99,
        originalPrice: 79.99,
        image: "🌾",
        description: "Doğal ve organik kuş yemi",
        rating: 4.6,
        reviews: 41
    }
];

// Sepet Yönetimi
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Sayfa Yüklendiğinde
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
    
    // Öne Çıkan Ürünler
    const featuredProducts = document.getElementById('featured-products');
    if (featuredProducts) {
        displayProducts(products.slice(0, 4), featuredProducts);
    }

    // Newsletter Formu
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', handleNewsletterSubmit);
    }
});

// Ürünleri Göster
function displayProducts(productsToShow, container) {
    container.innerHTML = '';
    
    productsToShow.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-image">${product.image}</div>
            <div class="product-info">
                <div class="product-category">${getCategoryName(product.category)}</div>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-rating">
                    ⭐ ${product.rating} (${product.reviews} yorum)
                </div>
                <div class="product-price">
                    <div>
                        <span class="price">₺${product.price.toFixed(2)}</span>
                        <span class="original-price">₺${product.originalPrice.toFixed(2)}</span>
                    </div>
                </div>
                <div class="product-buttons">
                    <button class="btn-small btn-add-cart" onclick="addToCart(${product.id})">
                        Sepete Ekle
                    </button>
                    <button class="btn-small btn-detail" onclick="viewProduct(${product.id})">
                        Detay
                    </button>
                </div>
            </div>
        `;
        container.appendChild(productCard);
    });
}

// Kategori Adını Döndür
function getCategoryName(category) {
    const names = {
        'dog': '🐕 Köpek',
        'cat': '🐱 Kedi',
        'fish': '🐠 Balık',
        'bird': '🦜 Kuş'
    };
    return names[category] || category;
}

// Sepete Ürün Ekle
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showNotification(`${product.name} sepete eklendi!`);
}

// Sepet Sayısını Güncelle
function updateCartCount() {
    const cartCount = document.getElementById('cart-count');
    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
    }
}

// Ürün Detayını Göster
function viewProduct(productId) {
    const product = products.find(p => p.id === productId);
    
    // Yerel depolama kullanarak detay sayfasına taşı
    localStorage.setItem('selectedProduct', JSON.stringify(product));
    window.location.href = 'pages/product-detail.html';
}

// Bildirim Göster
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: #2ecc71;
        color: white;
        padding: 15px 25px;
        border-radius: 5px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Animasyon Stilleri
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Newsletter Formu Gönderimi
function handleNewsletterSubmit(e) {
    e.preventDefault();
    const email = e.target.querySelector('input[type="email"]').value;
    
    // E-posta kaydı (gerçek uygulamada backend'e gönderilir)
    console.log('Newsletter abone oldu:', email);
    
    showNotification(`${email} adresiniz listeye eklendi!`);
    e.target.reset();
}

// Ürünleri Dış Aktarma (Diğer Sayfalar İçin)
window.allProducts = products;
