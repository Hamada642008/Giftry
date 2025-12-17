let message = document.getElementById('message_type');
let messageInput = document.querySelector('textarea');

let params = new URLSearchParams(window.location.search);
let giftType = params.get('gift');
let title = document.querySelectorAll('.text-title');

if (giftType == 'love') {
    title[0].innerText = "Love Gifts";
    title[1].innerText = "Love";
}
else if (giftType == 'toleration') {
    title[0].innerText = "Toleration Gifts";
    title[1].innerText = "Toleration";
}
else if (giftType == 'birthday') {
    title[0].innerText = "Birthday Gifts";
    title[1].innerText = "Birthday";
}
else if (giftType == 'celebration') {
    title[0].innerText = "Celebration Gifts";
    title[1].innerText = "Celebration";
}

const swiper = new Swiper('.swiper', {
  direction: 'horizontal',
  loop: true,
  pagination: {
    el: '.swiper-pagination',
  },
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  scrollbar: {
    el: '.swiper-scrollbar',
  },
});

function generateMessage() {
    if (message.value == 'romantic') {
      messageInput.value = "You are the beginning and the end of my life."
    }
    else if (message.value == 'friendship') {
      messageInput.value = "My pal, my real friend!"
    }
    else if (message.value == 'family') {
      messageInput.value = "Mom and Dad, you are my eyes and all my love"
    }
    else {
      messageInput.value = "Thank you for "
    }
}

// الـ event listener ده لازم يكون هنا (في الـ script العام) عشان يشتغل لما يحمل الصفحة
const radios = document.querySelectorAll('input[name="gift"]');
radios.forEach(radio => {
    radio.addEventListener('change', function() {
        if (this.checked) {
            const img = this.closest('.card').querySelector('img');
            const src = img.src;
            localStorage.setItem('selectedGiftSrc', src);
            console.log('Saved src:', src);
        }
    });
});

function saveGift() {
  // حفظ الموسيقى زي الصورة
const musicInput = document.getElementById('musicFile');

musicInput.addEventListener('change', () => {
    const file = musicInput.files[0]; // الملف الفعلي
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
        // تخزين الموسيقى في localStorage
        localStorage.setItem('music', reader.result);
        console.log('Music saved in localStorage:', file.name);
    };
    reader.readAsDataURL(file); // يحول الملف لBase64
});

// حفظ صورة الهديه المختارة
const radios = document.querySelectorAll('input[name="gift"]');
radios.forEach(radio => {
    radio.addEventListener('change', function() {
        if (this.checked) {
            const img = this.closest('.card').querySelector('img');
            const src = img.src;
            localStorage.setItem('selectedGiftSrc', src);
            console.log('Saved src:', src);
        }
    });
});

// حفظ باقي البيانات عند الضغط على الزر
function saveGift() {
    const inputs = document.querySelectorAll('input');
    const message = document.querySelector('textarea').value;

    const from = inputs[0].value;
    const to = inputs[1].value;
    const date = inputs[6].value;

    localStorage.setItem('from', from);
    localStorage.setItem('to', to);
    localStorage.setItem('message', message);
    localStorage.setItem('date', date);

    // الصورة مختارة
    const selectedRadio = document.querySelector('input[name="gift"]:checked');
    if (selectedRadio) {
        const img = selectedRadio.closest('.card').querySelector('img');
        const src = img.src;
        localStorage.setItem('selectedGiftSrc', src);
        console.log('Saved src in saveGift:', src);
    }

    // الموسيقى مختارة

}
  saveGift();
  
  return true; // عشان الفورم يقدر يتبعت
}