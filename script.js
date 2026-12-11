function checkPassword(code) {
  var typed = document.getElementById("pw").value;
  if (typed === code) {
    document.getElementById("granted").style.display = "block";
    document.getElementById("denied").style.display = "none";
  } else {
    document.getElementById("denied").style.display = "block";
    document.getElementById("granted").style.display = "none";
  }
}

function checkAccusation(killer, motive, method) {
  var chosen = document.querySelector('input[name="suspect"]:checked');

  document.getElementById("pick").style.display = "none";
  document.getElementById("result").style.display = "none";
  document.getElementById("win").style.display = "none";
  document.getElementById("lose").style.display = "none";
  document.getElementById("review").style.display = "none";

  if (!chosen) {
    document.getElementById("pick").style.display = "block";
    return;
  }

  var score = 0;
  if (chosen.value === killer) { score = score + 60; }
  if (document.getElementById("motive").value === motive) { score = score + 20; }
  if (document.getElementById("method").value === method) { score = score + 20; }
  document.getElementById("score").innerHTML = score;

  document.getElementById("result").style.display = "block";
  if (chosen.value === killer) {
    document.getElementById("win").style.display = "block";
  } else {
    document.getElementById("lose").style.display = "block";
    document.getElementById("review").style.display = "block";
  }
}