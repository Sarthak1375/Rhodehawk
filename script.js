document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault(); // prevent normal form submission

  const name = this.name.value;
  const email = this.email.value;
  const message = this.message.value;

  // encode URI components for special characters
  const mailto = `mailto:rhodehawkcommunity@gmail.com?subject=${encodeURIComponent("Golden Aid Inquiry")}&body=${encodeURIComponent("Name: " + name + "\nEmail: " + email + "\n\n" + message)}`;

  window.location.href = mailto; // opens default mail client
});
