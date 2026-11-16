// ===================================
// 課題：モンスター討伐クリッカーゲーム
// ===================================

// 1. 初期値と定数の準備
const MAX_HP = 100; // 最大HP
const DAMAGE = 25; // 1回の攻撃ダメージ（4回で倒せる）

let currentHp = MAX_HP; // 現在のHP（イベントリスナーの外側で宣言）

const NORMAL_IMG = 'https://picsum.photos/id/1025/400/250'; // 通常時の画像
const DEFEATED_IMG = 'https://picsum.photos/id/1062/400/250'; // 討伐後（倒れた様子）の画像

// 要素の取得
const attackBtn = document.getElementById('attack-btn');
const hpDisplay = document.getElementById('hp-display');
const battleMessage = document.getElementById('battle-message');
const enemyImg = document.getElementById('enemy-img');

// 2. 「こうげき」ボタンをクリックしたとき
attackBtn.addEventListener('click', () => {
    // 現在のHPからダメージ分を減らす
    currentHp = currentHp - DAMAGE;

    // HPが0未満になったら0に戻す（マイナス表示防止）
    if (currentHp < 0) {
        currentHp = 0;
    }

    // 「HP: 75 / 100」のように表示
    hpDisplay.textContent = `HP: ${currentHp} / ${MAX_HP}`;

    // 残りのHPに応じて画面を切り替える
    if (currentHp === 0) {
        // 状態A：討伐完了！
        battleMessage.textContent = 'モンスターをたおした！ゲームクリア！';
        hpDisplay.style.color = '#e74c3c';
        enemyImg.setAttribute('src', DEFEATED_IMG);
        enemyImg.setAttribute('alt', '倒れたモンスター');
        attackBtn.setAttribute('disabled', 'true');
    } else if (currentHp <= 50) {
        // 状態B：相手がピンチ！
        battleMessage.textContent = '相手はふらふらだ！あと少し！';
        hpDisplay.style.color = '#e67e22';
    } else {
        // 状態C：通常時
        battleMessage.textContent = '効果的なダメージを与えた！';
        hpDisplay.style.color = '#333333';
    }
});
