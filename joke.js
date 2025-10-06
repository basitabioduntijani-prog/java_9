

function tellJoke() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("😂 Here’s a funny joke!");
    }, 3000); // 3 seconds delay
  });
}

// Test it
tellJoke().then((joke) => {
  console.log(joke);
});
