// ==========================================
// 1. Визначення базових типів
// ==========================================
// ==========================================
// 3. Робота з масивами даних
// ==========================================
var professors = [];
var classrooms = [];
var courses = [];
var schedule = [];
function validateLesson(lesson) {
    for (var _i = 0, schedule_1 = schedule; _i < schedule_1.length; _i++) {
        var existingLesson = schedule_1[_i];
        if (existingLesson.dayOfWeek === lesson.dayOfWeek && existingLesson.timeSlot === lesson.timeSlot) {
            // Перевірка аудиторії
            if (existingLesson.classroomNumber === lesson.classroomNumber) {
                return { type: "ClassroomConflict", lessonDetails: existingLesson };
            }
            // Перевірка професора
            if (existingLesson.professorId === lesson.professorId) {
                return { type: "ProfessorConflict", lessonDetails: existingLesson };
            }
        }
    }
    return null;
}
// ==========================================
// 5. Функції додавання
// ==========================================
function addProfessor(professor) {
    professors.push(professor);
    console.log("Prof. ".concat(professor.name, " added."));
}
function addLesson(lesson) {
    var conflict = validateLesson(lesson);
    if (conflict) {
        console.log("FAILED to add lesson: ".concat(conflict.type));
        return false;
    }
    schedule.push(lesson);
    console.log("Lesson added successfully.");
    return true;
}
// Допоміжні функції для наповнення бази (не вимагалися явно, але потрібні для роботи)
function addClassroom(classroom) {
    classrooms.push(classroom);
}
function addCourse(course) {
    courses.push(course);
}
// ==========================================
// 6. Функції пошуку та фільтрації
// ==========================================
function findAvailableClassrooms(timeSlot, dayOfWeek) {
    var occupiedNumbers = schedule
        .filter(function (l) { return l.dayOfWeek === dayOfWeek && l.timeSlot === timeSlot; })
        .map(function (l) { return l.classroomNumber; });
    return classrooms
        .filter(function (c) { return !occupiedNumbers.includes(c.number); })
        .map(function (c) { return c.number; });
}
function getProfessorSchedule(professorId) {
    return schedule.filter(function (l) { return l.professorId === professorId; });
}
// ==========================================
// 7. Аналіз та звіти
// ==========================================
function getClassroomUtilization(classroomNumber) {
    var lessonsCount = schedule.filter(function (l) { return l.classroomNumber === classroomNumber; }).length;
    var totalSlots = 5 * 5; // 5 днів * 5 слотів = 25 можливих пар на тиждень
    if (totalSlots === 0)
        return 0;
    return (lessonsCount / totalSlots) * 100;
}
function getMostPopularCourseType() {
    var counts = { Lecture: 0, Seminar: 0, Lab: 0, Practice: 0 };
    schedule.forEach(function (lesson) {
        var course = courses.find(function (c) { return c.id === lesson.courseId; });
        if (course) {
            counts[course.type]++;
        }
    });
    var max = 0;
    var popular = "Lecture";
    // Перебір ключів об'єкта
    Object.keys(counts).forEach(function (type) {
        if (counts[type] > max) {
            max = counts[type];
            popular = type;
        }
    });
    return popular;
}
// ==========================================
// 8. Модифікація даних
// ==========================================
function reassignClassroom(lessonId, newClassroomNumber) {
    var lesson = schedule.find(function (l) { return l.id === lessonId; });
    if (!lesson)
        return false;
    // Перевірка, чи вільна нова аудиторія
    var isOccupied = schedule.some(function (l) {
        return l.dayOfWeek === lesson.dayOfWeek &&
            l.timeSlot === lesson.timeSlot &&
            l.classroomNumber === newClassroomNumber;
    });
    if (isOccupied) {
        console.log("Classroom ".concat(newClassroomNumber, " is occupied."));
        return false;
    }
    lesson.classroomNumber = newClassroomNumber;
    return true;
}
function cancelLesson(lessonId) {
    schedule = schedule.filter(function (l) { return l.id !== lessonId; });
    console.log("Lesson ".concat(lessonId, " cancelled."));
}
// ==========================================
// 9. ДЕМОНСТРАЦІЯ (TEST RUN)
// ==========================================
console.log("--- Initializing Data ---");
addProfessor({ id: 1, name: "Ivanov", department: "Math" });
addProfessor({ id: 2, name: "Petrov", department: "CS" });
addClassroom({ number: "101", capacity: 30, hasProjector: true });
addClassroom({ number: "102", capacity: 50, hasProjector: false });
addCourse({ id: 1, name: "Math Analysis", type: "Lecture" });
addCourse({ id: 2, name: "Programming", type: "Lab" });
console.log("\n--- Adding Lessons ---");
// Успішне додавання
addLesson({
    id: 1, courseId: 1, professorId: 1, classroomNumber: "101",
    dayOfWeek: "Monday", timeSlot: "8:30-10:00"
});
// Конфлікт (та ж аудиторія і час)
addLesson({
    id: 2, courseId: 2, professorId: 2, classroomNumber: "101",
    dayOfWeek: "Monday", timeSlot: "8:30-10:00"
});
console.log("\n--- Analytics ---");
var freeRooms = findAvailableClassrooms("8:30-10:00", "Monday");
console.log("Free rooms:", freeRooms); // Має вивести ["102"]
var utilization = getClassroomUtilization("101");
console.log("Utilization 101: ".concat(utilization, "%"));
