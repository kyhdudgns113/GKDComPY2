CREATE TABLE posts (
  postOId CHAR(24) NOT NULL PRIMARY KEY,

  commOId CHAR(24) NOT NULL,
  clubOId CHAR(24) NULL, -- NULL 이면 공동체 게시판

  title VARCHAR(32) NOT NULL,
  contents MEDIUMTEXT NOT NULL,

  authorUserOId CHAR(24) NOT NULL, -- fk 설정 안한다. 이미 삭제된 유저가 있을 수 있음
  authorUserId VARCHAR(255) NOT NULL,
  editorUserOId CHAR(24) NOT NULL, -- fk 설정 안한다. 이미 삭제된 유저가 있을 수 있음
  editorUserId VARCHAR(255) NOT NULL,

  createdAt DATETIME NOT NULL,
  updatedAt DATETIME NOT NULL,

  CONSTRAINT fk_posts_commOId
    FOREIGN KEY (commOId)
    REFERENCES communities (commOId)
    ON UPDATE CASCADE
    ON DELETE CASCADE,

  CONSTRAINT fk_posts_clubOId
    FOREIGN KEY (clubOId)
    REFERENCES clubs (clubOId)
    ON UPDATE CASCADE
    ON DELETE CASCADE

)   CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_as_cs;
