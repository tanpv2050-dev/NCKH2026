const API='https://script.google.com/macros/s/AKfycbxch7CpSuV5mK8M6rUQVczte213wI8Z2vW7Z0IcxI2ahmNfoT4F7Idovt7yldUKuaFo/exec';
const GL={A:'Gợi ý từng bước',B:'Giải thích lỗi',C:'Đáp án đầy đủ'};
const me=()=>JSON.parse(localStorage.getItem('u')||'null');
const need=()=>{const u=me();if(!u)location.href='login.html';return u};
async function api(o){const r=await fetch(API,{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify(o)});return r.json()}
const EX=[
{id:'ex1',t:'Nhập – Xuất',q:'Nhập tên và tuổi (2 dòng). In: Xin chao <ten>, nam sau ban <tuoi+1> tuoi',tip:'input() trả về chuỗi; dùng int() để đổi sang số; print() để in.',tests:[{i:'An\n15',o:'Xin chao An, nam sau ban 16 tuoi'},{i:'Binh\n20',o:'Xin chao Binh, nam sau ban 21 tuoi'}]},
{id:'ex2',t:'Cấu trúc If',q:'Nhập số nguyên n. In "chan" nếu n chẵn, ngược lại in "le".',tip:'n % 2 cho số dư; if / else.',tests:[{i:'4',o:'chan'},{i:'7',o:'le'},{i:'0',o:'chan'}]},
{id:'ex3',t:'Vòng lặp For',q:'Nhập n. In tổng 1 + 2 + ... + n.',tip:'for i in range(1, n + 1): ...',tests:[{i:'5',o:'15'},{i:'1',o:'1'},{i:'10',o:'55'}]},
{id:'ex4',t:'Vòng lặp While',q:'Nhập số nguyên n > 0. In số chữ số của n.',tip:'Chia n cho 10 (n //= 10) và đếm đến khi n bằng 0.',tests:[{i:'123',o:'3'},{i:'7',o:'1'},{i:'1000',o:'4'}]},
{id:'ex5',t:'Hàm',q:'Viết hàm gt(n) tính n!. Nhập n, in gt(n).',tip:'def gt(n): ... return ...',tests:[{i:'5',o:'120'},{i:'0',o:'1'},{i:'3',o:'6'}]}];
const QZ={
pre:{n:'Kiểm tra trước học',q:[['x = 3\nx = x + 2\nprint(x)',['3','5','x+2','Lỗi'],1],['for i in range(3):\n    print(i, end="")',['012','123','0123','321'],0],['n = 5\nif n % 2 == 0: print("a")\nelse: print("b")',['a','b','Lỗi','Không in'],1]]},
post:{n:'Kiểm tra sau học',q:[['s = 0\nfor i in range(1, 4):\n    s += i\nprint(s)',['6','10','3','4'],0],['i = 0\nwhile i < 3:\n    i += 1\nprint(i)',['2','3','0','Lặp vô hạn'],1],['def f(a): return a * 2\nprint(f(f(2)))',['4','8','2','Lỗi'],1]]},
late:{n:'Kiểm tra trễ (sau 2–4 tuần)',q:[['print(7 // 2, 7 % 2)',['3 1','3.5 1','3 0','4 1'],0],['for i in range(2, 8, 2):\n    print(i, end=" ")',['2 4 6 ','2 4 6 8 ','2 3 4 ','4 6 8 '],0],['n = 12; c = 0\nwhile n > 0:\n    n //= 10; c += 1\nprint(c)',['1','2','12','0'],1]]}};
document.addEventListener('DOMContentLoaded',()=>{const u=me(),h=document.getElementById('h');if(h)h.innerHTML='<b>🐍 Học Python cùng AI</b><span>'+(u?u.id+' · '+u.cls+' · <a href="#" onclick="localStorage.clear();location.href=\'login.html\'">Thoát</a>':'')+'</span>'});
