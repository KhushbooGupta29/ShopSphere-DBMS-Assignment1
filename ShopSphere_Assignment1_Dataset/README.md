# ShopSphere Assignment 1 – Dataset package

**Provenance:** Fully synthetic educational dataset. It contains no real customers, businesses or transactions. The raw files include four deliberately injected QA test anomalies, documented transparently.

## Collections and cleaned record counts
- customers: 300
- products: 80
- orders: 500
- payments: 500
- deliveries: 387
- returns: 58

## Package contents
- `dataset/raw/`: source files before QA remediation
- `dataset/cleaned/`: validated files intended for MongoDB import
- `documentation/dataset_manifest.json`: scope, seed and counts
- `documentation/generation_rules.md`: generation rules and limitations
- `documentation/cleaning_log.csv`: findings, actions and count trail

## Import
Use the cleaned files with MongoDB Database Tools:
```bash
mongoimport --uri "$MONGODB_URI" --db shopsphere_db --collection customers --file dataset/cleaned/customers.json --jsonArray
mongoimport --uri "$MONGODB_URI" --db shopsphere_db --collection products --file dataset/cleaned/products.json --jsonArray
mongoimport --uri "$MONGODB_URI" --db shopsphere_db --collection orders --file dataset/cleaned/orders.json --jsonArray
mongoimport --uri "$MONGODB_URI" --db shopsphere_db --collection payments --file dataset/cleaned/payments.json --jsonArray
mongoimport --uri "$MONGODB_URI" --db shopsphere_db --collection deliveries --file dataset/cleaned/deliveries.json --jsonArray
mongoimport --uri "$MONGODB_URI" --db shopsphere_db --collection returns --file dataset/cleaned/returns.json --jsonArray
```
JSON date fields use MongoDB Extended JSON `$date` syntax. Keep credentials in a local `.env` file and never commit it to GitHub.
