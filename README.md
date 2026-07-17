# 📁 AWS File Validator

A serverless file validation application built using **AWS Lambda**, **API Gateway**, **Amazon S3**, **Amazon DynamoDB**, **Amazon SNS**, and **Amazon EC2**.

The application allows users to upload only **PDF** and **TXT** files. Invalid file types are rejected immediately. Valid files are stored in Amazon S3, upload details are logged in DynamoDB, and a confirmation email is sent using Amazon SNS. The frontend is hosted on an Amazon EC2 instance.

---

## 🚀 Features

- Upload files through a simple web interface
- Accepts only **.pdf** and **.txt** files
- Rejects unsupported file types
- REST API using Amazon API Gateway
- Serverless backend with AWS Lambda
- Stores uploaded files in Amazon S3
- Logs upload details into Amazon DynamoDB
- Sends upload confirmation email using Amazon SNS
- Frontend hosted on Amazon EC2

---

## 🏗️ Architecture

```
                    +------------------+
                    |      User        |
                    +--------+---------+
                             |
                             |
                      Upload File
                             |
                             ▼
                +-----------------------+
                | Frontend (Amazon EC2) |
                +-----------+-----------+
                            |
                            |
                     HTTP Request
                            |
                            ▼
                  +------------------+
                  |   API Gateway    |
                  +--------+---------+
                           |
                           |
                    Invoke Lambda
                           |
                           ▼
              +-------------------------+
              |      AWS Lambda         |
              |-------------------------|
              | Validate File Extension |
              | Upload File to S3       |
              | Store Log in DynamoDB   |
              | Send SNS Notification   |
              +-----+-----------+-------+
                    |           |
                    |           |
          +---------+           +----------------+
          |                                      |
          ▼                                      ▼
 +---------------------+              +----------------------+
 | Amazon S3           |              | Amazon DynamoDB      |
 | Stores Uploaded     |              | Upload Metadata      |
 | Files               |              | & Request Logs       |
 +---------------------+              +----------------------+
                    |
                    ▼
             Amazon SNS
      Success Email Notification
```

---

## ☁️ AWS Services Used

| Service | Purpose |
|----------|---------|
| Amazon EC2 | Hosts the frontend application |
| API Gateway | Creates REST API endpoint |
| AWS Lambda | Validates and processes uploaded files |
| Amazon S3 | Stores accepted files |
| Amazon DynamoDB | Stores upload logs |
| Amazon SNS | Sends success email notifications |
| IAM | Manages permissions between AWS services |

---

## 📂 Project Structure

```
file-validator/
│
├── index.html
├── lambda_function.py
│
├── css/
│   └── style.css
│
├── js/
│   └── script.js
│
└── README.md
```

---

## 🔄 Workflow

1. User opens the website hosted on **Amazon EC2**.
2. User selects a file to upload.
3. The frontend sends the file to **Amazon API Gateway**.
4. API Gateway invokes the **AWS Lambda** function.
5. Lambda validates the uploaded file.
6. If the file is not a **PDF** or **TXT**, the upload is rejected.
7. Valid files are uploaded to **Amazon S3**.
8. Upload details such as filename, file type, upload time, and IP address are stored in **Amazon DynamoDB**.
9. A success email is sent using **Amazon SNS**.
10. The frontend displays a success or error message to the user.

---

## 📊 DynamoDB Attributes

| Attribute | Description |
|-----------|-------------|
| filename | Uploaded file name |
| fileType | File extension |
| uploadTime | Upload timestamp |
| ipAddress | User IP address |

---

# 📸 Project Screenshots

## 1. Frontend

![Frontend](screenshots/frontend.png)

---

## 2. Successful Upload

![Successful Upload](screenshots/success.png)

---

## 3. Amazon S3 Storage

![Amazon S3](screenshots/s3.png)

---

## 4. DynamoDB Upload Logs

![DynamoDB](screenshots/dynamodb.png)

---

## 5. Email Notification (Amazon SNS)

![SNS Email](screenshots/email.png)

---

## 🛠️ How to Run

### Clone the Repository

```bash
git clone https://github.com/your-username/file-validator.git

cd file-validator
```

### Configure AWS Resources

- Create an S3 bucket
- Create a DynamoDB table
- Create an SNS topic and subscribe an email
- Deploy the Lambda function
- Create an API Gateway endpoint
- Update the API endpoint in `js/script.js`
- Host the frontend on an EC2 instance using Apache or Nginx

---

### Technologies Used

- HTML
- CSS
- JavaScript
- Python
- AWS Lambda
- Amazon API Gateway
- Amazon S3
- Amazon DynamoDB
- Amazon SNS
- Amazon EC2
- Boto3

---
⭐ If you found this project useful, consider giving it a star on GitHub.