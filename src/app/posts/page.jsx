import Posts from '@/components/posts/Posts';
import React, { Suspense } from 'react';

const PostsPage = () => {

  const postsPromiss = fetch('https://jsonplaceholder.typicode.com/posts').then(res => res.json());

  return (
    <div>
      <h1>Posts Page</h1> 
      <Suspense fallback={<p>Loding....</p>}>
        <Posts postsPromiss={postsPromiss}></Posts>
      </Suspense>
    </div>
  );
};

export default PostsPage;