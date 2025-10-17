document.write(`
    <h1>Hello world</h1>
    <p>Fun</p>
    <ul>
        <li>item1</li>
        <li>item2</li>
    </ul>
`);

window.alert("嗨嗨，歡迎您的到來!")
let isSure = window.confirm("你確定要刪除嗎?");
document.write(isSure); //true或false

setTimeout(() => {
    alert("3 秒後出現這段話! ");
}, 3000);

//透過ID取得某個元素
document.getElementById("myTitle");

document.write("原本的標題:"+document.title);//印出原本的標題
document.title = "更改title";//修改網頁標題

document.write(`
        <p id="myText"> 哈囉，我是原始文字 </p>
    `)
setTimeout(() => {
    let el = document.getElementById("myText");
    el.innerText = " 已被 JavaScript 修改～ ";
}, 3000);

document.write(`
    <p class="intro"> 第一段 </p>
    <p class="intro"> 第二段 </p>
    `)
let p = document.querySelector(".intro");
p.style.color = "red"; // 只有第一段變紅色

document.write(`
    <p class="intro"> 第一段 </p>
    <p class="intro"> 第二段 </p>
`)
let allP = document.querySelectorAll(".intro"); // 選擇所有的 .intro
allP.forEach(p => {
    p.style.fontWeight = "bold"; // 選擇所有 .intro 的元素都將文字加粗
});

let newDiv = document.createElement("div"); // 使用 createElement 來建立元素
newDiv.innerText = "Block";
newDiv.style.backgroundColor = "red";
newDiv.style.width = "100px";
newDiv.style.height = "100px";
document.body.appendChild(newDiv); // 將 newDiv 裡面的內容用到 HTML 裡面