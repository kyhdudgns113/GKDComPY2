import {useCallback, useState} from 'react'

import {Modal} from '@component'
import {useAuthStatesContext, useCommunityCallbacksContext} from '@context'
import {useAppDispatch, useModalActions, useModalStates} from '@store'

import type {FC, FormEvent, KeyboardEvent} from 'react'
import type {DivCommonProps} from '@prop'

import './_style/ModalCommon.scss'
import './_style/UserModifyModal.scss'

type UserModifyModalProps = DivCommonProps & {}

export const UserModifyModal: FC<UserModifyModalProps> = ({className, style, ...props}) => {
  const {closeModal, unselectModifyUser} = useModalActions()
  const {userSelected} = useModalStates()
  const {userOId: myUserOId} = useAuthStatesContext()
  const {modifyCommunityUser} = useCommunityCallbacksContext()

  const isSelf = myUserOId === userSelected.userOId
  const [userName, setUserName] = useState<string>(userSelected.userName || '')
  const [password, setPassword] = useState<string>('')

  const dispatch = useAppDispatch()

  const _executeModify = useCallback(
    (userOId: string, userName: string, password: string, isSelf: boolean) => {
      const currentUserName = userSelected.userName || ''
      const isSameUserName = !isSelf || userName === currentUserName

      if (isSameUserName && !password) {
        dispatch(closeModal())
        return
      }

      modifyCommunityUser(userOId, isSelf ? userName : currentUserName, password) // ::
        .then(res => {
          if (res) {
            alert('유저 수정 성공')
            dispatch(closeModal())
          }
        })
    },
    [modifyCommunityUser, dispatch, closeModal, userSelected]
  )

  const onClose = useCallback(() => {
    dispatch(closeModal())
    dispatch(unselectModifyUser())
  }, [dispatch]) // eslint-disable-line react-hooks/exhaustive-deps

  const onKeyDownModal = useCallback(
    (userOId: string, userName: string, password: string, isSelf: boolean) => (e: KeyboardEvent<HTMLDivElement>) => {
      if (e.key === 'Enter') {
        e.preventDefault()
        e.stopPropagation()

        _executeModify(userOId, userName, password, isSelf)
      } // ::
      else if (e.key === 'Escape') {
        dispatch(closeModal())
      }
    },
    [_executeModify, dispatch, closeModal]
  )

  const onSubmit = useCallback(
    (userOId: string, userName: string, password: string, isSelf: boolean) => (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault()
      e.stopPropagation()

      _executeModify(userOId, userName, password, isSelf)
    },
    [_executeModify]
  )

  return (
    <Modal
      className={`UserModify_Modal __MODAL_COMMON ${className || ''}`}
      onClose={() => {}}
      onKeyDown={onKeyDownModal(userSelected.userOId, userName, password, isSelf)}
      style={style}
      {...props} // ::
    >
      {/* 1. 타이틀 */}
      <p className="_title_modal">유저 수정</p>

      {/* 2. 유저 수정 Form (ID, 닉네임, PW) */}
      <form className="_form_modal" onSubmit={onSubmit(userSelected.userOId, userName, password, isSelf)}>
        {/* 2-1. 아이디 */}
        <div className="_label_block_form">
          <label htmlFor="userId">아이디</label>
          <input
            className="_input_userId_form"
            id="userId_modal"
            readOnly
            type="text"
            value={userSelected.userId}
          />
        </div>

        {/* 2-2. 닉네임 */}
        <div className="_label_block_form">
          <label htmlFor="userName">닉네임</label>
          <input
            autoFocus={isSelf}
            className="_input_userName_form"
            id="userName_modal"
            onChange={e => setUserName(e.currentTarget.value)}
            placeholder={isSelf ? '닉네임을 입력하세요' : ''}
            readOnly={!isSelf}
            type="text"
            value={isSelf ? userName : userSelected.userName || ''}
          />
        </div>

        {/* 2-3. 비밀번호 */}
        <div className="_label_block_form">
          <label htmlFor="password">비밀번호</label>
          <input
            autoFocus={!isSelf}
            className="_input_password_form"
            id="password_modal"
            onChange={e => setPassword(e.currentTarget.value)}
            placeholder="빈칸이면 안바뀜"
            type="text"
            value={password}
          />
        </div>

        <div className="_button_row_form">
          {/* 2-4. 수정하기 */}
          <button type="submit" className="_button_form">
            수정하기
          </button>

          {/* 2-5. 취소하기 */}
          <button type="button" className="_button_form" onClick={onClose}>
            취소하기
          </button>
        </div>
      </form>
    </Modal>
  )
}
