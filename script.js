document.querySelector("form").addEventListener("submit", function (e) {
  e.preventDefault();
  var form = e.target;
  var msg = form.querySelector(".msg");
  var inputs = form.querySelectorAll("input");
  var empty = Array.prototype.some.call(inputs, function (i) { return !i.value.trim(); });
  var email = form.querySelector('input[type="email"]');
  msg.classList.add("error");
  if (empty) { msg.textContent = "Fill in all fields to continue."; return; }
  if (!/^\S+@\S+\.\S+$/.test(email.value)) { msg.textContent = "Enter a valid email address."; return; }
  msg.classList.remove("error");
  msg.textContent = "Looks good. Connect this form to your backend.";
});
