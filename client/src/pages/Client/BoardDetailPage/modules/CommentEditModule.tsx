import {useCallback, useEffect, useRef, useState} from 'react'
import {useParams} from 'react-router-dom'

import {useDocumentCallbacksContext} from '@context'

import type {FC} from 'react'
import type {DivCommonProps} from '@prop'
import type {CommentType} from '@shareType'

import '../_style/CommentEditModule.scss'

type CommentEditModuleProps = DivCommonProps & {
  comment: CommentType
  onSaved: () => void
}

export const CommentEditModule: FC<CommentEditModuleProps> = ({comment, onSaved, className, style, ...props}) => {
  const {postOId} = useParams()
  const {loadPost, modifyComment} = useDocumentCallbacksContext()

  const [editingContents, setEditingContents] = useState(comment.contents)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${Math.max(el.scrollHeight, 60)}px`
  }, [editingContents])

  const onClickSave = useCallback(() => {
    modifyComment(comment.commentOId, editingContents).then(next => {
      if (!next || !postOId) return
      onSaved()
      loadPost(postOId)
    })
  }, [comment.commentOId, editingContents, loadPost, modifyComment, onSaved, postOId])

  return (
    <div className={`CommentEdit_Module ${className || ''}`} style={style} {...props}>
      <textarea
        maxLength={200}
        onChange={e => setEditingContents(e.currentTarget.value)}
        ref={textareaRef}
        value={editingContents}
      />
      <button type="button" onClick={onClickSave}>
        저장
      </button>
    </div>
  )
}
