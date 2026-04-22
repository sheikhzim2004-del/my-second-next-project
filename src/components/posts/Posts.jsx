import React, { use } from 'react';

const Posts = ({postsPromiss}) => {
  const posts = use(postsPromiss);
  console.log(posts);
  return (
    <div>
      <h1>Posts: {posts.length}</h1>
    </div>
  );
};

export default Posts;