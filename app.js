fetch('https://jsonplaceholder.typicode.com/posts')
  .then(response => {
    return response.json(); 
  })
  .then(data => {
    console.log(data); 
    let post_container_parent = document.getElementById("posts");
    data.forEach(post => {
      let post_container = document.createElement("div");
      let post_title = document.createElement("h2");
      post_container.appendChild(post_title);
      post_title.textContent = post.title;
      let post_body = document.createElement("p");
      post_container.appendChild(post_body);
      post_body.textContent = post.body;
      post_container_parent.appendChild(post_container);
    });
  })
  .catch(error => {
    console.error('Oh no, something went wrong:', error);
  });
