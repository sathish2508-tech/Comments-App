import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'
import CommentItem from '../CommentItem'
import './index.css'

const initialContainerBackgroundClassNames = [
  'amber',
  'blue',
  'orange',
  'emerald',
  'teal',
  'red',
  'light-blue',
]

// Write your code here
class Comments extends Component {
  state = {
    nameInput: '',
    commentInput: '',
    commentsList: [],
  }

  onChangeName = event => {
    this.setState({nameInput: event.target.value})
  }

  onChangeComment = event => {
    this.setState({commentInput: event.target.value})
  }

  addComment = event => {
    event.preventDefault()
    const {nameInput, commentInput} = this.state

    if (nameInput !== '' && commentInput !== '') {
      const backgroundClassName =
        initialContainerBackgroundClassNames[
          Math.floor(
            Math.random() * initialContainerBackgroundClassNames.length,
          )
        ]

      const newComment = {
        id: uuidv4(),
        name: nameInput,
        comment: commentInput,
        isLiked: false,
        date: new Date(),
        backgroundClassName,
      }

      this.setState(prevState => ({
        commentsList: [...prevState.commentsList, newComment],
        nameInput: '',
        commentInput: '',
      }))
    }
  }

  toggleLike = id => {
    this.setState(prevState => ({
      commentsList: prevState.commentsList.map(eachComment => {
        if (eachComment.id === id) {
          return {...eachComment, isLiked: !eachComment.isLiked}
        }
        return eachComment
      }),
    }))
  }

  deleteComment = id => {
    this.setState(prevState => ({
      commentsList: prevState.commentsList.filter(
        eachComment => eachComment.id !== id,
      ),
    }))
  }

  render() {
    const {nameInput, commentInput, commentsList} = this.state

    return (
      <div className="app-container">
        <div className="comments-container">
          <h1 className="heading">Comments</h1>

          <div className="form-image-container">
            <div className="form-container">
              <p className="description">
                Say something about 4.0 Technologies
              </p>

              <form onSubmit={this.addComment}>
                <input
                  type="text"
                  placeholder="Your Name"
                  value={nameInput}
                  onChange={this.onChangeName}
                  className="name-input"
                />

                <textarea
                  placeholder="Your Comment"
                  value={commentInput}
                  onChange={this.onChangeComment}
                  className="comment-input"
                />

                <button type="submit" className="add-button">
                  Add Comment
                </button>
              </form>
            </div>

            <img
              src="https://assets.ccbp.in/frontend/react-js/comments-app/comments-img.png"
              alt="comments"
              className="comments-image"
            />
          </div>

          <hr className="separator" />

          <p className="comments-count">
            <span className="count">{commentsList.length}</span> Comments
          </p>

          <ul className="comments-list">
            {commentsList.map(eachComment => (
              <CommentItem
                key={eachComment.id}
                commentDetails={eachComment}
                toggleLike={this.toggleLike}
                deleteComment={this.deleteComment}
              />
            ))}
          </ul>
        </div>
      </div>
    )
  }
}

export default Comments
