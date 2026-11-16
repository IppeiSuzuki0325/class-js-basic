const score = 50;
if (score >= 80) {
    console.log('合格！');
} else if (score >= 50) {
    console.log('もう少し');
} else {
    console.log('不合格！');
}


const age = 22;
const hasLicense = true;

if (age >= 18 && hasLicense === true) {
    console.log('運転できます');
} else {
    console.log('運転できない');
}


const btn = document.getElementById('btn');
const message = document.getElementById('message');

const countText = document.getElementById('count');
let count = 0;
btn.addEventListener('click', () => {
    count = count + 1;
    countText.textContent = count;
    if (count >= 30) {
        message.textContent = '30回達成！ゲームクリアです！';
        message.style.color = '#e74c3c';
    } else if (count % 10 === 0) {
        message.textContent = `${count}回達成！あと少し！`;
        message.style.color = '#0066cc';
    } else {
        message.textContent = 'ボタンをクリックしてカウントを増やそう！';
        message.style.color = '#333333';
    }
});


const pageTop = document.getElementById('page-top');

window.addEventListener('scroll', () => {
    if (window.scrollY >= 300) {
        pageTop.classList.add('is-active');
    } else {
        pageTop.classList.remove('is-active');
    }
});
