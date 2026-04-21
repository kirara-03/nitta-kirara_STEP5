//設問１
//入力と表示
button.addEventListener("click", () => {
    const value = input.value;

    if (value === "") {
        alert("入力値が空です。");
        return;
    }

    // 表示
    output.textContent = value;

    // ハイライト
    output.classList.toggle("highlight");

    // テーブル追加（必要ならここに書く）
});

//設問２
//背景色の変更
const colorBtn = document.getElementById("colorBtn");

// 色のリスト
const colors = ["lightblue", "lightgreen", "lightcoral"];

// 今どこかを覚える
let index = 0;

colorBtn.addEventListener("click", () => {
    // 背景色変更
    document.body.style.backgroundColor = colors[index];

    // 次の色へ（ループ）
    index++;

    if (index >= colors.length) {
        index = 0;
    }
});

//設問３
//ハイライトの切り替え
button.addEventListener("click", () => {
    const value = input.value;

    if (value === "") {
        alert("入力値が空です。");
    } else {
        output.textContent = value;

        // ★これ追加
        output.classList.toggle("highlight");
    }
});

//設問４
//テーブルの追加
const tableBody = document.getElementById("tableBody");
let count = 0;

button.addEventListener("click", () => {
    const value = input.value;

    if (value === "") {
        alert("入力値が空です。");
        return;
    }

    // ===== 行を作る =====
    const tr = document.createElement("tr");

    // テキスト用
    const tdText = document.createElement("td");
    tdText.textContent = value;
    // 削除ボタン用
    const tdBtn = document.createElement("td");
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "削除";

    // 削除処理（※設問5の先取り）
    deleteBtn.addEventListener("click", () => {
        tr.remove();
        count--;

        if (count < 3) {
            button.style.display = "inline-block";
        }
    });

    tdBtn.appendChild(deleteBtn);

    // 行に追加
    tr.appendChild(tdText);
    tr.appendChild(tdBtn);

    // テーブルに追加（下に追加）
    tableBody.appendChild(tr);

    // カウント増加
    count++;

    // 3回以上で非表示
    if (count >= 3) {
        button.style.display = "none";
    }
});

//設問５
//削除機能
const tr = document.createElement("tr");

const deleteBtn = document.createElement("button");
deleteBtn.textContent = "削除";

deleteBtn.addEventListener("click", () => {
    tr.remove();
    count--;

    if (count < 3) {
        button.style.display = "inline-block";
    }
});

//設問６
//テストデータ期限
// 行追加後
tableBody.appendChild(tr);

// 最大3件制御
if (tableBody.children.length > 3) {
    tableBody.removeChild(tableBody.firstElementChild);
}

//設問７
//ループ表示
for (let i = 1; i <= 5; i++) {
    console.log(i);
}
