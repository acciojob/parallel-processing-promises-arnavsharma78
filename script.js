const imageUrls = [
      { url: 'https://picsum.photos/id/237/200/300' },
      { url: 'https://picsum.photos/id/238/200/300' },
      { url: 'https://picsum.photos/id/239/200/300' }
    ];

    // Helper function to download a single image and return a Promise
    function downloadImage(imageObj) {
      return new Promise((resolve, reject) => {
        const img = new Image();
        img.src = imageObj.url;

        img.onload = () => {
          resolve(img);
        };

        img.onerror = () => {
          reject(new Error(`Failed to load image's URL: ${imageObj.url}`));
        };
      });
    }

    // Main function to download all images in parallel using Promise.all()
    function downloadImages(images) {
      const loadingDiv = document.getElementById('loading');
      const errorDiv = document.getElementById('error');
      const outputDiv = document.getElementById('output');

      // Reset UI states and show loading spinner
      errorDiv.textContent = '';
      outputDiv.innerHTML = '';
      loadingDiv.style.display = 'flex';

      // Map image objects to an array of Promises
      const downloadPromises = images.map((imgObj) => downloadImage(imgObj));

      Promise.all(downloadPromises)
        .then((loadedImages) => {
          // Append each successfully loaded <img> element to #output
          loadedImages.forEach((img) => {
            outputDiv.appendChild(img);
          });
        })
        .catch((error) => {
          // Display descriptive error message in #error if any promise rejects
          errorDiv.textContent = error.message;
        })
        .finally(() => {
          // Always hide the loading spinner once settled (resolved or rejected)
          loadingDiv.style.display = 'none';
        });
    }

    // Trigger download on button click (or call downloadImages(imageUrls) directly on load)
    document.getElementById('download-btn').addEventListener('click', () => {
      downloadImages(imageUrls);
    });