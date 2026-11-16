const btn = document.getElementById('btn');
const mainTitle = document.querySelector('#main-title');

btn.addEventListener('click', () => {
    mainTitle.style.color = '#ff0000';

    // 3. クラス操作：クリックするたびに is-active を付け外し
    btn.classList.toggle('is-active');

    if (btn.classList.contains('is-active')) {
        btn.textContent = 'ボタンはアクティブ状態です';
    } else {
        btn.textContent = 'ボタンは通常状態です';
    }
});

// スクロールしたとき
window.addEventListener('scroll', () => {
    console.log('現在のスクロール量:' + window.scrollY);

    btn.style.transform = `rotate(${window.scrollY}deg)`;

    document.body.style.backgroundImage =
        `linear-gradient(${window.scrollY}deg, #ff9a9e, #fad0c4)`;
});

// ページを読み込んだとき
window.addEventListener('load', () => {
    // 2-4 練習：読み込んだ瞬間にもスクロール位置に合わせて回転
    btn.style.transform = `rotate(${window.scrollY}deg)`;

    document.body.style.backgroundImage =
        `linear-gradient(${window.scrollY}deg, #ff9a9e, #fad0c4)`;
});

const windowWidth = document.getElementById('window-width');
const windowHeight = document.getElementById('window-height');


windowWidth.textContent = window.innerWidth;
windowHeight.textContent = window.innerHeight;
mainTitle.style.fontSize = `${window.innerWidth / 20}px`;


window.addEventListener('resize', () => {
    console.log(`現在のブラウザ幅:${window.innerWidth}px`);

    windowWidth.textContent = window.innerWidth;
    windowHeight.textContent = window.innerHeight;

    mainTitle.style.fontSize = `${window.innerWidth / 20}px`;
});
