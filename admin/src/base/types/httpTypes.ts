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

export type ModifyCommunityDataType = {
  commOId: string
  commName: string
  maxUsers: number
  maxClubs: number
}

export type ModifyCommUserDataType = {
  userOId: string
  newUserId: string
  newUserName: string
  newPassword: string
  newCommAuth: number
}

export type SignInDataType = {
  userId: string
  password: string
}

export type SignUpDataType = {
  userId: string
  password: string
}
