# ShopSphere: E-Commerce Order Fulfilment & Customer Experience Management System

**A MongoDB-Based Database Management and Business Analytics Project**

---

## 1. Project Overview

ShopSphere is a database management project developed around a fictional e-commerce business. The project focuses on designing and implementing a MongoDB database to manage different aspects of e-commerce operations, including customers, products, orders, payments, deliveries and product returns.

In an online retail business, a large amount of data is generated every day. This information needs to be properly organised so that businesses can monitor their operations, understand customer purchasing behaviour and make informed decisions.

The project uses MongoDB to create a structured database environment in which information is stored across multiple collections. MongoDB queries and aggregation pipelines are then used to examine business performance and generate insights related to sales, customer behaviour, order fulfilment, payment performance and product returns.

The project combines database design, data preparation, data validation and business analysis to demonstrate how database management systems can support operational and managerial decision-making.

**Project Type:** Database Management System (DBMS) and Business Analytics  
**Business Domain:** E-Commerce and Retail  
**Database Technology:** MongoDB  
**Project Name:** ShopSphere  
**Academic Context:** MBA – DBMS Assignment 1

---

## 2. Business Background

ShopSphere represents an online retail business that sells products to customers through an e-commerce platform.

Its operations involve several connected activities:

- Customer registration and information management.
- Product listing and inventory management.
- Customer order placement.
- Payment processing and transaction tracking.
- Order dispatch and delivery management.
- Product returns and return-reason tracking.

Each activity generates information that is useful for understanding business performance.

For example, order data can help identify sales trends, customer data can help understand purchasing behaviour, and delivery data can help evaluate fulfilment performance.

Managing these activities through disconnected or poorly organised records can make it difficult to obtain a complete view of the business.

ShopSphere therefore uses a central MongoDB database to organise operational information and support data-driven analysis.

---

## 3. Business Problems Addressed

The project focuses on the following business problems:

### Problem 1: Sales and Product Performance

The business needs to understand which product categories and individual products contribute to revenue and sales volume.

**Business questions:**
- Which product categories generate the highest revenue?
- Which products sell the most units?
- Which products contribute significantly to overall sales?

### Problem 2: Customer Spending Behaviour

Understanding customer purchasing behaviour is important for improving customer retention and marketing decisions.

**Business questions:**
- Who are the highest-spending customers?
- How can customers be grouped into meaningful segments?
- Which customers contribute significantly to business revenue?

### Problem 3: Order Fulfilment Performance

Efficient order fulfilment is essential for maintaining customer satisfaction.

**Business questions:**
- What is the distribution of orders across different order statuses?
- How efficiently are orders being processed?
- What does the available delivery data indicate about fulfilment performance?

### Problem 4: Payment Performance

The business needs to monitor payment transactions and understand their status.

**Business questions:**
- What is the distribution of successful and unsuccessful payments?
- How much transaction value is associated with different payment statuses?
- Which payment-related issues may require operational attention?

### Problem 5: Product Returns and Customer Experience

Frequent product returns may indicate issues related to product quality, descriptions, customer expectations or fulfilment.

**Business questions:**
- What are the most common reasons for product returns?
- Which products are associated with higher return activity?
- What can return data reveal about potential customer experience issues?

### Problem 6: Delivery Partner Performance

The business needs to evaluate delivery operations and understand the performance of different courier partners.

**Business questions:**
- How many deliveries are handled by each courier partner?
- What is the delivery-status distribution?
- What does the available dispatch and delivery date information indicate about delivery timelines?

---

## 4. Project Objectives

The main objectives of this project are:

1. To design a database structure for an e-commerce business using MongoDB.
2. To create separate collections for customers, products, orders, payments, deliveries and returns.
3. To import and organise the available dataset.
4. To identify and address relevant data-quality issues.
5. To establish logical relationships between collections using references and embedded documents.
6. To use MongoDB queries for retrieving and filtering business information.
7. To apply aggregation pipelines for analysing operational and commercial data.
8. To examine customer spending, product performance, sales and order fulfilment.
9. To identify areas where business processes may be improved.
10. To develop recommendations based on the analysis of available data.

---

## 5. Dataset Description

The project uses a synthetic e-commerce dataset created for academic purposes. The dataset does not represent actual transactions or customers of a real e-commerce company.

The data covers the period from **1 January 2025 to 31 December 2025**.

### Dataset Summary

| Collection | Records | Description |
|---|---:|---|
| Customers | 300 | Customer information |
| Products | 80 | Product details and pricing |
| Orders | 500 | Customer order information |
| Payments | 500 | Payment transaction details |
| Deliveries | 387 | Delivery and fulfilment records |
| Returns | 58 | Product return records |
| **Total** | **1,825** | **Total records across collections** |

### Collection Details

**1. Customers**

Contains customer-related information such as customer identifiers and personal details used for customer-level analysis.

**2. Products**

Contains product information, including product identifiers, categories, pricing and stock-related attributes.

**3. Orders**

Contains order-level information, including customer references, order dates, order statuses and order items.

**4. Payments**

Contains payment-related information associated with customer orders, including transaction amounts and payment statuses.

**5. Deliveries**

Contains information related to order dispatch, delivery status, courier partner and delivery dates.

**6. Returns**

Contains information about returned products, associated orders and reasons for product returns.

---

## 6. Database Design and Architecture

The MongoDB database is named:

`shopsphere_db`

It consists of six collections:

```text
shopsphere_db
│
├── customers
├── products
├── orders
├── payments
├── deliveries
└── returns
```

### Database Relationship Design

The database uses a combination of embedded documents and references.

- Each order is associated with a customer through `customer_id`.
- Order items are stored as an embedded array within the orders collection.
- Each order item references a product through `product_id`.
- Payment records are associated with orders through `order_id`.
- Delivery records are associated with orders through `order_id`.
- Return records reference the relevant orders and products through their identifiers.

### Why MongoDB?

MongoDB was selected because it is a document-oriented database that stores information in flexible BSON documents.

Its advantages for this project include:

- Flexible document structure.
- Support for embedded arrays and nested documents.
- Ability to manage related information through references.
- Aggregation pipelines for data analysis.
- Support for filtering, grouping, sorting and transforming records.

This structure makes MongoDB suitable for demonstrating database design and analysing different areas of e-commerce operations.

---

## 7. Data Preparation and Cleaning

Data preparation is an important part of the project because incorrect or inconsistent records can affect the accuracy of analysis.

The dataset was reviewed and relevant data-quality issues were addressed before analysis.

### Cleaning Activities

The documented preparation activities included:

- Checking duplicate customer records.
- Checking duplicate product identifiers.
- Reviewing missing customer information.
- Checking product stock quantities.
- Validating customer references in order records.
- Checking order total calculations.
- Reviewing relationships between the different collections.

### Documented Data Corrections

| Data-quality issue | Action taken |
|---|---|
| Duplicate customer row in the raw source | Removed during cleaning |
| Negative product stock quantity | Corrected to zero |
| Broken customer reference in a raw order | Corrected in the cleaned dataset |
| Order total validation | Checked using subtotal, discount and shipping fee |

The order total validation formula used was:

**Order Total = Subtotal − Discount Amount + Shipping Fee**

The cleaned records were subsequently checked using MongoDB queries.

The objective of these activities was to improve data consistency and ensure that the database could be used for meaningful analysis.

---

## 8. MongoDB Queries and Business Analysis

MongoDB queries and aggregation pipelines were prepared to address the business problems identified in the project.

The following ten analysis areas form the core analytical component.

### Query 1: Category-Wise Revenue Analysis

**Objective:** To calculate revenue generated by different product categories.

**Business importance:**

This analysis helps the business understand the revenue contribution of different categories.

**Potential managerial application:**
- Identify categories that contribute significantly to sales.
- Review category-level pricing and promotional strategies.
- Support inventory planning and category-level marketing decisions.

### Query 2: Top 10 Best-Selling Products

**Objective:** To identify the ten products with the highest units sold.

**Business importance:**

Sales volume helps identify products with strong customer demand.

**Potential managerial application:**
- Maintain sufficient inventory for popular products.
- Reduce the risk of stockouts.
- Consider product bundling and promotional campaigns.
- Review demand patterns before making purchasing decisions.

### Query 3: Top 10 Highest-Spending Customers

**Objective:** To identify customers with the highest total spending.

**Business importance:**

Customer spending analysis helps identify valuable customers and understand revenue concentration.

**Potential managerial application:**
- Develop loyalty programmes.
- Offer relevant rewards to high-value customers.
- Create personalised marketing campaigns.
- Improve customer retention.

### Query 4: Order Fulfilment Performance

**Objective:** To analyse the distribution of orders across different order statuses.

**Business importance:**

Order status information provides an overview of the order fulfilment process.

**Potential managerial application:**
- Identify stages where orders may be getting delayed.
- Monitor pending and cancelled orders.
- Improve coordination between order processing and delivery teams.
- Establish regular fulfilment performance reviews.

### Query 5: Product Return Analysis

**Objective:** To examine product returns based on the recorded return reasons.

**Business importance:**

Return reasons can provide useful information about customer dissatisfaction and possible product or service issues.

**Potential managerial application:**
- Investigate frequently reported return reasons.
- Improve product descriptions and specifications.
- Review quality-control procedures.
- Identify opportunities to improve customer experience.

### Query 6: Payment Performance Analysis

**Objective:** To analyse payment transactions based on their recorded payment status.

**Business importance:**

Payment analysis helps the business monitor transaction performance and identify possible payment-related issues.

**Potential managerial application:**
- Monitor unsuccessful transactions.
- Review payment processing issues.
- Improve transaction reconciliation.
- Evaluate payment-related customer complaints.

### Query 7: Monthly Sales Performance

**Objective:** To examine sales performance across different months.

**Business importance:**

Monthly analysis helps identify changes in sales over time.

**Potential managerial application:**
- Identify periods of higher and lower sales activity.
- Plan seasonal promotions.
- Support monthly inventory planning.
- Improve sales forecasting using historical patterns.

### Query 8: Courier Delivery Performance

**Objective:** To analyse delivery activity across courier partners.

**Business importance:**

Courier-level analysis can help evaluate delivery status and available delivery timelines.

**Potential managerial application:**
- Compare delivery activity across partners.
- Identify delivery partners requiring further review.
- Monitor delivery delays.
- Improve logistics coordination.

### Query 9: Customer Segmentation Analysis

**Objective:** To examine customers across the available customer segments.

**Business importance:**

Customer segmentation helps the business understand differences in purchasing behaviour across customer groups.

**Potential managerial application:**
- Develop segment-specific marketing campaigns.
- Personalise promotional offers.
- Identify customer groups with higher spending.
- Improve customer engagement and retention.

### Query 10: Product Return Rate Analysis

**Objective:** To compare recorded product return activity with product sales volume.

**Business importance:**

This analysis provides an indication of return activity in relation to sales.

**Potential managerial application:**
- Identify products requiring quality or description reviews.
- Investigate products with relatively high return activity.
- Improve product information and customer communication.

**Measurement note:** If the dataset does not contain returned quantities, the analysis represents a comparison of return records with units sold, not a fully verified unit-based return rate.

---

## 9. Key Business Insights and Interpretation Framework

The following areas explain how the outputs of the ten queries can be interpreted from a managerial perspective.

Actual rankings, values and conclusions should be confirmed using the executed MongoDB query results before treating them as final findings.

| Analysis area | What the business can learn | Managerial significance |
|---|---|---|
| Category-wise revenue | Revenue contribution of each category | Category-level sales planning |
| Best-selling products | Products with the highest sales volume | Inventory management |
| Highest-spending customers | Customers contributing the most spending | Customer retention |
| Order fulfilment | Distribution of order statuses | Operational efficiency |
| Product returns | Common reasons for returns | Product and service improvement |
| Payment performance | Distribution of payment statuses | Payment process improvement |
| Monthly sales | Changes in sales over time | Sales planning |
| Courier performance | Delivery activity across partners | Logistics management |
| Customer segmentation | Differences across customer groups | Targeted marketing |
| Return activity | Returns compared with product sales | Quality and customer experience |

### Important Business Interpretations

**A. Revenue and Sales Performance**

Category-wise revenue and product-level sales volume should be examined together. A product may sell in large quantities without necessarily generating the highest revenue.

**B. Customer Value**

High-spending customers may represent an important customer group. However, spending alone does not establish profitability or long-term customer value.

**C. Operational Efficiency**

Order and delivery status information can help identify operational areas requiring further investigation. A proper delivery-time comparison should use valid dispatch and delivery dates.

**D. Customer Experience**

Return reasons can provide useful signals about potential product and service issues. These signals should be examined alongside product and order information before deciding on corrective actions.

**E. Marketing Opportunities**

Customer segmentation and monthly sales trends can support targeted promotions, personalised communication and better campaign planning.

---

## 10. Business Recommendations

Based on the analytical framework developed for ShopSphere, the following recommendations can guide managerial decision-making. They should be prioritised after reviewing the actual query outputs.

### 1. Improve Inventory Planning

Use product-level sales volume and category-wise revenue to support inventory decisions.

- Maintain adequate stock of products with consistently strong demand.
- Monitor products with slow sales.
- Use historical sales information to improve replenishment planning.

### 2. Strengthen Customer Retention

Use customer spending and segmentation analysis to develop more relevant customer engagement strategies.

- Introduce loyalty and reward programmes.
- Personalise offers based on customer purchasing behaviour.
- Identify valuable customer groups.
- Monitor repeat purchasing behaviour where the available data permits.

### 3. Improve Order Fulfilment

Regularly monitor order statuses to identify potential bottlenecks.

- Review pending and cancelled orders.
- Improve coordination between order processing and delivery teams.
- Establish clear internal fulfilment targets.
- Track unresolved orders through regular operational reviews.

### 4. Reduce Product Returns

Use return-reason analysis to investigate possible causes of customer dissatisfaction.

- Improve product descriptions and images.
- Ensure product specifications are accurate.
- Strengthen product quality checks.
- Examine recurring return reasons and take corrective action.

### 5. Monitor Payment Performance

Use payment-status information to identify transaction issues.

- Monitor unsuccessful payment transactions.
- Review recurring payment failures.
- Improve payment reconciliation processes.
- Provide clear communication to customers regarding transaction status.

### 6. Evaluate Courier Partners

Compare courier partners using delivery activity and reliable delivery-time measures.

- Monitor delivery status and delays.
- Investigate recurring delivery issues.
- Review partner performance regularly.
- Use consistent service-level indicators when comparing partners.

### 7. Improve Marketing Decisions

Use customer segments, product performance and monthly sales trends to support marketing planning.

- Develop targeted promotional campaigns.
- Align promotions with relevant customer groups.
- Evaluate campaign outcomes using suitable marketing metrics.
- Use sales trends to support seasonal planning.

---

## 11. Tools and Technologies

| Tool / Technology | Purpose |
|---|---|
| MongoDB Atlas | Cloud database hosting |
| MongoDB Compass | Database management and query execution |
| MongoDB Query Language | Retrieving, filtering and analysing records |
| MongoDB Aggregation Pipeline | Grouping, transforming and analysing data |
| CSV | Dataset storage and import |
| GitHub | Project documentation and version management |

---

## 12. Project Folder Structure

The repository is organised into three major sections.

```text
ShopSphere-DBMS-Assignment1/
│
├── README.md
│
├── 02_MongoDB_Work/
│   ├── 01_database_setup/
│   ├── 02_data_import/
│   ├── 03_data_model/
│   ├── 04_data_cleaning/
│   └── 05_mongodb_queries/
│
├── 03_Report/
│   └── ShopSphere_Report.docx
│
└── ShopSphere_Assignment1_Dataset/
    ├── Dataset/
    ├── Documentation/
    └── README/
```

### Repository Contents

**02_MongoDB_Work**

Contains screenshots and supporting files related to database creation, data import, data modelling, data cleaning and MongoDB queries.

**03_Report**

Contains the detailed academic project report.

**ShopSphere_Assignment1_Dataset**

Contains the dataset files, supporting documentation and dataset-related README information.

---

## 13. Project Limitations

The project has certain limitations that should be considered when interpreting the analysis.

1. The dataset is synthetic and does not represent real-world e-commerce transactions.
2. The findings are limited to the fields and records available in the dataset.
3. Historical data from one calendar year may not be sufficient to establish long-term trends.
4. Customer spending does not directly measure customer profitability.
5. Return records and returned quantities may not support a complete unit-based return-rate calculation.
6. Courier comparisons require consistent and valid dispatch and delivery dates.
7. The analysis does not include external factors such as competitor activity, marketing expenditure or wider market conditions.

These limitations should be considered before applying the analytical observations to real business decisions.

---

## 14. Conclusion

The ShopSphere project demonstrates how MongoDB can be used to design and manage an e-commerce database while supporting business analysis.

By organising information into six collections and applying MongoDB queries and aggregation pipelines, the project examines important business areas such as sales performance, customer spending, order fulfilment, payment activity, delivery operations and product returns.

Beyond database creation and query execution, the project demonstrates how structured business data can support managerial decisions relating to inventory planning, customer retention, logistics, payment processes and customer experience.

Overall, the project provides practical experience in database design, data preparation, MongoDB operations and the application of data analysis to business problems.

---

## 15. Academic Information

**Institution:** FORE School of Management  
**Programme:** Master of Business Administration (MBA)  
**Assignment:** DBMS Assignment 1  
**Project Title:** ShopSphere – E-Commerce Order Fulfilment & Customer Experience Management System

**Student Name:** Khushboo Gupta  
**Roll Number:** 075029  
**Academic Year:** 2026–2027

---

## 16. Academic Use and Dataset Disclaimer

This project has been developed for academic learning and demonstration purposes.

ShopSphere is a fictional business, and the dataset used in the project is synthetic. The analysis is intended to demonstrate the application of MongoDB database management and aggregation techniques to an e-commerce business scenario.

The recommendations are analytical suggestions and should be evaluated against verified query outputs before being treated as final business findings.
