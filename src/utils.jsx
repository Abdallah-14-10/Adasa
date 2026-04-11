export function getUniqueAuthors(posts) {
  const authorsMap = new Map();

  posts.forEach((post) => {
    const author = post.author;

    if (!authorsMap.has(author.name)) {
      authorsMap.set(author.name, author);
    }
  });

  return Array.from(authorsMap.values());
}
