// 拦截图片右键、拖拽
document.addEventListener('dragstart', e => e.target.tagName === 'IMG' && e.preventDefault());
document.addEventListener('contextmenu', e => e.target.tagName === 'IMG' && e.preventDefault());

// 28张素材数据
const sourceData = [
    {id:1,name:"1",img:"xvyu/src/img/1.jpg"},
    {id:2,name:"2",img:"xvyu/src/img/2.jpg"},
    {id:3,name:"3",img:"xvyu/src/img/3.jpg"},
    {id:4,name:"4",img:"xvyu/src/img/4.jpg"},
    {id:5,name:"5",img:"xvyu/src/img/5.jpg"},
    {id:6,name:"6",img:"xvyu/src/img/6.jpg"},
    {id:7,name:"7",img:"xvyu/src/img/7.jpg"},
    {id:8,name:"8",img:"xvyu/src/img/8.jpg"},
    {id:9,name:"9",img:"xvyu/src/img/9.jpg"},
    {id:10,name:"10",img:"xvyu/src/img/10.jpg"},
    {id:11,name:"11",img:"xvyu/src/img/11.jpg"},
    {id:12,name:"12",img:"xvyu/src/img/12.jpg"},
    {id:13,name:"13",img:"xvyu/src/img/13.jpg"},
    {id:14,name:"14",img:"xvyu/src/img/14.jpg"},
    {id:15,name:"15",img:"xvyu/src/img/15.jpg"},
    {id:16,name:"16",img:"xvyu/src/img/16.jpg"},
    {id:17,name:"17",img:"xvyu/src/img/17.jpg"},
    {id:18,name:"18",img:"xvyu/src/img/18.jpg"},
    {id:19,name:"19",img:"xvyu/src/img/19.jpg"},
    {id:20,name:"20",img:"xvyu/src/img/20.jpg"},
    {id:21,name:"21",img:"xvyu/src/img/21.jpg"},
    {id:22,name:"22",img:"xvyu/src/img/22.jpg"},
    {id:23,name:"23",img:"xvyu/src/img/23.jpg"},
    {id:24,name:"24",img:"xvyu/src/img/24.jpg"},
    {id:25,name:"25",img:"xvyu/src/img/25.jpg"},
    {id:26,name:"26",img:"xvyu/src/img/26.jpg"},
    {id:27,name:"27",img:"xvyu/src/img/27.jpg"},
    {id:28,name:"28",img:"xvyu/src/img/28.jpg"},
];
let state = { filterList: [...sourceData] };

// DOM元素
const gridBox = document.getElementById('gridBox');
const searchInput = document.getElementById('searchInput');

// ========== 漫画阅读器（ComicReadScript）==========
// CDN 加载失败时降级为直接在新标签页打开图片，保证网站基本可用
const initComicReader = window.ComicReadScript?.initComicReader;
const defaultConfig = window.ComicReadScript?.defaultConfig;
// 使用 defaultConfig() 让阅读配置与快捷键通过 localStorage 持久化
const ComicReader = initComicReader ? initComicReader(defaultConfig ? defaultConfig() : undefined) : null;

// 打开阅读器：传入当前（过滤后的）完整图片列表，并从被点击的那张开始阅读
function openReader(list, index) {
    const imgs = list.map(item => item.img);
    if (ComicReader) {
        ComicReader.open(imgs, '徐语');
        // 默认单页模式下，页码与图片序号一致；下一帧等待图片列表初始化后跳转
        requestAnimationFrame(() => ComicReader.goto(index));
    } else {
        window.open(imgs[index], '_blank');
    }
}

// 渲染缩略图（A5固定比例容器）
function renderList() {
    gridBox.innerHTML = '';
    state.filterList.forEach((item, index) => {
        const card = document.createElement('mdui-card');
        card.className = 'thumb-card';
        card.innerHTML = `
      <div class="thumb-box">
        <img class="thumb-img" src="${item.img}" alt="${item.name}">
      </div>
      <div style="padding:12px">
        <div class="mdui-typescale-label-large">${item.name}</div>
    `;
        card.addEventListener('click', () => openReader(state.filterList, index));
        gridBox.appendChild(card);
    });
}

// 搜索过滤
function handleSearch() {
    const kw = searchInput.value.trim().toLowerCase();
    if (!kw) {
        state.filterList = [...sourceData];
    } else {
        state.filterList = sourceData.filter(item => item.name.toLowerCase().includes(kw));
    }
    renderList();
}
searchInput.addEventListener('input', handleSearch);

renderList();
