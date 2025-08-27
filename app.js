let listfriend = [];
let winFriend;
function addFriend() {
  let friend = document.getElementById("amigo").value;
  addList("#result", "");

  if (!friend.length) {
    alert("Ingrese el nombre de un amigo");
  } else {
    listfriend.push(friend);
    console.log(listfriend);
    addList("#listFriends", listfriend.join("\n "));
  }
}

function drawFriend() {
  if (listfriend.length === 0) {
    alert("No hay amigos para seleccionar");
    addList("#result", "");
    return;
  }
  let randomWin = Math.floor(Math.random() * listfriend.length);
  winFriend = listfriend[randomWin];
  console.log(winFriend);
  listfriend.length = 0;
  addList("#listFriends", "");
  addList("#result", winFriend);
}

function addList(element, text) {
  let title = (document.querySelector(element).innerText = text);
  return title;
}
