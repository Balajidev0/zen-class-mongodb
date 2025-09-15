// 1. Topics and tasks in October
db.topics.aggregate([
  { $match: { $expr: { $eq: [{ $month: "$date" }, 10] } } },
  { $lookup: { from: "tasks", localField: "_id", foreignField: "topic_id", as: "tasks" } },
  { $project: { topic_name: 1, date: 1, tasks: "$tasks.task_name" } }
]);

// 2. Company drives between 15-Oct-2020 and 31-Oct-2020
db.company_drives.find({
  date: { $gte: ISODate("2020-10-15"), $lte: ISODate("2020-10-31") }
});

// 3. Company drives and students appeared
db.company_drives.aggregate([
  { $lookup: { from: "student_placements", localField: "_id", foreignField: "drive_id", as: "students" } },
  { $unwind: "$students" },
  { $lookup: { from: "users", localField: "students.user_id", foreignField: "_id", as: "student_info" } },
  { $unwind: "$student_info" },
  { $project: { company_name: 1, student_name: "$student_info.name" } }
]);

// 4. Number of problems solved by each user
db.users.aggregate([
  { $lookup: { from: "codekata", localField: "_id", foreignField: "user_id", as: "codekata" } },
  { $unwind: "$codekata" },
  { $project: { name: 1, problems_solved: "$codekata.problems_solved" } }
]);

// 5. Mentors with mentee count > 15
db.mentors.aggregate([
  { $project: { name: 1, mentee_count: { $size: "$mentees" } } },
  { $match: { mentee_count: { $gt: 15 } } }
]);

// 6. Absent users with tasks not submitted (15-31 Oct 2020)
db.attendance.aggregate([
  { $match: { status: "absent", date: { $gte: ISODate("2020-10-15"), $lte: ISODate("2020-10-31") } } },
  {
    $lookup: {
      from: "tasks",
      let: { uid: "$user_id", adate: "$date" },
      pipeline: [
        { $match: { $expr: { $and: [
          { $eq: ["$user_id", "$$uid"] },
          { $eq: ["$date", "$$adate"] },
          { $eq: ["$submitted", false] }
        ] } } }
      ],
      as: "task_info"
    }
  },
  { $match: { task_info: { $ne: [] } } },
  { $group: { _id: null, count: { $sum: 1 } } }
]);
