import supabase from '@/app/backend/supabase';

export const fetchUser = async (userId: string): Promise<UserInterface> => {
  const { data, error } = await supabase
    .from('user')
    .select(`
      *,
      profile(*,
        icon:media!icon_id(*),
        banner:media!banner_id(*)
      )
    `)
    .eq('id', userId)
    .single();

  if (error) throw error;
  return data;
};

export const fetchCurrentUser = async (userId: string): Promise<UserInterface> => {
  const { data, error } = await supabase
    .from('user')
    .select(`
      *,
      profile(*,
        icon:media!icon_id(*),
        banner:media!banner_id(*)
      ),
      bookmarks:post_bookmark(post_id, bookmarked_at),
      cart:post_cart(post_id, carted_at),
      upvotes:post_upvote(post_id, upvoted_at),
      downvotes:post_downvote(post_id, downvoted_at)
    `)
    .eq('id', userId)
    .single();

  if (error) throw error;
  return data;
};