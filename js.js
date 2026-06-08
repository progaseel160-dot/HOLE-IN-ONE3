// عرض رسالة ترحيب عند فتح الصفحة
window.onload = function() {
    alert("مرحبًا بك في موقع HOLE IN ONE! استمتع بالتصفح.");
    addHoverEffects();
};

// إضافة تأثيرات على المنتجات عند التمرير
function addHoverEffects() {
    const products = document.querySelectorAll('.product');
    products.forEach(product => {
        product.addEventListener('mouseenter', function() {
            product.style.transform = 'scale(1.05)';
            product.style.transition = 'transform 0.3s';
        });
        product.addEventListener('mouseleave', function() {
            product.style.transform = 'scale(1)';
        });
    });
}

function handleSearch(event) {
    event.preventDefault(); // منع إعادة تحميل الصفحة
    const query = document.getElementById('searchQuery').value.toLowerCase();
    const resultsContainer = document.getElementById('searchResults');
    resultsContainer.innerHTML = ''; // مسح النتائج السابقة

    const products = Array.from(document.querySelectorAll('.product, .article'));
    const results = products.filter(item => item.dataset.name.toLowerCase().includes(query));

    if (results.length > 0) {
        results.forEach(item => {
            resultsContainer.innerHTML += `<div>${item.dataset.name}</div>`;
        });
    } else {
        resultsContainer.innerHTML = '<div>لا يتم توفر بحثك.</div>';
    }
}

