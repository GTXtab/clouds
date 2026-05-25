# Serverless AWS Infrastructure

This repository contains the Infrastructure as Code (IaC) written in Terraform for deploying a serverless web application in the AWS environment.

**Author:** Nazar Malakhovskyi, student group RI-21

## 📌 About the Project

The project implements a full backend for a course and author management platform, as well as hosting for a static client application (frontend). The infrastructure covers databases, compute functions, routing, content delivery, and a monitoring system.

## 🚀 Completed Stages (Lab Works 1-4)

1. **Databases & Compute (Lab 1):** Configured data storage in the NoSQL database **Amazon DynamoDB** (`courses`, `authors` tables). Created **AWS Lambda** functions based on Node.js to perform CRUD operations.
2. **Routing & API (Lab 2):** Implemented a REST API using **Amazon API Gateway** to route HTTP requests to Lambda functions. Configured security mechanisms and CORS.
3. **Hosting & CDN (Lab 3):** Hosted the frontend in the static storage **Amazon S3**. Configured **Amazon CloudFront** to ensure fast global content delivery and caching.
4. **Monitoring & Alerts (Lab 4):** Integrated the **Amazon CloudWatch** monitoring system (created custom metrics and alarms). Configured automatic error notifications (e.g., Lambda failures) via **Amazon SNS** (Email / Slack).

## 🛠 Tech Stack

- **IaC:** Terraform
- **Compute:** AWS Lambda (Node.js 18.x)
- **Database:** Amazon DynamoDB
- **API & Networking:** Amazon API Gateway, Amazon CloudFront
- **Storage:** Amazon S3
- **Monitoring:** Amazon CloudWatch, Amazon SNS

## 📁 Project Structure

- `main.tf` — main file for provider initialization and module calls.
- `modules/dynamodb/` — database tables configuration.
- `modules/lambda/` — deployment of compute functions and IAM roles.
- `modules/api_gateway/` — REST API and routing setup.
- `modules/s3-frontend/` — static site bucket and CDN configuration.
- `modules/monitoring/` — creation of CloudWatch alarms and SNS topics.
