// console.log('success!');

// const maintitle = document.getElementById('main-title');
// console.log(maintitle);

// const title = document.querySelector('#main-title');
// console.dir(title);

// console.log(document.body);
// console.log(document.documentElement);

// const mainTitle = document.getElementById('main-title');
// const introText = document.getElementById('intro');
// const changeBtn = document.querySelector('#change-btn');

// // ログ出力
// console.log(mainTitle);
// console.log(introText);
// console.dir(changeBtn);

// const maintitle = document.getElementById('main-title');
// console.log(maintitle.textContent);
// const day = 12;
// const week = '月曜日';

// maintitle.textContent = `今日は${day}日の${week}です。`;
// const introText = document.querySelector('#intro');
// console.log(introText.innerHTML);

// introText.innerHTML = 'ようこそ！<strong>JA</strong>の正解へ！ ';

// console.log(document.body.textContent);

// console.log(document.body.innerHTML);

// introText.textContent = 'ようこそ！<strong>JA</strong>の正解へ！ ';
// const maintitle = document.getElementById('main-title');
// maintitle.textContent = '鈴木';
// const introText = document.getElementById('intro');
// introText.innerHTML = '途中で<br>改行がある文章です。';

// const changeBtn = document.getElementById('change-btn');
// changeBtn.innerHTML = '<strong>内容を変更する</strong>';

// maintitle.style.color = '#ff3366';
// maintitle.style.backgroundColor = '#333333';

// let newSize = 50;
// maintitle.style.fontSize = '${newSize}px';



// changeBtn.addEventListener('click', () => {
//     introText.style.color = '#ff5fff';
//     introText.style.letterSpacing = '30px';
//     introText.style.padding = '4px';
// });
const themeTitle = document.getElementById('theme-title');
const btnLight = document.getElementById('btn-light');
const btnDark = document.getElementById('btn-dark');
const btnRetro = document.getElementById('btn-cinema');

console.log(themeTitle);
console.log(btnLight, btnDark, btnRetro);

btnLight.addEventListener('click', () => {
    themeTitle.textContent = '今のテーマ：☀️ ライトモード';
    document.body.style.backgroundColor = '#f0f4f8';
    document.body.style.color = '#333333';
});
btnDark.addEventListener('click', () => {
    themeTitle.textContent = '今のテーマ：🌙 ダークモード';
    document.body.style.backgroundColor = '#1a1a2e';
    document.body.style.color = '#e0e0e0';
});

btnRetro.addEventListener('click', () => {
    themeTitle.textContent = '今のテーマ：🎬 シネマモード';
    document.body.style.backgroundColor = '#0b0b0b';
    document.body.style.color = '#c9a24a';
});
