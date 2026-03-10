interface MediaInterface {
  id: string;
  author: UserInterface;
  uploaded_at: Date;

  type: string;
  url: string;
}

interface UserInterface {
  id: string;
  is_admin: boolean;
  is_verified: boolean;
  joined_at: Date;

  username: string;
  display_name: string;
  location: string;
  description: string;

  icon?: MediaInterface;
  banner?: MediaInterface;

  bookmarks?: PostBookmarkInterface[];
  cart?: PostCartInterface[];
  upvotes?: PostUpvoteInterface[];
  downvotes?: PostDownvoteInterface[];
}

interface CommunityInterface {
  id: string;
  created_at: Date;

  handle: string;
  name: string;
  description?: string;

  icon?: MediaInterface;
  banner?: MediaInterface;
}

interface PostInterface {
  id: string;
  community: CommunityInterface;
  author: UserInterface;
  posted_at: Date;

  type: string;
  price?: number;
  title: string;
  description?: string;
  condition?: boolean;

  is_edited: boolean;
  edited_at?: Date;

  is_open?: boolean;
  range_min?: number;
  range_max?: number;

  upvote_count: number;
  downvote_count: number;
  cart_count: number;
  bookmark_count: number;
}

interface PostUpvoteInterface {
  post: PostInterface;
  upvoted_at: Date;
}

interface PostDownvoteInterface {
  post: PostInterface;
  downvoted_at: Date;
}

interface PostCartInterface {
  post: PostInterface;
  carted_at: Date;
}

interface PostBookmarkInterface {
  post: PostInterface;
  bookmarked_at: Date;
}

interface CommentInterface {
  id: string;
  parent_post: PostInterface;
  parent_comment?: CommentInterface;
  author: UserInterface;
  posted_at: Date;
  content: string;

  is_edited: boolean;
  edited_at?: Date;
  is_deleted: boolean;

  upvote_count: number;
  downvote_count: number;
}

interface CommentUpvoteInterface {
  post: PostInterface;
  upvoted_at: Date;
}

interface CommentDownvoteInterface {
  post: PostInterface;
  downvoted_at: Date;
}