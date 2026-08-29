CREATE TABLE IF NOT EXISTS exams (
    id               BIGINT AUTO_INCREMENT PRIMARY KEY,
    title            VARCHAR(200) NOT NULL,
    subject          VARCHAR(50)  NOT NULL,
    section          VARCHAR(20),
    department       VARCHAR(50),
    duration_minutes INT          NOT NULL DEFAULT 90,
    created_at       DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS questions (
    id            BIGINT AUTO_INCREMENT PRIMARY KEY,
    exam_id       BIGINT      NOT NULL,
    type          VARCHAR(10) NOT NULL,
    text          TEXT        NOT NULL,
    option_a      TEXT,
    option_b      TEXT,
    option_c      TEXT,
    option_d      TEXT,
    correct_index INT,
    marks         INT         NOT NULL DEFAULT 2,
    FOREIGN KEY (exam_id) REFERENCES exams(id)
);

CREATE TABLE IF NOT EXISTS exam_sessions (
    id           BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_id   BIGINT         NOT NULL,
    exam_id      BIGINT         NOT NULL,
    start_time   DATETIME       NOT NULL DEFAULT CURRENT_TIMESTAMP,
    end_time     DATETIME,
    status       VARCHAR(20)    NOT NULL DEFAULT 'ACTIVE',
    risk_score   DECIMAL(4,2)   NOT NULL DEFAULT 0.00,
    total_score  INT,
    out_of       INT,
    tab_switches INT            NOT NULL DEFAULT 0,
    mouse_exits  INT            NOT NULL DEFAULT 0,
    face_reference LONGTEXT,
    FOREIGN KEY (student_id) REFERENCES users(id),
    FOREIGN KEY (exam_id)    REFERENCES exams(id)
);

CREATE TABLE IF NOT EXISTS answers (
    id           BIGINT AUTO_INCREMENT PRIMARY KEY,
    session_id   BIGINT   NOT NULL,
    question_id  BIGINT   NOT NULL,
    mcq_selected INT,
    theory_text  TEXT,
    score        INT,
    submitted_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (session_id)  REFERENCES exam_sessions(id),
    FOREIGN KEY (question_id) REFERENCES questions(id)
);

-- One exam per section
INSERT INTO exams (title, subject, section, department, duration_minutes) VALUES
  ('Data Structures & Algorithms - CSE-A', 'DATA_STRUCTURES', 'CSE-A', 'Computer Science', 90),
  ('Data Structures & Algorithms - CSE-B', 'DATA_STRUCTURES', 'CSE-B', 'Computer Science', 90),
  ('Computer Networks - IT-A',             'NETWORKS',        'IT-A',  'Information Tech', 90),
  ('Computer Networks - IT-B',             'NETWORKS',        'IT-B',  'Information Tech', 90),
  ('Circuit Theory - ECE-A',               'CIRCUITS',        'ECE-A', 'Electronics',      90),
  ('Circuit Theory - ECE-B',               'CIRCUITS',        'ECE-B', 'Electronics',      90),
  ('Database Management Systems - MCA',    'DBMS',            'MCA',   'MCA',              90);
