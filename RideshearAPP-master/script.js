function maximizeImage(img){
    const container = document.querySelector(".container");

    // Toggle fullscreen
    if(!img.classList.contains("fullscreen-image")){
        img.classList.add("fullscreen-image");
        container.classList.add("blur-background");
    } else {
        img.classList.remove("fullscreen-image");
        container.classList.remove("blur-background");
    }
}

// Example placeholder functions for your buttons
function callDriver(){
    window.location.href = "tel:+8768862328"; // replace with your number
}

function whatsappDriver(){
    window.open("https://wa.me/1 8768862328", "_blank"); // replace with your number
}

function shareLocation(){
    alert("Share location functionality goes here"); // placeholder
}



async function shareLocation() {
  if (!navigator.geolocation) {
    alert("Geolocation not supported on this device.");
    return;
  }

  navigator.geolocation.getCurrentPosition(
    function(pos) {
      const lat = pos.coords.latitude;
      const lon = pos.coords.longitude;
      const mapLink = `https://www.google.com/maps?q=${lat},${lon}`;
      const message = `I am currently in a ride. Here is my location: ${mapLink}`;

      if (navigator.share) {
        navigator.share({ title: "My Ride Location", text: message, url: mapLink })
          .catch(err => console.log("Share cancelled"));
      } else {
        window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, "_blank");
      }
    },
    function(err) {
      switch(err.code) {
        case err.PERMISSION_DENIED:
          alert("Location permission denied. Please allow location access in your browser settings.");
          break;
        case err.POSITION_UNAVAILABLE:
          alert("Location unavailable.");
          break;
        case err.TIMEOUT:
          alert("Location request timed out.");
          break;
        default:
          alert("An unknown error occurred.");
      }
    },
    { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 }
  );
}

// Your phone number
const driverNumber = "18762364980"; // use full international format

function callDriver() {
  window.location.href = `tel:${driverNumber}`;
}

function whatsappDriver() {
  const message = encodeURIComponent("Hello, I was a passenger in your ride and would like to contact you.");
  window.location.href = `https://wa.me/${driverNumber}?text=${message}`;

}