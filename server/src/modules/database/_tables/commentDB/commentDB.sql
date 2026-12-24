CREATE TABLE comments (
  commentOId CHAR(24) NOT NULL PRIMARY KEY,

  postOId CHAR(24) NOT NULL,

  contents VARCHAR(200) NOT NULL,

  authorUserOId CHAR(24) NOT NULL, -- fk 설정 안한다. 이미 삭제된 유저가 있을 수 있음
  authorUserId VARCHAR(255) NOT NULL,

  createdAt DATETIME NOT NULL,
  updatedAt DATETIME NOT NULL,
  isEdited TINYINT(1) NOT NULL DEFAULT 0,

  CONSTRAINT fk_comments_postOId
    FOREIGN KEY (postOId)
    REFERENCES posts (postOId)
    ON UPDATE CASCADE
    ON DELETE CASCADE

)   CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_as_cs;
