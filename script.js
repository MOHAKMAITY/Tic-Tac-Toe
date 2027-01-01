let turn = 0;
function putZero(boxij) {
  document.getElementById(boxij).innerHTML =
    '<img src="zero.png" alt="O" style="filter: invert(100%);">';
}
function putCross(boxij) {
  document.getElementById(boxij).innerHTML = '<img src="cross.png" alt="×">';
}
function anyWins() {
  let b11 = document.getElementById("box11").innerHTML;
  let b12 = document.getElementById("box12").innerHTML;
  let b13 = document.getElementById("box13").innerHTML;
  let b21 = document.getElementById("box21").innerHTML;
  let b22 = document.getElementById("box22").innerHTML;
  let b23 = document.getElementById("box23").innerHTML;
  let b31 = document.getElementById("box31").innerHTML;
  let b32 = document.getElementById("box32").innerHTML;
  let b33 = document.getElementById("box33").innerHTML;
  // rows
  if (b11 != "" && b11 == b12 && b12 == b13) {
    document.getElementById("box11").classList.add("win")
    document.getElementById("box12").classList.add("win")
    document.getElementById("box13").classList.add("win")
    if (b11 == '<img src="cross.png" alt="×">') {
      setTimeout(() => {
        alert("Player X Wins!");
        location.reload();
      }, 2750);
    } else {
      setTimeout(() => {
        alert("Player O Wins!");
        location.reload();
      }, 2750);
    }
  } else if (b21 != "" && b21 == b22 && b22 == b23) {
    document.getElementById("box21").classList.add("win")
    document.getElementById("box22").classList.add("win")
    document.getElementById("box23").classList.add("win")
    if (b21 == '<img src="cross.png" alt="×">') {
      setTimeout(() => {
        alert("Player X Wins!");
        location.reload();
      }, 2750);
    } else {
      setTimeout(() => {
        alert("Player O Wins!");
        location.reload();
      }, 2750);
    }
  } else if (b31 != "" && b31 == b32 && b32 == b33) {
    document.getElementById("box31").classList.add("win")
    document.getElementById("box32").classList.add("win")
    document.getElementById("box33").classList.add("win")
    if (b31 == '<img src="cross.png" alt="×">') {
      setTimeout(() => {
        alert("Player X Wins!");
        location.reload();
      }, 2750);
    } else {
      setTimeout(() => {
        alert("Player O Wins!");
        location.reload();
      }, 2750);
    }
  }

  // columns
  else if (b11 != "" && b11 == b21 && b21 == b31) {
    document.getElementById("box11").classList.add("win")
    document.getElementById("box21").classList.add("win")
    document.getElementById("box31").classList.add("win")
    if (b11 == '<img src="cross.png" alt="×">') {
      setTimeout(() => {
        alert("Player X Wins!");
        location.reload();
      }, 2750);
    } else {
      setTimeout(() => {
        alert("Player O Wins!");
        location.reload();
      }, 2750);
    }
  } else if (b12 != "" && b12 == b22 && b22 == b32) {
    document.getElementById("box12").classList.add("win")
    document.getElementById("box22").classList.add("win")
    document.getElementById("box32").classList.add("win")
    if (b12 == '<img src="cross.png" alt="×">') {
      setTimeout(() => {
        alert("Player X Wins!");
        location.reload();
      }, 2750);
    } else {
      setTimeout(() => {
        alert("Player O Wins!");
        location.reload();
      }, 2750);
    }
  } else if (b13 != "" && b13 == b23 && b23 == b33) {
    document.getElementById("box13").classList.add("win")
    document.getElementById("box23").classList.add("win")
    document.getElementById("box33").classList.add("win")
    if (b13 == '<img src="cross.png" alt="×">') {
      setTimeout(() => {
        alert("Player X Wins!");
        location.reload();
      }, 2750);
    } else {
      setTimeout(() => {
        alert("Player O Wins!");
        location.reload();
      }, 2750);
    }
  }

  //diagonals
  else if (b11 != "" && b11 == b22 && b22 == b33) {
    document.getElementById("box11").classList.add("win")
    document.getElementById("box22").classList.add("win")
    document.getElementById("box33").classList.add("win")
    if (b11 == '<img src="cross.png" alt="×">') {
      setTimeout(() => {
        alert("Player X Wins!");
        location.reload();
      }, 2750);
    } else {
      setTimeout(() => {
        alert("Player O Wins!");
        location.reload();
      }, 2750);
    }
  } else if (b13 != "" && b13 == b22 && b22 == b31) {
    document.getElementById("box13").classList.add("win")
    document.getElementById("box22").classList.add("win")
    document.getElementById("box31").classList.add("win")
    if (b13 == '<img src="cross.png" alt="×">') {
      setTimeout(() => {
        alert("Player X Wins!");
        location.reload();
      }, 2750);
    } else {
      setTimeout(() => {
        alert("Player O Wins!");
        location.reload();
      }, 2750);
    }
  } else {
    if (turn == 9) {
      alert("It's a Draw!");
      location.reload();
    }
  }
}

function play(boxij) {
  if (document.getElementById(boxij).innerHTML == "") {
    turn++;
    if (turn % 2 == 0) {
      putZero(boxij);
    } else {
      putCross(boxij);
    }
  }
  anyWins();
}
