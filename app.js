/* =========================
   GOOGLE APPS SCRIPT PART
   ========================= */

function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSheet();
  var data = e.parameter;

  sheet.appendRow([
    data.name,
    data.rating,
    data.comment,
    new Date()
  ]);

  return ContentService.createTextOutput("Success");
}

function doGet(e) {
  if (e.parameter.read == "true") {
    var sheet = SpreadsheetApp.getActiveSheet();
    var rows = sheet.getDataRange().getValues();
    rows.shift();

    var json = rows.map(r => ({
      name: r[0],
      rating: r[1],
      comment: r[2],
      timestamp: r[3]
    }));

    return ContentService.createTextOutput(JSON.stringify(json))
      .setMimeType(ContentService.MimeType.JSON);
  }
}


/* =========================
   GALLERY SLIDER PART
   ========================= */

let currentIndex = 0;
let currentImages = [];

function openGallery(type) {

  // ===== PATTACHITRA =====
  if(type === "pots"){
    currentImages = [
      "assets/pp1.jpg",
      "assets/pp2.jpg",
      "assets/pp3.jpg",
      "assets/pp4.jpg",
      "assets/pp5.jpg",
      "assets/pp6.jpg",
      "assets/pp7.jpg",
      "assets/pp8.jpg",
      "assets/pp9.jpg",
      "assets/pp10.jpg",
      "assets/pp11.jpg",
      "assets/pp12.jpg",
      "assets/pp13.jpg",
      "assets/pp14.jpg",
      "assets/pp15.jpg",
      "assets/pp16.jpg",
      "assets/pp17.jpg",
      "assets/pp18.jpg",
      "assets/pp19.jpg",
      "assets/pp20.jpg",
      "assets/pp21.jpg",
      "assets/pp22.jpg",
      "assets/pp23.jpg",
      "assets/pp24.jpg",
      "assets/pp25.jpg",
      "assets/pp26.jpg",
      "assets/pp27.jpg",
      "assets/pp28.jpg",
      "assets/pp29.jpg",
      "assets/pp30.jpg",
      "assets/pp31.jpg",
      "assets/pp32.jpg",
      "assets/pp33.jpg",
      "assets/pp34.jpg",
      "assets/pp35.jpg",
      "assets/pp36.jpg",
      "assets/pp37.jpg",
      "assets/pp38.jpg",
    ];
  }

  else if(type === "coconut"){
    currentImages = [
      "assets/pc1.jpg",
      "assets/pc2.jpg",
      "assets/pc3.jpg",
      "assets/pc5.jpg",
    ];
  }

  else if(type === "decor"){
    currentImages = [
      "assets/pa2.jpg",
      "assets/pa3.jpg",
      "assets/pa4.jpg",
      "assets/pa5.jpg",
      "assets/pa6.jpg",
      "assets/pa7.jpg",
      "assets/pa8.jpg",
      "assets/pa9.jpg",
      "assets/pa10.jpg",
      "assets/pa11.jpg",
      "assets/pa12.jpg",
      "assets/pa13.jpg"
    ];
  }
      
  

  if(type === "mural"){
    currentImages = [
      "assets/ka1.jpeg",
      "assets/ka2.jpeg",
      "assets/ka3.jpeg",
      "assets/ka4.jpeg",
      "assets/ka5.jpeg",
      "assets/ka6.jpeg",
      "assets/ka7.jpeg",
      "assets/ka8.jpeg",
      "assets/ka9.jpeg",
      "assets/ka10.jpeg",
      "assets/ka11.jpeg",
      "assets/ka12.jpeg",
      "assets/ka13.jpeg",
      "assets/ka14.jpeg",
      "assets/ka15.jpeg",
      "assets/ka16.jpeg",
      "assets/ka17.jpeg",
      "assets/ka18.jpeg",
      "assets/ka19.jpeg",
      "assets/ka20.jpeg",
      "assets/ka21.jpeg",
      "assets/ka22.jpeg",
      "assets/ka23.jpeg",
      "assets/ka24.jpeg",
      "assets/ka25.jpeg"
    ];
  }

  if(type === "mango"){
    currentImages = [
      "assets/mw1.jpeg",
      "assets/mw2.jpeg",
      "assets/mw3.jpeg",
      "assets/mw4.jpeg",
      "assets/mw5.jpeg",
      "assets/mw6.jpeg",
      "assets/mw7.jpeg",
      "assets/mw8.jpeg",
      "assets/mw9.jpeg",
      "assets/mw10.jpeg"
    ];
}

if(type === "pichwai"){
  currentImages = [
    "assets/pi1.jpeg",
    "assets/pi2.jpeg",
    "assets/pi3.jpeg",
    "assets/pi4.jpeg",
    "assets/pi5.jpeg",
    "assets/pi6.jpeg"
  ];
}

if(type === "necklaces"){
  currentImages = [
    "assets/rjn1.jpeg",
    "assets/rjn2.jpeg",
    "assets/rjn3.jpeg",
    "assets/rjn4.jpeg"
  ];
}

if(type === "earrings"){
  currentImages = [
    "assets/rje1.jpeg",
    "assets/rje2.jpeg",
    "assets/rje3.jpeg"
  ];
}

if(type === "sets"){
  currentImages = [
    "assets/rjs1.jpeg",
    "assets/rjs2.jpeg",
    "assets/rjs3.jpeg",
    "assets/rjs4.jpeg",
    "assets/rjs5.jpeg",
    "assets/rjs6.jpeg",
    "assets/rjs7.jpeg",
    "assets/rjs8.jpeg"
  ];
}

if(type === "bangles"){
  currentImages = [
    "assets/rjb1.jpeg",
    "assets/rjb2.jpeg",
    "assets/rjb3.jpeg",
    "assets/rjb4.jpeg",
    "assets/rjb5.jpeg",
    "assets/rjb6.jpeg"
  ];
}

if(type === "waist"){
  currentImages = [
    "assets/rjw1.jpeg",
    "assets/rjw2.jpeg"
  ];
}

if(type === "anklets"){
  currentImages = [
    "assets/rja1.jpeg",
    "assets/rja2.jpeg",
    "assets/rja3.jpeg"
  ];
}

if(type === "chennapattana"){
  currentImages = [
    "assets/ct1.jpeg",
    "assets/ct2.jpeg",
    "assets/ct3.jpeg",
    "assets/ct4.jpeg",
    "assets/ct5.jpeg",
    "assets/ct6.jpeg",
    "assets/ct7.jpeg",
    "assets/ct8.jpeg",
    "assets/ct9.jpeg",
    "assets/ct10.jpeg",
    "assets/ct11.jpeg",
    "assets/ct12.jpeg",
    "assets/ct13.jpeg"
  ];
}

  // Reset index
  currentIndex = 0;

  // Show first image
  document.getElementById("sliderImage").src = currentImages[currentIndex];

  // Open modal
  document.getElementById("galleryModal").style.display = "flex";
}

function closeGallery(){
  document.getElementById("galleryModal").style.display = "none";
}

function nextSlide(){
  if(currentImages.length === 0) return;

  currentIndex = (currentIndex + 1) % currentImages.length;
  document.getElementById("sliderImage").src = currentImages[currentIndex];
}

function prevSlide(){
  if(currentImages.length === 0) return;

  currentIndex = (currentIndex - 1 + currentImages.length) % currentImages.length;
  document.getElementById("sliderImage").src = currentImages[currentIndex];
}


/* =========================
   KEYBOARD SUPPORT
   ========================= */

document.addEventListener("keydown", function(event) {

  const modal = document.getElementById("galleryModal");

  if(modal.style.display === "flex"){

    if(event.key === "ArrowRight"){
      nextSlide();
    }

    if(event.key === "ArrowLeft"){
      prevSlide();
    }

    if(event.key === "Escape"){
      closeGallery();
    }

  }

});


