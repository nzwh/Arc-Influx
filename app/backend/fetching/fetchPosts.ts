import supabase from '@/app/backend/supabase';

const fetchPosts = async (currentUserId?: string): Promise<PostInterface[]> => {
  const { data, error } = await supabase
    .from('post')
    .select(`
      *,
      community(*,
        icon:media!icon_id(*),
        banner:media!banner_id(*)
      ),
      author:user(*,
        profile(*,
          icon:media!icon_id(*),
          banner:media!banner_id(*)
        )
      ),
      media:post_media(media(*)),
      upvotes:post_upvote(user_id),
      downvotes:post_downvote(user_id),
      bookmarks:post_bookmark(user_id),
      carts:post_cart(user_id)
    `)
    .order('posted_at', { ascending: false });

  if (error) throw error;

  return data.map((post): PostInterface => ({
    ...post,
    upvote_count:     post.upvotes.length,
    downvote_count:   post.downvotes.length,
    bookmark_count:   post.bookmarks.length,
    cart_count:       post.carts.length,
    upvoted_by_me:    post.upvotes.some((r: { user_id: string }) => r.user_id === currentUserId),
    downvoted_by_me:  post.downvotes.some((r: { user_id: string }) => r.user_id === currentUserId),
    bookmarked_by_me: post.bookmarks.some((r: { user_id: string }) => r.user_id === currentUserId),
    carted_by_me:     post.carts.some((r: { user_id: string }) => r.user_id === currentUserId),
  }));
};

export default fetchPosts;