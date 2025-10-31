import Loader from '@/components/shared/Loader'
import PostStats from '@/components/shared/PostStats'
import { Button } from '@/components/ui/button'
import { useUserContext } from '@/context/AuthContext'
import { useDeletePost, useGetPostById } from '@/lib/react-query/queriesAndMutations'
import { getRelativeTime } from '@/lib/utils'
import { Link, useNavigate, useParams } from 'react-router-dom'

const PostDetails = () => {
  const {id } = useParams()
  const {data: post , isPending} = useGetPostById(id || '');
  const { user } = useUserContext();

  const navigate = useNavigate();
  const { mutateAsync: deletePost } = useDeletePost();


  const handelDeletePost = async () => {
    if (!post) return;

  const confirm = window.confirm("Are you sure you want to delete this post?");
  if (!confirm) return;

  try {
    await deletePost({
      postId: post.$id,
      imageId: post.imageId,
    });

    navigate('/'); // redirect to homepage (or wherever you want)
  } catch (err) {
    console.error("Failed to delete post:", err);
  }
  }

  return (
    <div className='post_details-container'>
      {isPending ? <Loader/>:(
        <div className='post_details-card'>
          <img
            src={post?.imageUrl}
            alt='post'
            className='post_details-img'
          />
          <div className="post_details-info ">
            <div className='flex-between w-full'>
                <Link to = {`/profile/${post?.creater.$id}`}
                className='flex item-ceneter gap-3'
                >
                    <img 
                        src={post?.creater?.imageUrl || '/assets/icons/profile-placeholder.svg'}
                        alt="creater"
                        className="rounded-full w-8 h-8 lg:w-12 lg:h-12"
                    />
                <div className="flex flex-col">
                    <p className="base-medium lg:body-bold text-light-1">{post?.creater.name}</p>
                    <div className="flex-center gap-2 text-light-3">
                        <p className="subtle-semibold lg:small-regular">{getRelativeTime(post?.$createdAt || '')}</p>
                        - 
                        <p className="subtle-semibold lg:small-regular">{post?.location}</p>
                  </div>
                </div>
              </Link>
              <div className='flex-center '>
                <Link to={`/update-post/${post?.$id}`} className={`${user.id !== post?.creater.$id && 'hidden'}`}>
                <img
                  src='/assets/icons/edit.svg'
                  height={24}
                  width={24}
                  alt='edit'
                />
                </Link>

                <Button
                onClick={handelDeletePost}
                variant="ghost"
                className={`'ghost_details-delete_btn' ${user.id !== post?.creater.$id && 'hidden'}`}
                >
                  <img
                    src='/assets/icons/delete.svg'
                    alt='delete'
                    height={24}
                    width={24}
                  />
                </Button>
              </div>
            </div>

            <hr className='border w-full border-dark-4/80' />
              <div className="flex flex-col flex-1 w-full small-medium lg:base-regular">
             <p>
            {post?.caption} </p>
              <ul className="flex gap-1 mt-2">
                  {post?.tags.map((tag : string) => (
                      <li key={tag} className="text-light-3">
                          #{tag}
                      </li>
                  ))}
              </ul>
            </div>
              <div className='w-full'>
                <PostStats post={post} userId={user.id} />
              </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default PostDetails