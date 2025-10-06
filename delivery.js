function deliverOrder(order) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const success = Math.random() < 0.5; // 50% chance
      if (success) {
        resolve(`✅ Delivered: ${order}`);
      } else {
        reject(`❌ Delivery failed: ${order}`);
      }
    }, 2000); // 2 seconds delay
  });
}

// Test it
deliverOrder("Pizza")
  .then((message) => console.log(message))
  .catch((error) => console.error(error));
