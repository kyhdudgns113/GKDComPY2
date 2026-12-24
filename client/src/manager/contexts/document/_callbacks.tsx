import {createContext, useCallback, useContext} from 'react'

import {useAppDispatch, useBoardActions, useDocumentActions} from '@store'

import type {FC, PropsWithChildren} from 'react'
import type {CommentType, PostType} from '@shareType'

import * as F from '@fetch'
import * as HTTP from '@httpType'
import * as U from '@util'

// prettier-ignore
type ContextType = {
  modifyClubDocument: (clubOId: string, contents: string) => Promise<boolean>
  modifyCommDocument: (commOId: string, contents: string) => Promise<boolean>

  loadClubDocument: (clubOId: string) => Promise<boolean>
  loadCommDocument: (commOId: string) => Promise<boolean>

  loadCommPostArr: (commOId: string) => Promise<boolean>
  loadClubPostArr: (clubOId: string) => Promise<boolean>
  loadPost: (postOId: string) => Promise<boolean>

  createCommPost: (commOId: string, title: string, contents: string) => Promise<PostType | null>
  createClubPost: (clubOId: string, title: string, contents: string) => Promise<PostType | null>
  modifyPost: (postOId: string, title: string, contents: string) => Promise<PostType | null>
  deletePost: (postOId: string) => Promise<boolean>

  createComment: (postOId: string, contents: string) => Promise<CommentType | null>
  modifyComment: (commentOId: string, contents: string) => Promise<CommentType | null>
  deleteComment: (commentOId: string) => Promise<boolean>
}
// prettier-ignore
export const DocumentCallbacksContext = createContext<ContextType>({
  modifyClubDocument: () => Promise.resolve(false),
  modifyCommDocument: () => Promise.resolve(false),

  loadClubDocument: () => Promise.resolve(false),
  loadCommDocument: () => Promise.resolve(false),

  loadCommPostArr: () => Promise.resolve(false),
  loadClubPostArr: () => Promise.resolve(false),
  loadPost: () => Promise.resolve(false),

  createCommPost: () => Promise.resolve(null),
  createClubPost: () => Promise.resolve(null),
  modifyPost: () => Promise.resolve(null),
  deletePost: () => Promise.resolve(false),

  createComment: () => Promise.resolve(null),
  modifyComment: () => Promise.resolve(null),
  deleteComment: () => Promise.resolve(false),
})

export const useDocumentCallbacksContext = () => useContext(DocumentCallbacksContext)

export const DocumentCallbacksProvider: FC<PropsWithChildren> = ({children}) => {
  const {setDocContents} = useDocumentActions()
  const {setPostArr, setSelectedPost, setCommentArr} = useBoardActions()
  const dispatch = useAppDispatch()

  const modifyClubDocument = useCallback(async (clubOId: string, contents: string) => {
    const url = `/client/document/modifyClubDocument`
    const data: HTTP.ModifyClubDocDataType = {clubOId, contents}
    return F.putWithJwt(url, data)
      .then(res => res.json())
      .then(res => {
        const {ok, statusCode, gkdErrMsg, message, jwtFromServer} = res
        if (ok) {
          U.writeJwtFromServer(jwtFromServer)
          return true
        } // ::
        else {
          U.alertErrMsg(url, statusCode, gkdErrMsg, message)
          return false
        }
      })
      .catch(errObj => {
        U.alertErrors(url, errObj)
        return false
      })
  }, [])

  const modifyCommDocument = useCallback(async (commOId: string, contents: string) => {
    const url = `/client/document/modifyCommDocument`
    const data: HTTP.ModifyCommDocDataType = {commOId, contents}
    return F.putWithJwt(url, data)
      .then(res => res.json())
      .then(res => {
        const {ok, statusCode, gkdErrMsg, message, jwtFromServer} = res
        if (ok) {
          U.writeJwtFromServer(jwtFromServer)
          return true
        } // ::
        else {
          U.alertErrMsg(url, statusCode, gkdErrMsg, message)
          return false
        }
      })
      .catch(errObj => {
        U.alertErrors(url, errObj)
        return false
      })
  }, [])

  const loadClubDocument = useCallback(
    async (clubOId: string) => {
      const url = `/client/document/loadClubDocument/${clubOId}`
      return F.getWithJwt(url)
        .then(res => res.json())
        .then(res => {
          const {ok, body, statusCode, gkdErrMsg, message, jwtFromServer} = res

          if (ok) {
            const {contents} = body
            dispatch(setDocContents(contents))
            U.writeJwtFromServer(jwtFromServer)
            return true
          } // ::
          else {
            U.alertErrMsg(url, statusCode, gkdErrMsg, message)
            return false
          }
        })
        .catch(errObj => {
          U.alertErrors(url, errObj)
          return false
        })
    },
    [dispatch] // eslint-disable-line react-hooks/exhaustive-deps
  )

  const loadCommDocument = useCallback(
    async (commOId: string) => {
      const url = `/client/document/loadCommDocument/${commOId}`
      return F.getWithJwt(url)
        .then(res => res.json())
        .then(res => {
          const {ok, body, statusCode, gkdErrMsg, message, jwtFromServer} = res
          if (ok) {
            const {contents} = body
            dispatch(setDocContents(contents))
            U.writeJwtFromServer(jwtFromServer)
            return true
          } // ::
          else {
            U.alertErrMsg(url, statusCode, gkdErrMsg, message)
            return false
          }
        })
        .catch(errObj => {
          U.alertErrors(url, errObj)
          return false
        })
    },
    [dispatch] // eslint-disable-line react-hooks/exhaustive-deps
  )

  const loadCommPostArr = useCallback(
    async (commOId: string) => {
      const url = `/client/board/loadCommPostArr/${commOId}`
      return F.getWithJwt(url)
        .then(res => res.json())
        .then(res => {
          const {ok, body, statusCode, gkdErrMsg, message, jwtFromServer} = res
          if (ok) {
            dispatch(setPostArr(body.postArr))
            U.writeJwtFromServer(jwtFromServer)
            return true
          } // ::
          else {
            U.alertErrMsg(url, statusCode, gkdErrMsg, message)
            return false
          }
        })
        .catch(errObj => {
          U.alertErrors(url, errObj)
          return false
        })
    },
    [dispatch] // eslint-disable-line react-hooks/exhaustive-deps
  )

  const loadClubPostArr = useCallback(
    async (clubOId: string) => {
      const url = `/client/board/loadClubPostArr/${clubOId}`
      return F.getWithJwt(url)
        .then(res => res.json())
        .then(res => {
          const {ok, body, statusCode, gkdErrMsg, message, jwtFromServer} = res
          if (ok) {
            dispatch(setPostArr(body.postArr))
            U.writeJwtFromServer(jwtFromServer)
            return true
          } // ::
          else {
            U.alertErrMsg(url, statusCode, gkdErrMsg, message)
            return false
          }
        })
        .catch(errObj => {
          U.alertErrors(url, errObj)
          return false
        })
    },
    [dispatch] // eslint-disable-line react-hooks/exhaustive-deps
  )

  const loadPost = useCallback(
    async (postOId: string) => {
      const url = `/client/board/loadPost/${postOId}`
      return F.getWithJwt(url)
        .then(res => res.json())
        .then(res => {
          const {ok, body, statusCode, gkdErrMsg, message, jwtFromServer} = res
          if (ok) {
            dispatch(setSelectedPost(body.post))
            dispatch(setCommentArr(body.commentArr))
            U.writeJwtFromServer(jwtFromServer)
            return true
          } // ::
          else {
            U.alertErrMsg(url, statusCode, gkdErrMsg, message)
            return false
          }
        })
        .catch(errObj => {
          U.alertErrors(url, errObj)
          return false
        })
    },
    [dispatch] // eslint-disable-line react-hooks/exhaustive-deps
  )

  const createCommPost = useCallback(async (commOId: string, title: string, contents: string) => {
    const url = `/client/board/createCommPost`
    const data: HTTP.CreateCommPostDataType = {commOId, title, contents}
    return F.postWithJwt(url, data)
      .then(res => res.json())
      .then(res => {
        const {ok, body, statusCode, gkdErrMsg, message, jwtFromServer} = res
        if (ok) {
          U.writeJwtFromServer(jwtFromServer)
          return body.post as PostType
        } // ::
        else {
          U.alertErrMsg(url, statusCode, gkdErrMsg, message)
          return null
        }
      })
      .catch(errObj => {
        U.alertErrors(url, errObj)
        return null
      })
  }, [])

  const createClubPost = useCallback(async (clubOId: string, title: string, contents: string) => {
    const url = `/client/board/createClubPost`
    const data: HTTP.CreateClubPostDataType = {clubOId, title, contents}
    return F.postWithJwt(url, data)
      .then(res => res.json())
      .then(res => {
        const {ok, body, statusCode, gkdErrMsg, message, jwtFromServer} = res
        if (ok) {
          U.writeJwtFromServer(jwtFromServer)
          return body.post as PostType
        } // ::
        else {
          U.alertErrMsg(url, statusCode, gkdErrMsg, message)
          return null
        }
      })
      .catch(errObj => {
        U.alertErrors(url, errObj)
        return null
      })
  }, [])

  const modifyPost = useCallback(async (postOId: string, title: string, contents: string) => {
    const url = `/client/board/modifyPost`
    const data: HTTP.ModifyPostDataType = {postOId, title, contents}
    return F.putWithJwt(url, data)
      .then(res => res.json())
      .then(res => {
        const {ok, body, statusCode, gkdErrMsg, message, jwtFromServer} = res
        if (ok) {
          U.writeJwtFromServer(jwtFromServer)
          return body.post as PostType
        } // ::
        else {
          U.alertErrMsg(url, statusCode, gkdErrMsg, message)
          return null
        }
      })
      .catch(errObj => {
        U.alertErrors(url, errObj)
        return null
      })
  }, [])

  const deletePost = useCallback(async (postOId: string) => {
    const url = `/client/board/deletePost/${postOId}`
    return F.delWithJwt(url)
      .then(res => res.json())
      .then(res => {
        const {ok, statusCode, gkdErrMsg, message, jwtFromServer} = res
        if (ok) {
          U.writeJwtFromServer(jwtFromServer)
          return true
        } // ::
        else {
          U.alertErrMsg(url, statusCode, gkdErrMsg, message)
          return false
        }
      })
      .catch(errObj => {
        U.alertErrors(url, errObj)
        return false
      })
  }, [])

  const createComment = useCallback(async (postOId: string, contents: string) => {
    const url = `/client/board/createComment`
    const data: HTTP.CreateCommentDataType = {postOId, contents}
    return F.postWithJwt(url, data)
      .then(res => res.json())
      .then(res => {
        const {ok, body, statusCode, gkdErrMsg, message, jwtFromServer} = res
        if (ok) {
          U.writeJwtFromServer(jwtFromServer)
          return body.comment as CommentType
        } // ::
        else {
          U.alertErrMsg(url, statusCode, gkdErrMsg, message)
          return null
        }
      })
      .catch(errObj => {
        U.alertErrors(url, errObj)
        return null
      })
  }, [])

  const modifyComment = useCallback(async (commentOId: string, contents: string) => {
    const url = `/client/board/modifyComment`
    const data: HTTP.ModifyCommentDataType = {commentOId, contents}
    return F.putWithJwt(url, data)
      .then(res => res.json())
      .then(res => {
        const {ok, body, statusCode, gkdErrMsg, message, jwtFromServer} = res
        if (ok) {
          U.writeJwtFromServer(jwtFromServer)
          return body.comment as CommentType
        } // ::
        else {
          U.alertErrMsg(url, statusCode, gkdErrMsg, message)
          return null
        }
      })
      .catch(errObj => {
        U.alertErrors(url, errObj)
        return null
      })
  }, [])

  const deleteComment = useCallback(async (commentOId: string) => {
    const url = `/client/board/deleteComment/${commentOId}`
    return F.delWithJwt(url)
      .then(res => res.json())
      .then(res => {
        const {ok, statusCode, gkdErrMsg, message, jwtFromServer} = res
        if (ok) {
          U.writeJwtFromServer(jwtFromServer)
          return true
        } // ::
        else {
          U.alertErrMsg(url, statusCode, gkdErrMsg, message)
          return false
        }
      })
      .catch(errObj => {
        U.alertErrors(url, errObj)
        return false
      })
  }, [])

  // prettier-ignore
  const value: ContextType = {
    modifyClubDocument,
    modifyCommDocument,

    loadClubDocument,
    loadCommDocument,

    loadCommPostArr,
    loadClubPostArr,
    loadPost,

    createCommPost,
    createClubPost,
    modifyPost,
    deletePost,

    createComment,
    modifyComment,
    deleteComment,
  }
  return <DocumentCallbacksContext.Provider value={value}>{children}</DocumentCallbacksContext.Provider>
}
