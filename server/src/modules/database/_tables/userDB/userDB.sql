CREATE TABLE users (
  userOId CHAR(24) NOT NULL PRIMARY KEY,

  userId VARCHAR(255) NOT NULL,
  userName VARCHAR(255) NULL, -- 관리자 계정만 NULL 허용
  hashedPassword VARCHAR(255) NOT NULL,
  commAuth INT NOT NULL DEFAULT 0,
  commOId VARCHAR(24) NOT NULL DEFAULT 'admin',

  CONSTRAINT unique_userId UNIQUE (userId),
  CONSTRAINT unique_commOId_userName UNIQUE (commOId, userName) -- members.commOId FK 인덱스도 겸한다

)   CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_as_cs;