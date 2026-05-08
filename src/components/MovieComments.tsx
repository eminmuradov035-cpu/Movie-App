import { MessageSquare, Send } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { toast } from 'react-toastify'
import { useMovieComments } from '../hooks/useMovieComments'

type MovieCommentsProps = {
  movieId?: string
}

export function MovieComments({ movieId }: MovieCommentsProps) {
  const { comments, addComment } = useMovieComments(movieId)
  const [name, setName] = useState('')
  const [text, setText] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!text.trim()) {
      toast.info('Write a comment before posting.')
      return
    }

    addComment(name, text)
    setName('')
    setText('')
    toast.success('Comment added.')
  }

  return (
    <section className="comments-section" aria-labelledby="comments-heading">
      <div className="comments-heading">
        <div>
          <p className="eyebrow">Response</p>
          <h2 id="comments-heading">
            <MessageSquare size={23} aria-hidden="true" />
            User comments
          </h2>
        </div>
        <span>{comments.length} comments</span>
      </div>

      <form className="comment-form" onSubmit={handleSubmit}>
        <input
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Your name"
          aria-label="Your name"
        />
        <textarea
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Share your response to this movie..."
          aria-label="Movie comment"
          rows={4}
        />
        <button className="detail-favorite" type="submit">
          <Send size={18} aria-hidden="true" />
          Post comment
        </button>
      </form>

      {comments.length === 0 ? (
        <p className="comment-empty">No comments yet. Be the first to leave a response.</p>
      ) : (
        <div className="comment-list">
          {comments.map((comment) => (
            <article className="comment-card" key={comment.id}>
              <div>
                <strong>{comment.name}</strong>
                <time dateTime={comment.createdAt}>
                  {new Intl.DateTimeFormat('en', {
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  }).format(new Date(comment.createdAt))}
                </time>
              </div>
              <p>{comment.text}</p>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}
