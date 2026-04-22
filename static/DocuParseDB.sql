
CREATE TABLE user_details(
    uid INT AUTO_INCREMENT,
    first_name VARCHAR(200) NOT NULL,
    last_name VARCHAR(200) NOT NULL,
    email VARCHAR(200) NOT NULL UNIQUE,
    DOB DATE NOT NULL,
    phone_no VARCHAR(20) NOT NULL,
    address VARCHAR(100),
    zip VARCHAR(7),
    country TEXT,
    PRIMARY KEY(uid)
);

CREATE TABLE account(
    uid INT UNIQUE NOT NULL,
    first_name VARCHAR(200) NOT NULL,
    last_name VARCHAR(200) NOT NULL,
    email VARCHAR(200) NOT NULL UNIQUE,
    jobs_submitted INT,
    documents_held INT,
    admin_rights BOOLEAN,
    PRIMARY KEY(uid),
    FOREIGN KEY(uid, first_name, last_name, email) REFERENCES user_details(uid, first_name, last_name, email)
);

CREATE TABLE parsed_jobs (
    PRIMARY KEY(job_id),
    jobs_submitted INT,
    documents_held INT
);

CREATE TABLE document_details (
    PRIMARY KEY(job_id),
    job_name TEXT NOT NULL,
    jobs_submitted INT,
    documents_held INT,
    docu_memo TEXT
);