import {useCallback, useEffect, useRef, useState} from 'react'
import {useParams} from 'react-router-dom'

import {useDocumentCallbacksContext} from '@context'

import type {FC, FormEvent} from 'react'
import type {DivCommonProps} from '@prop'

import '../_style/CommentWritePart.scss'

type CommentWritePartProps = DivCommonProps & {}

export const CommentWritePart: FC<CommentWritePartProps> = ({className, style, ...props}) => {
  const {postOId} = useParams()
  const {loadPost, createComment} = useDocumentCallbacksContext()

  const [commentContents, setCommentContents] = useState('')
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${Math.max(el.scrollHeight, 60)}px`
  }, [commentContents])

  const onSubmitComment = useCallback(
    (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault()
      if (!postOId) return
      if (commentContents.length > 200) {
        alert('댓글은 200자까지 가능해요')
        return
      }
      createComment(postOId, commentContents).then(comment => {
        if (!comment) return
        setCommentContents('')
        loadPost(postOId)
      })
    },
    [commentContents, createComment, loadPost, postOId]
  )

  return (
    <div className={`CommentWrite_Part ${className || ''}`} style={style} {...props}>
      <form className="_form_comment" onSubmit={onSubmitComment}>
        <textarea
          maxLength={200}
          onChange={e => setCommentContents(e.currentTarget.value)}
          placeholder="댓글"
          ref={textareaRef}
          value={commentContents}
        />
        <button type="submit">댓글 작성</button>
      </form>
    </div>
  )
}
