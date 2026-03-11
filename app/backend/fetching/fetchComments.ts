import supabase from '@/app/backend/supabase';

const fetchComments = async (postId: string, currentUserId?: string): Promise<CommentInterface[]> => {
  const { data, error } = await supabase
    .from('comment')
    .select(`
      *,
      author:user(*,
        profile(*,
          icon:media!icon_id(*),
          banner:media!banner_id(*)
        )
      ),
      upvotes:comment_upvote(user_id),
      downvotes:comment_downvote(user_id)
    `)
    .eq('post_id', postId)
    .order('posted_at', { ascending: true });

  if (error) throw error;

  return data.map((comment): CommentInterface => ({
    ...comment,
    upvote_count:    comment.upvotes.length,
    downvote_count:  comment.downvotes.length,
    upvoted_by_me:   comment.upvotes.some((r: { user_id: string }) => r.user_id === currentUserId),
    downvoted_by_me: comment.downvotes.some((r: { user_id: string }) => r.user_id === currentUserId),
  }));
};

export default fetchComments;