/* Cờ Gánh — luật chơi + máy, dùng chung cho mọi bản giao diện (2D, bàn nghiêng, 3D).
   Script thường (không phải module) để mở file:// vẫn chạy; mọi hàm là biến toàn cục.
   Quy ước: board là mảng 25 ô, 0 = trống, 1 = mặt ngửa, 2 = mặt sấp; ô i = hàng*5 + cột,
   hàng 0 ở trên (hàng "5" khi gọi tên), cột 0 = "A". */
var N = 5;
function idx(r,c){ return r * N + c; }
function rc(i){ return [Math.floor(i / N), i % N]; }
var DIRS = [[0,1],[1,0],[1,1],[1,-1]];
var NEI = [];
(function(){
  for(var i = 0; i < 25; i++){
    var p = rc(i), list = [];
    DIRS.forEach(function(d){
      var a = [p[0] + d[0], p[1] + d[1]], b = [p[0] - d[0], p[1] - d[1]];
      [a,b].forEach(function(q){
        if(q[0] >= 0 && q[0] < N && q[1] >= 0 && q[1] < N){
          var diag = d[0] !== 0 && d[1] !== 0;
          if(!diag || ((p[0] + p[1]) % 2 === 0)) list.push(idx(q[0], q[1]));
        }
      });
    });
    NEI.push(list);
  }
})();
function startBoard(){
  var b = new Array(25).fill(0);
  /* Thế cờ chuẩn:  S S S S S / S . . . S / S . . . N / N . . . N / N N N N N */
  [0,1,2,3,4, 5,9, 10].forEach(function(i){ b[i] = 2; });        /* mặt sấp */
  [14, 15,19, 20,21,22,23,24].forEach(function(i){ b[i] = 1; }); /* mặt ngửa */
  return b;
}
function legalMoves(board, side){
  var out = [];
  for(var i = 0; i < 25; i++){
    if(board[i] !== side) continue;
    NEI[i].forEach(function(j){ if(board[j] === 0) out.push([i, j]); });
  }
  return out;
}
function applyMove(board, from, to){
  var side = board[from], opp = side === 1 ? 2 : 1, flips = [];
  board[to] = side; board[from] = 0;
  var p = rc(to);
  /* Gánh: quân mình chen giữa 2 quân đối phương thẳng hàng */
  DIRS.forEach(function(d){
    var diag = d[0] !== 0 && d[1] !== 0;
    if(diag && ((p[0] + p[1]) % 2 !== 0)) return;
    var a = [p[0] + d[0], p[1] + d[1]], b = [p[0] - d[0], p[1] - d[1]];
    if(a[0] < 0 || a[0] >= N || a[1] < 0 || a[1] >= N || b[0] < 0 || b[0] >= N || b[1] < 0 || b[1] >= N) return;
    var ia = idx(a[0], a[1]), ib = idx(b[0], b[1]);
    if(board[ia] === opp && board[ib] === opp){ board[ia] = side; board[ib] = side; flips.push(ia, ib); }
  });
  /* Chẹt: xét từng nhóm quân đối phương liền nhau (theo đường kẻ);
     cả nhóm không còn điểm trống kề bên nào thì mới lật cả nhóm.
     Một quân bị kẹt nhưng nằm trong nhóm còn đường đi thì không bị lật. */
  var seen = new Array(25).fill(false);
  for(var i = 0; i < 25; i++){
    if(board[i] !== opp || seen[i]) continue;
    var group = [], stack = [i], free = false;
    seen[i] = true;
    while(stack.length){
      var k = stack.pop(); group.push(k);
      NEI[k].forEach(function(j){
        if(board[j] === 0) free = true;
        else if(board[j] === opp && !seen[j]){ seen[j] = true; stack.push(j); }
      });
    }
    if(!free) group.forEach(function(k){ board[k] = side; flips.push(k); });
  }
  return flips;
}
function countSide(board, side){ return board.filter(function(x){ return x === side; }).length; }
function pointName(i){
  var p = rc(i);
  return "ABCDE"[p[1]] + (N - p[0]);
}

/* Máy chọn nước cho `side`.
   easy: ngẫu nhiên. mid: 35% ngẫu nhiên, còn lại chọn nước lật được nhiều quân nhất.
   hard: lật được nhiều quân, trừ đi số quân đối phương lật lại được ở nước đáp trả tốt nhất. */
function chooseBotMove(board, side, level){
  var opp = side === 1 ? 2 : 1;
  var moves = legalMoves(board, side);
  if(!moves.length) return null;
  if(level === "easy" || (level === "mid" && Math.random() < 0.35)){
    return moves[Math.floor(Math.random() * moves.length)];
  }
  var scored = moves.map(function(m){
    var copy = board.slice();
    return { m:m, f:applyMove(copy, m[0], m[1]).length, after:copy };
  });
  if(level === "mid"){
    scored.sort(function(x, y){ return y.f - x.f; });
    return scored[0].m;
  }
  var best = -1e9, pick = null;
  scored.forEach(function(s){
    var worst = 0;
    legalMoves(s.after, opp).forEach(function(r){
      var f = applyMove(s.after.slice(), r[0], r[1]).length;
      if(f > worst) worst = f;
    });
    var score = s.f * 10 - worst * 6 + Math.random();
    if(score > best){ best = score; pick = s.m; }
  });
  return pick;
}
