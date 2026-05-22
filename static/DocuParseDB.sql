DROP TABLE IF EXISTS account;
DROP TABLE IF EXISTS document_details;
DROP TABLE IF EXISTS parsed_jobs;
DROP TABLE IF EXISTS user_details;

CREATE TABLE user_details (
    uid INT UNIQUE AUTO_INCREMENT PRIMARY KEY,
    first_name VARCHAR(200) NOT NULL,
    last_name VARCHAR(200) NOT NULL,
    email VARCHAR(200) NOT NULL UNIQUE,
    password VARCHAR(100),
    DOB DATE NOT NULL,
    phone_no VARCHAR(20) NOT NULL,
    address VARCHAR(100),
    zip VARCHAR(7),
    country TEXT
);

CREATE TABLE account (
    uid INT PRIMARY KEY,
    admin_rights BOOLEAN,
    FOREIGN KEY(uid) REFERENCES user_details(uid)
);

CREATE TABLE parsed_jobs (
    jid INT UNIQUE AUTO_INCREMENT PRIMARY KEY,
    jobs_submitted INT,
    documents_held INT
);

CREATE TABLE document_details (
    jid INT PRIMARY KEY,
    job_name TEXT NOT NULL,
    date_created DATE NOT NULL,
    docu_data LONGBLOB,
    docu_type VARCHAR(6) NOT NULL,
    docu_size INT NOT NULL, 
    ai_restored BOOLEAN NOT NULL,
    docu_memo TEXT,
    docu_path TEXT NOT NULL, -- Casey added this on 20/05 for the file path of the document 
    FOREIGN KEY(jid) REFERENCES parsed_jobs(jid)
    
);

INSERT INTO user_details(uid, first_name, last_name, email, password, DOB, phone_no, address, zip, country)
VALUES
('0001', 'Lemon', 'Gravinson', 'test@email.com', 'SleepingBabyLions', '1998-02-23', '01332 676767', '13 Zestethalon road, adesville', 'AV3 7ZS', 'Lemonada');

-- Adding a document db test
INSERT INTO document_details(jid, job_name, date_created, docu_type, docu_size, ai_restored, docu_memo, docu_path)
VALUES
('0001', 'Test Job 1', '2024-06-02', 'DOCX', 4096, FALSE, 'This is a test document for the second job.', 'C:/Users/user/Documents/DocuParseDB/testdoc.docx');
