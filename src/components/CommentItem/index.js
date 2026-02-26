import {formatDistanceToNow} from 'date-fns'
import './index.css'

const CommentItem = props => {
  const {commentDetails, toggleLike, deleteComment} = props
  const {id, name, comment, isLiked, date, backgroundClassName} = commentDetails

  const likeImageUrl = isLiked
    ? 'https://assets.ccbp.in/frontend/react-js/comments-app/liked-img.png'
    : 'https://assets.ccbp.in/frontend/react-js/comments-app/like-img.png'

  const likeClass = isLiked ? 'liked-text' : ''

  const onClickLike = () => {
    toggleLike(id)
  }

  const onClickDelete = () => {
    deleteComment(id)
  }

  return (
    <li className="comment-item">
      <div className="comment-header">
        <div className={`initial-container ${backgroundClassName}`}>
          <p className="initial">{name[0].toUpperCase()}</p>
        </div>

        <div>
          <div className="name-time-container">
            <p className="name">{name}</p>
            <p className="time">{formatDistanceToNow(new Date(date))} ago</p>
          </div>
          <p className="comment-text">{comment}</p>
        </div>
      </div>

      <div className="buttons-container">
        <button
          type="button"
          className={`like-button ${likeClass}`}
          onClick={onClickLike}
        >
          <img src={likeImageUrl} alt="like" className="like-image" />
          Like
        </button>

        <button
          type="button"
          className="delete-button"
          onClick={onClickDelete}
          data-testid="delete"
        >
          <img
            src="https://assets.ccbp.in/frontend/react-js/comments-app/delete-img.png"
            alt="delete"
            className="delete-image"
          />
        </button>
      </div>
    </li>
  )
}

export default CommentItem
