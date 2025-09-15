# Zen Class MongoDB Database

This project contains the **MongoDB schema, sample data, and queries** for the **Zen Class Programme**.

## 📂 Collections
- `users`
- `codekata`
- `attendance`
- `topics`
- `tasks`
- `company_drives`
- `mentors`
- `student_placements`

## 📥 Importing Data
To import all collections into MongoDB, run:
```bash
mongoimport --db zenclass --collection users --file data/users.json --jsonArray
mongoimport --db zenclass --collection codekata --file data/codekata.json --jsonArray
mongoimport --db zenclass --collection attendance --file data/attendance.json --jsonArray
mongoimport --db zenclass --collection topics --file data/topics.json --jsonArray
mongoimport --db zenclass --collection tasks --file data/tasks.json --jsonArray
mongoimport --db zenclass --collection company_drives --file data/company_drives.json --jsonArray
mongoimport --db zenclass --collection mentors --file data/mentors.json --jsonArray
mongoimport --db zenclass --collection student_placements --file data/student_placements.json --jsonArray
```

## 📊 Queries
All queries are in [queries/queries.js](queries/queries.js).
