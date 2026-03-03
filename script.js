function confirmPayment() {
  alert("ধন্যবাদ! অনুগ্রহ করে আয়োজকের সাথে যোগাযোগ করে চাঁদা প্রদান করুন। 🌙");
}

/* Autoplay Fix */
window.addEventListener("load", function () {
  const music = document.getElementById("bgMusic");

  music.play().catch(() => {
    // যদি browser autoplay block করে
    document.body.addEventListener("click", function () {
      music.play();
    }, { once: true });
  });
});