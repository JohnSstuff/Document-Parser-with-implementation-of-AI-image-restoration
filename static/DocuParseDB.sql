CREATE TABLE user_details(
    uid INT UNIQUE AUTO_INCREMENT PRIMARY KEY,
    first_name VARCHAR(200) NOT NULL,
    last_name VARCHAR(200) NOT NULL,
    email VARCHAR(200) NOT NULL UNIQUE,
    DOB DATE NOT NULL,
    phone_no VARCHAR(20) NOT NULL,
    address VARCHAR(100),
    zip VARCHAR(7),
    country TEXT
);

CREATE TABLE account(
    uid INT UNIQUE AUTO_INCREMENT,
    admin_rights BOOLEAN,
    PRIMARY KEY(uid),
    FOREIGN KEY(uid) REFERENCES user_details(uid)
);

CREATE TABLE parsed_jobs (
    jid INT UNIQUE AUTO_INCREMENT PRIMARY KEY,
    jobs_submitted INT,
    documents_held INT
);

CREATE TABLE document_details (
    jid INT UNIQUE AUTO_INCREMENT,
    job_name TEXT NOT NULL,
    date_created DATE NOT NULL,
    docu_type VARCHAR(6) NOT NULL,
    docu_size INT NOT NULL, 
    ai_restored BOOLEAN NOT NULL,
    docu_memo TEXT,
    PRIMARY KEY(jid),
    FOREIGN KEY(jid) REFERENCES parsed_jobs(jid)
    
);