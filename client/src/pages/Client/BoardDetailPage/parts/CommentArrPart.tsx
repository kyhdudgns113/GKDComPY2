import {useCallback, useState} from 'react'

import {useBoardStates} from '@store'

import {CommentObject} from '../objects'

import type {FC} from 'react'
import type {DivCommonProps} from '@prop'

type CommentArrPartProps = DivCommonProps & {}

export const CommentArrPart: FC<CommentArrPartProps> = ({className, style, ...props}) => {
  const {commentArr} = useBoardStates()
  const [editingCommentOId, setEditingCommentOId] = useState('')

  const onStartEdit = useCallback((commentOId: string) => {
    setEditingCommentOId(commentOId)
  }, [])

  const onEndEdit = useCallback(() => {
    setEditingCommentOId('')
  }, [])

  return (
    <div className={`CommentArr_Part ${className || ''}`} style={style} {...props}>
      {commentArr.map(comment => (
        <CommentObject
          key={comment.commentOId}
          comment={comment}
          isEditing={editingCommentOId === comment.commentOId}
          onStartEdit={onStartEdit}
          onEndEdit={onEndEdit}
        />
      ))}
    </div>
  )
}
