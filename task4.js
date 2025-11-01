
const students = [
  {
    name: "Ahmed",
    age: 17,
    grade: "A",
    subject: "Math",
    teacher: "Mr. Khaled",
    isPresent: true,
    absences: 1,
    score: 92,
  },
  {
    name: "Mahmoud",
    age: 18,
    grade: "B",
    subject: "Physics",
    teacher: "Ms. Salma",
    isPresent: true,
    absences: 2,
    score: 85,
  },
  {
    name: "Sara",
    age: 17,
    grade: "A+",
    subject: "English",
    teacher: "Mr. Tamer",
    isPresent: false,
    absences: 0,
    score: 98,
  },
  {
    name: "Omar",
    age: 16,
    grade: "C",
    subject: "History",
    teacher: "Mrs. Dina",
    isPresent: false,
    absences: 4,
    score: 67,
  },
  {
    name: "Nour",
    age: 17,
    grade: "B+",
    subject: "Biology",
    teacher: "Mr. Yasser",
    isPresent: true,
    absences: 1,
    score: 89,
  },
  {
    name: "Youssef",
    age: 18,
    grade: "A-",
    subject: "Chemistry",
    teacher: "Ms. Fatma",
    isPresent: true,
    absences: 0,
    score: 91,
  },
  {
    name: "Hala",
    age: 16,
    grade: "C+",
    subject: "Geography",
    teacher: "Mr. Ahmed",
    isPresent: false,
    absences: 3,
    score: 72,
  },
];













// 🧮 أولاً نحسب عدد الحاضرين والغياب باستخدام while loop
let presentCount = 0;
let absentCount = 0;

let i = 0; // المؤشر
while (i < students.length) {
  if (students[i].isPresent === true) {
    presentCount++;
  } else {
    absentCount++;
  }
  i++;
}

// نعرض النتائج في الأعلى
document.write(`
  <h2>📊 عدد الحاضرين: ${presentCount}</h2>
  <h2>📉 عدد الغائبين: ${absentCount}</h2>

`);


// 🧠 بعد كده نعرض بيانات كل طالب داخل كارت باستخدام for...of
for (const student of students) {

  // ✅ الشرط الأول لتحديد الحالة العامة
  let status = "";
  if (student.score >= 90 && student.isPresent === true) {
    status = "🏅 Excellent Student";
  } else if (student.absences > 3 || student.score < 50) {
    status = "⚠ Needs Tracking";
  } else {
    status = "🆕 New Student";
  }

  // ✅ الشرط الثاني لتصنيف التقدير (switch case)
  let gradeText = "";
  switch (student.grade) {
    case "A+":
      gradeText = "🎉 ممتاز جدًا جدًا";
      break;
    case "A":
      gradeText = "🥇 ممتاز";
      break;
    case "A-":
      gradeText = "🥈 جيد جدًا";
      break;
    case "B+":
      gradeText = "👍 جيد";
      break;
    case "B":
      gradeText = "🙂 مقبول";
      break;
    case "C+":
      gradeText = "⚠ تحت المتوسط";
      break;
    case "C":
      gradeText = "❌ ضعيف";
      break;
    default:
      gradeText = "📚 غير مصنف";
  }

  // ✅ نطبع الكارت الكامل لكل طالب
  document.write(`
    <div class="students">
      <div class="student">
        <h3>👤 name: ${student.name}</h3>
        <h3>🎂 age: ${student.age}</h3>
        <h3>🎓 grade: ${student.grade} → ${gradeText}</h3>
        <h3>📘 subject: ${student.subject}</h3>
        <h3>👩‍🏫 teacher: ${student.teacher}</h3>
        <h3>🕒 isPresent: ${student.isPresent}</h3>
        <h3>🚫 absences: ${student.absences}</h3>
        <h3>⭐ score: ${student.score}</h3>
        <h3>${status}</h3>
      </div>
    </div>

  `);
}











































// for (const student of students) {
//   // نحدد الجملة اللي هتتطبع حسب الحالة
//   let status = "";

//   if (student.score >= 90 && student.isPresent === true) {
//     status = "🏅 Excellent Student";
//   } else if (student.absences > 3 || student.score < 50) {
//     status = "⚠ Needs Tracking";
//   } else {
//     status = "🆕 New Student";
//   }

//   // نطبع الكارت كامل مع التقييم في الآخر
//   document.write(`
//     <div class="students">
//       <div class="student">
//         <h3>name: ${student.name}</h3>
//         <h3>age: ${student.age}</h3>
//         <h3>grade: ${student.grade}</h3>
//         <h3>subject: ${student.subject}</h3>
//         <h3>teacher: ${student.teacher}</h3>
//         <h3>isPresent: ${student.isPresent}</h3>
//         <h3>absences: ${student.absences}</h3>
//         <h3>score: ${student.score}</h3>
//         <h3>${status}</h3>
//       </div>
//     </div>
//   `);
// }


// switch (student.grade) {
//     case "A+" :
//         document.write(`<h4> ممتاز جدا جدا </h4>`)
//         break;

//     case "A" :
//         document.write(`<h4> ممتاز</h4>`)
//         break;


//     case "A-"  :
//         document.write(`<h4>  جيد جدا </h4>`)
//         break;


//     case "B+" :
//         document.write(`<h4>   جيد</h4>`)
//         break;

//     case "B" :
//         document.write(`<h4>    مقبول</h4>`)
//         break;

//     case "c+" :
//         document.write(`<h4>   تحت المتوسط   </h4>`)
//         break;

//     case "c" :
//         document.write(`<h4>  ضعيف  </h4>`)
//         break;

//     default:
//         document.write(`<h4> غير مصنف  </h4>`)


// }




// let presentCount = 0;
// let absentCount = 0;

// let i = 0; // المؤشر
// while (i < students.length) {

//   if (students[i].isPresent === true) {
//     presentCount++;
//   } else {
//     absentCount++;
//   }

//   i++; // نزوّد المؤشر علشان نتحرك على الطالب اللي بعده
// }

// // بعد ما اللوب تخلص
// document.write(`
//   <h2>📊 عدد الحاضرين: ${presentCount}</h2>
//   <h2>📉 عدد الغائبين: ${absentCount}</h2>
// `);











// for(const student of students ){
// document.write(`

// <div class="student">
// <h3> name: ${student.name}      </h3>
// <h3> age :${student.age}  </h3>
// <h3> grade: ${student.grade}  </h3>
// <h3> subject : ${student.subject}   </h3>
// <h3> teacher : ${student.teacher}  </h3>
// <h3> isPresent:${student.isPresent} </h3>
// <h3> absences: ${student.absences} </h3>
// <h3> score: ${student.score}  </h3>

//     `)

// if(student.score >= 90 && student.isPresent === true ){
//     document.write(` <h3>🏅 Excellent Student </h3>`)

// }else if( student.score < 50 || student.absences > 3 ){
//     document.write(` <h3> Needs Tracking  </h3>`)

// }else{
//     document.write(` <h3> Naw Student  </h3>`)
// }

// }