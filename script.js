
document.addEventListener("DOMContentLoaded", () => {
    // Load the header dynamically
    fetch("includes/header.html")
        .then((response) => {
            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`);
            }
            return response.text();
        })
        .then((data) => {
            document.getElementById("header").innerHTML = data;
        })
        .catch((error) => console.error("Error loading header:", error));

    // Load the footer
    fetch("includes/footer.html")
        .then((response) => {
            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`);
            }
            return response.text();
        })
        .then((data) => {
            document.getElementById("footer").innerHTML = data;
        })
        .catch((error) => console.error("Error loading footer:", error)
    );

    document.addEventListener("DOMContentLoaded", () => {
        // Disable right-click on the entire image-container
        const imageContainers = document.querySelectorAll(".image-container");
        imageContainers.forEach((container) => {
            container.addEventListener("contextmenu", (e) => {
                e.preventDefault();
            });
        });
    });

    const path = window.location.pathname;

    if (path.includes("index.html")) {
        // Video Rotation Logic
        // Array of video durations in seconds
        const videoDurations = [6, 6, 4, 6]; // Customize durations for each video
        const videoContainers = document.querySelectorAll(".video-container");
        let currentIndex = 0;

        const playNextVideo = () => {
            // Pause and hide the current video
            const currentVideo = videoContainers[currentIndex].querySelector("video");
            currentVideo.pause();
            currentVideo.currentTime = 0; // Reset the current video
            videoContainers[currentIndex].classList.remove("active");

            // Move to the next video
            currentIndex = (currentIndex + 1) % videoContainers.length;

            // Show and play the next video
            const nextVideo = videoContainers[currentIndex].querySelector("video");
            videoContainers[currentIndex].classList.add("active");
            nextVideo.play();

            // Set a timer for the next video duration
            setTimeout(playNextVideo, videoDurations[currentIndex] * 1000);
        };

        // Start the first video
        const firstVideo = videoContainers[currentIndex].querySelector("video");
        firstVideo.play();
        setTimeout(playNextVideo, videoDurations[currentIndex] * 1000);
        
        // Scrolling of Testimonials
        document.addEventListener("DOMContentLoaded", () => {
            const track = document.querySelector(".testimonials-track");
            const testimonials = Array.from(track.children);
            const cloneCount = testimonials.length;

            // Clone all testimonials to allow seamless scrolling
            testimonials.forEach((testimonial) => {
                const clone = testimonial.cloneNode(true);
                track.appendChild(clone);
            });
        }); 
    }
});
