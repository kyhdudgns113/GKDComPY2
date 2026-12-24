import {createSlice} from '@reduxjs/toolkit'

import type {PayloadAction} from '@reduxjs/toolkit'
import type {CommentType, PostType} from '@shareType'

interface BoardState {
  postArr: PostType[]
  selectedPost: PostType | null
  commentArr: CommentType[]
}

const initialState: BoardState = {
  postArr: [],
  selectedPost: null,
  commentArr: []
}

export const boardSlice = createSlice({
  name: 'board',
  initialState,
  reducers: {
    setPostArr: (state, action: PayloadAction<PostType[]>) => {
      state.postArr = action.payload
    },
    setSelectedPost: (state, action: PayloadAction<PostType | null>) => {
      state.selectedPost = action.payload
    },
    setCommentArr: (state, action: PayloadAction<CommentType[]>) => {
      state.commentArr = action.payload
    },
    resetBoard: state => {
      state.postArr = []
      state.selectedPost = null
      state.commentArr = []
    }
  }
})
