import * as ST from '@shareType'

export type AddClubMemberDataType = {
  clubOId: string
  commOId: string
  memName: string
  batterPower: number
  pitcherPower: number
}

export type AddCommClubDataType = {
  commOId: string
  clubName: string
}

export type AddCommunityDataType = {
  commName: string
}

export type AddCommUserDataType = {
  commOId: string
  userId: string
  userName: string
  password: string
}

export type AddNextWeekDataType = {
  clubOId: string
}

export type AddPrevWeekDataType = {
  clubOId: string
}

export type AddRowMemberDataType = {
  weekOId: string
  rowMemName: string
  batterPower: number
  pitcherPower: number
  position: number
}

export type CreateClubPostDataType = {
  clubOId: string
  title: string
  contents: string
}

export type CreateCommPostDataType = {
  commOId: string
  title: string
  contents: string
}

export type CreateCommentDataType = {
  postOId: string
  contents: string
}

export type ModifyCommClubDataType = {
  clubOId: string
  newClubName: string
}

export type ModifyCommunityDataType = {
  commOId: string
  commName: string
  maxUsers: number
  maxClubs: number
}

export type ModifyCommentDataType = {
  commentOId: string
  contents: string
}

export type ModifyPostDataType = {
  postOId: string
  title: string
  contents: string
}

export type ModifyCommUserDataType = {
  userOId: string
  newUserId: string
  newUserName: string
  newPassword: string
  newCommAuth: number
}

export type ModifyDailyInfoDataType = {
  weekOId: string
  dateVal: number
  enemyName: string
  pitchOrder: number
  dailyOrder: string
  comments: string
  teamResultArr: number[][]
}

export type ModifyRowMemberInfoDataType = {
  weekOId: string
  prevRowMemName: string
  newRowMemName: string
  batterPower: number
  pitcherPower: number
  position: number
}

export type MoveClubMemberDataType = {
  prevClubOId: string
  clubOId: string
  memOId: string
}

export type ModifyMemberCardDataType = {
  memOId: string
  posIdx: number
  cardName: string
  cardNumber: number | null
  skillIdxs: number[]
  skillLevels: number[]
}

export type ModifyWeeklyInfoDataType = {
  weekOId: string
  weekComments: string
}

export type SaveClubMemberInfoDataType = {
  clubOId: string
  memOId: string
  memName: string
  batterPower: number
  pitcherPower: number
  memberComment: string
  position: number
}

export type SaveEMembersDataType = {
  commOId: string
  eMemberArr: ST.EMemberType[]
}

export type SignInDataType = {
  userId: string
  password: string
}

export type SignUpDataType = {
  userId: string
  password: string
}
export type WriteDailyRecordDataType = {
  weekOId: string
  rowMemName: string
  dateVal: number
  result0: number
  result1: number
  result2: number
  condError: number
  comment: string
}
