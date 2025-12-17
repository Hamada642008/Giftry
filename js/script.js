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
  let inputs = document.querySelectorAll('input');
  let message = document.querySelector('textarea').value;

  let from = inputs[0].value;
  let to = inputs[1].value;
  let data = inputs[6].value;
  
  localStorage.setItem('from', from);
  localStorage.setItem('to', to);
  localStorage.setItem('message', message);
  localStorage.setItem('date', data);
  
  inputs[7].addEventListener('change', () => {
    const file = inputs[7].files[0];
    const reader = new FileReader();
    reader.onload = () => {
        localStorage.setItem('music', reader.result); // Base64 string
    };
    reader.readAsDataURL(file);
  });


  // هنا، أضف كود عشان تحفظ src للراديو المختار حالياً (لو مش محفوظ بالفعل)
  const selectedRadio = document.querySelector('input[name="gift"]:checked');
  if (selectedRadio) {
      const img = selectedRadio.closest('.card').querySelector('img');
      const src = img.src;
      localStorage.setItem('selectedGiftSrc', src);
      console.log('Saved src in saveGift:', src);
  }
  
  return true; // عشان الفورم يقدر يتبعت
}