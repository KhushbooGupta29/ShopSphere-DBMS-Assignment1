# ShopSphere synthetic data generation rules

- Provenance: entirely synthetic educational records; no real customers, businesses or transactions.
- Fixed random seed: `20251217`.
- Coverage: customer registrations from 2024–2025; product catalogue; orders dated 1 January–31 December 2025.
- Geography and currency: fictional customer profiles located in India; monetary values are in INR.
- Collections: 300 customers, 80 products, 500 orders, 500 payments, 387 deliveries and 58 returns in the cleaned set.
- Products: four categories (Electronics, Fashion, Home & Kitchen, Personal Care), 20 products per category.
- Orders: each contains 1–4 distinct products; quantity is 1–3; item line total is quantity × purchase-time unit price. Shipping is free for subtotal >= ₹999 and otherwise ₹49. Discount rate is selected from 0%, 5% or 10%.
- Relationships: orders reference customers; embedded order items reference products and retain product-name/price snapshots; payments, deliveries and returns reference orders.
- QA test cases: raw files deliberately include one duplicate customer ID, one missing email, one negative stock quantity and one broken customer reference. These are clearly labelled test anomalies, not naturally observed errors.
- Cleaning: duplicate row removed; missing email retained as null because no genuine replacement exists; negative stock reset to zero; broken customer reference restored to its original generated value.
- Limitations: the dataset is designed for database learning, not statistical inference about the Indian e-commerce market. Payment, delivery and return processes are simplified.
