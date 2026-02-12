window.addEventListener("scroll", () => {
    const elements = document.querySelectorAll(".reveal");
  
    elements.forEach(el => {
      const position = el.getBoundingClientRect().top;
      const screenHeight = window.innerHeight;
  
      if (position < screenHeight - 150) {
        el.classList.add("active");
      } else {
        el.classList.remove("active");
      }
    });
  });
  
  function openModal(src) {
    document.getElementById("modal").style.display = "flex";
    document.getElementById("modal-img").src = src;
  }
  
  function closeModal() {
    document.getElementById("modal").style.display = "none";
  }

  const projectImages = [
    [
      "./images/axb1.jpg",
      "./images/axb2.jpg",
      "./images/axb3.jpg"
    ],
    [
      "./images/axb4.jpg",
      "./images/axb5.jpg",
      "./images/axb6.jpg"
    ],
    [
      "./images/axb7.jpg",
      "./images/axb8.jpg"
    ]
  ];
  
  let currentProject = 0;
  let currentIndex = 0;
  
  function openProject(index) {
    currentProject = index;
    currentIndex = 0;
    showImage();
  }
  
  function showImage() {
    const modal = document.getElementById("modal");
    const modalImg = document.getElementById("modal-img");
    modal.style.display = "flex";
    modalImg.src = projectImages[currentProject][currentIndex];
  }
  
  document.getElementById("modal").addEventListener("click", () => {
    currentIndex++;
    if (currentIndex >= projectImages[currentProject].length) {
      document.getElementById("modal").style.display = "none";
    } else {
      showImage();
    }
  });
  const projectCards = document.querySelectorAll(".project-card");

projectCards.forEach(card => {
  const main = card.querySelector(".project-main");

  main.addEventListener("click", () => {

    if (card.classList.contains("active")) {
      card.classList.remove("active");
    } else {
      projectCards.forEach(c => c.classList.remove("active"));
      card.classList.add("active");
    }

  });
});
