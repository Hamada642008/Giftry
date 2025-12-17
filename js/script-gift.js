// دالة مساعدة عشان تضع القيمة لو العنصر موجود
function setTextIfExists(selector, value) {
    const element = document.querySelector(selector);
    if (element) {
        element.textContent = value;
    } else {
        console.warn(`Element with selector '${selector}' not found.`);
    }
}

function setSrcIfExists(selector, value) {
    const element = document.querySelector(selector);
    if (element) {
        element.src = value;
    } else {
        console.warn(`Element with selector '${selector}' not found.`);
    }
}

// استرجاع القيم من localStorage ووضعها في العناصر
setTextIfExists('h4 .data', localStorage.getItem('from') || '');  // From: الـ span الأول مع class "data"
setSrcIfExists('img.data', localStorage.getItem('selectedGiftSrc') || '');  // الصورة
setTextIfExists('.gift-content .data', localStorage.getItem('to') || '');  // To: الـ span داخل h4 في gift-content
setTextIfExists('p.data', localStorage.getItem('message') || '');  // الرسالة
setSrcIfExists('.gift-content audio', localStorage.getItem('music') || '');  // الموسيقى

// (اختياري) طباعة في console عشان تتأكد
console.log('Retrieved from localStorage:', {
    from: localStorage.getItem('from'),
    to: localStorage.getItem('to'),
    message: localStorage.getItem('message'),
    date: localStorage.getItem('date'),  // لو عايز تستخدمها في مكان تاني
    music: localStorage.getItem('music'),
    selectedGiftSrc: localStorage.getItem('selectedGiftSrc')
});