// ==========================================
// 1. Визначення базових типів
// ==========================================

// a) Дні тижня
type DayOfWeek = "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday";

// b) Часові слоти
type TimeSlot = "8:30-10:00" | "10:15-11:45" | "12:15-13:45" | "14:00-15:30" | "15:45-17:15";

// c) Типи занять
type CourseType = "Lecture" | "Seminar" | "Lab" | "Practice";

// ==========================================
// 2. Створення основних структур
// ==========================================

// a) Професор
type Professor = {
    id: number;
    name: string;
    department: string;
};

// b) Аудиторія
type Classroom = {
    number: string;
    capacity: number;
    hasProjector: boolean;
};

// c) Курс
type Course = {
    id: number;
    name: string;
    type: CourseType;
};

// d) Заняття
type Lesson = {
    id: number;
    courseId: number;
    professorId: number;
    classroomNumber: string;
    dayOfWeek: DayOfWeek;
    timeSlot: TimeSlot;
};

// ==========================================
// 3. Робота з масивами даних
// ==========================================

let professors: Professor[] = [];
let classrooms: Classroom[] = [];
let courses: Course[] = [];
let schedule: Lesson[] = [];

// ==========================================
// 4. Обробка конфліктів та валідація
// (Цей блок має бути перед addLesson)
// ==========================================

type ScheduleConflict = {
    type: "ProfessorConflict" | "ClassroomConflict";
    lessonDetails: Lesson;
};

function validateLesson(lesson: Lesson): ScheduleConflict | null {
    for (const existingLesson of schedule) {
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

function addProfessor(professor: Professor): void {
    professors.push(professor);
    console.log(`Prof. ${professor.name} added.`);
}

function addLesson(lesson: Lesson): boolean {
    const conflict = validateLesson(lesson);
    if (conflict) {
        console.log(`FAILED to add lesson: ${conflict.type}`);
        return false;
    }
    schedule.push(lesson);
    console.log(`Lesson added successfully.`);
    return true;
}

// Допоміжні функції для наповнення бази (не вимагалися явно, але потрібні для роботи)
function addClassroom(classroom: Classroom): void {
    classrooms.push(classroom);
}
function addCourse(course: Course): void {
    courses.push(course);
}

// ==========================================
// 6. Функції пошуку та фільтрації
// ==========================================

function findAvailableClassrooms(timeSlot: TimeSlot, dayOfWeek: DayOfWeek): string[] {
    const occupiedNumbers = schedule
        .filter(l => l.dayOfWeek === dayOfWeek && l.timeSlot === timeSlot)
        .map(l => l.classroomNumber);
        
    return classrooms
        .filter(c => !occupiedNumbers.includes(c.number))
        .map(c => c.number);
}

function getProfessorSchedule(professorId: number): Lesson[] {
    return schedule.filter(l => l.professorId === professorId);
}

// ==========================================
// 7. Аналіз та звіти
// ==========================================

function getClassroomUtilization(classroomNumber: string): number {
    const lessonsCount = schedule.filter(l => l.classroomNumber === classroomNumber).length;
    const totalSlots = 5 * 5; // 5 днів * 5 слотів = 25 можливих пар на тиждень
    if (totalSlots === 0) return 0;
    return (lessonsCount / totalSlots) * 100;
}

function getMostPopularCourseType(): CourseType {
    const counts: { [key in CourseType]: number } = { Lecture: 0, Seminar: 0, Lab: 0, Practice: 0 };
    
    schedule.forEach(lesson => {
        const course = courses.find(c => c.id === lesson.courseId);
        if (course) {
            counts[course.type]++;
        }
    });

    let max = 0;
    let popular: CourseType = "Lecture";
    
    // Перебір ключів об'єкта
    (Object.keys(counts) as CourseType[]).forEach(type => {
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

function reassignClassroom(lessonId: number, newClassroomNumber: string): boolean {
    const lesson = schedule.find(l => l.id === lessonId);
    if (!lesson) return false;

    // Перевірка, чи вільна нова аудиторія
    const isOccupied = schedule.some(l => 
        l.dayOfWeek === lesson.dayOfWeek && 
        l.timeSlot === lesson.timeSlot && 
        l.classroomNumber === newClassroomNumber
    );

    if (isOccupied) {
        console.log(`Classroom ${newClassroomNumber} is occupied.`);
        return false;
    }

    lesson.classroomNumber = newClassroomNumber;
    return true;
}

function cancelLesson(lessonId: number): void {
    schedule = schedule.filter(l => l.id !== lessonId);
    console.log(`Lesson ${lessonId} cancelled.`);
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
const freeRooms = findAvailableClassrooms("8:30-10:00", "Monday");
console.log("Free rooms:", freeRooms); // Має вивести ["102"]

const utilization = getClassroomUtilization("101");
console.log(`Utilization 101: ${utilization}%`);