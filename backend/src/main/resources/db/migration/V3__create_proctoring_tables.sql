CREATE TABLE IF NOT EXISTS proctoring_events (
    id           BIGINT AUTO_INCREMENT PRIMARY KEY,
    session_id   BIGINT      NOT NULL,
    event_type   VARCHAR(30) NOT NULL,
    detail       TEXT,
    snapshot_b64 LONGTEXT,
    occurred_at  DATETIME    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (session_id) REFERENCES exam_sessions(id)
);

CREATE TABLE IF NOT EXISTS admin_verdicts (
    id             BIGINT AUTO_INCREMENT PRIMARY KEY,
    session_id     BIGINT      NOT NULL UNIQUE,
    admin_id       BIGINT      NOT NULL,
    verdict        VARCHAR(20) NOT NULL,
    note           TEXT,
    override_score INT,
    created_at     DATETIME    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (session_id) REFERENCES exam_sessions(id),
    FOREIGN KEY (admin_id)   REFERENCES users(id)
);

CREATE INDEX idx_events_session ON proctoring_events(session_id);
CREATE INDEX idx_sessions_risk  ON exam_sessions(risk_score DESC);
CREATE INDEX idx_sessions_exam  ON exam_sessions(exam_id);
